import { getDb } from '@/lib/db';
import { getLocalDateString } from '@/lib/date';
import { generateGeminiContent } from '@/lib/geminiClient';
import { fetchRssSource, RSS_FEEDS, type NormalizedRssItem, type RssSourceKey } from '@/lib/sources/rss';

export interface CuratedFeedCard {
  source: string;
  member_slug: string;
  title: string;
  summary: string;
  cyd_headline: string;
  url?: string;
}

export interface CuratorResult {
  feedDate: string;
  usedGemini: boolean;
  insertedCount: number;
  cards: CuratedFeedCard[];
}

export type TextGenerator = (prompt: string) => Promise<string>;

function defaultGeminiGenerator(apiKey: string): TextGenerator {
  return async (prompt: string) => {
    const { text } = await generateGeminiContent(apiKey, prompt, { jsonMode: true });
    return text;
  };
}

function buildFallbackCards(itemsBySource: NormalizedRssItem[]): CuratedFeedCard[] {
  if (itemsBySource.length === 0) {
    return [
      {
        source: 'gemini-fallback',
        member_slug: 'isaac',
        title: 'Pokémon & Space Daily Check-In',
        summary: 'Complete your daily habits to level up Pikachu and unlock new Pokédex entries!',
        cyd_headline: 'Tap habits to earn Poke-XP!',
      },
      {
        source: 'gemini-fallback',
        member_slug: 'nigel',
        title: 'Tech & Science Daily Check-In',
        summary: 'Finish your math/coding habit today to power up Lucario.',
        cyd_headline: 'Nigel: Level up Lucario!',
      },
    ];
  }

  return itemsBySource.slice(0, 6).map((item) => ({
    source: `rss:${item.source}`,
    member_slug: item.memberSlug,
    title: item.title,
    summary: item.summary,
    cyd_headline: item.title.slice(0, 42),
    url: item.link,
  }));
}

/**
 * Curates daily feed cards from RSS + family state using Gemini (or deterministic fallback),
 * then persists them into `feed_items` for the current local date.
 */
export async function curateDailyFeed(options?: {
  sources?: RssSourceKey[];
  generator?: TextGenerator;
  rssItemsOverride?: NormalizedRssItem[];
}): Promise<CuratorResult> {
  const db = getDb();
  const feedDate = getLocalDateString();
  const sources = options?.sources ?? (Object.keys(RSS_FEEDS) as RssSourceKey[]);

  let collected: NormalizedRssItem[] = options?.rssItemsOverride ?? [];
  if (!options?.rssItemsOverride) {
    const settled = await Promise.allSettled(sources.map((s) => fetchRssSource(s, 3)));
    for (const r of settled) {
      if (r.status === 'fulfilled') {
        collected.push(...r.value.items);
      }
    }
  }

  let cards: CuratedFeedCard[] = [];
  let usedGemini = false;

  const apiKey = process.env.GEMINI_API_KEY;
  const generator = options?.generator ?? (apiKey ? defaultGeminiGenerator(apiKey) : undefined);

  if (generator && collected.length > 0) {
    try {
      const prompt = [
        'You are the Erby Family Hub daily curator for Dad, Nigel (teen, tech/science/history), and Isaac (kid, Pokemon/NASA/riddles).',
        'Given the headlines below, return a JSON array of 4 to 6 short, kid-safe cards with keys:',
        'source (string), member_slug ("isaac" | "nigel" | "family"), title (string), summary (1-2 sentences), cyd_headline (max 42 chars for 320x240 display), url (string or empty).',
        `Headlines:\n${JSON.stringify(collected.slice(0, 12))}`,
      ].join('\n\n');

      const raw = await generator(prompt);
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        cards = parsed.map((c) => ({
          source: String(c.source ?? 'gemini'),
          member_slug: String(c.member_slug ?? 'family'),
          title: String(c.title ?? 'Daily Update'),
          summary: String(c.summary ?? ''),
          cyd_headline: String(c.cyd_headline ?? c.title ?? 'Update').slice(0, 42),
          url: c.url ? String(c.url) : undefined,
        }));
        usedGemini = true;
      }
    } catch {
      cards = [];
    }
  }

  if (cards.length === 0) {
    cards = buildFallbackCards(collected);
  }

  const insertStmt = db.prepare(
    `INSERT INTO feed_items (source, member_slug, title, summary, cyd_headline, url, feed_date, raw_json)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
  );

  const tx = db.transaction((items: CuratedFeedCard[]) => {
    db.prepare("DELETE FROM feed_items WHERE feed_date = ? AND source != 'email'").run(feedDate);
    for (const card of items) {
      insertStmt.run(
        card.source,
        card.member_slug,
        card.title,
        card.summary,
        card.cyd_headline,
        card.url ?? null,
        feedDate,
        JSON.stringify(card)
      );
    }
  });
  tx(cards);

  return {
    feedDate,
    usedGemini,
    insertedCount: cards.length,
    cards,
  };
}
