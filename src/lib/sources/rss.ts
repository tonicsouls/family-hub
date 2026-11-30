import Parser from 'rss-parser';

export type RssSourceKey = 'pokemon' | 'nasa' | 'science' | 'tech' | 'history';

export const RSS_FEEDS: Record<RssSourceKey, { url: string; label: string; memberSlug: string }> = {
  pokemon: {
    url: 'https://www.pokeguardian.com/rss/news',
    label: 'Pokémon TCG News',
    memberSlug: 'isaac',
  },
  nasa: {
    url: 'https://www.nasa.gov/rss/dyn/educationnews.rss',
    label: 'NASA Kids & Education',
    memberSlug: 'isaac',
  },
  science: {
    url: 'https://www.sciencedaily.com/rss/top/science.xml',
    label: 'Science Daily',
    memberSlug: 'nigel',
  },
  tech: {
    url: 'https://news.ycombinator.com/rss',
    label: 'Hacker News Top',
    memberSlug: 'nigel',
  },
  history: {
    url: 'https://www.history.com/.rss/full/this-day-in-history',
    label: 'This Day in History',
    memberSlug: 'nigel',
  },
};

export interface NormalizedRssItem {
  source: RssSourceKey;
  memberSlug: string;
  title: string;
  link: string;
  pubDate: string;
  summary: string;
  guid: string;
}

export interface RssFetchResult {
  source: RssSourceKey;
  feedTitle: string;
  items: NormalizedRssItem[];
}

export function isValidRssSource(key: string): key is RssSourceKey {
  return key in RSS_FEEDS;
}

/**
 * Fetches and normalizes up to `limit` items from a whitelisted RSS feed.
 * Accepts an optional parser override for deterministic testing.
 */
export async function fetchRssSource(
  source: RssSourceKey,
  limit = 8,
  customParser?: { parseURL: (url: string) => Promise<{ title?: string; items?: Array<Record<string, unknown>> }> }
): Promise<RssFetchResult> {
  const meta = RSS_FEEDS[source];
  const parser = customParser ?? new Parser({ timeout: 8000 });
  const feed = await parser.parseURL(meta.url);

  const items: NormalizedRssItem[] = (feed.items ?? []).slice(0, limit).map((item, idx) => {
    const title = String(item.title ?? 'Untitled').replace(/\s+/g, ' ').trim();
    const link = String(item.link ?? '').trim();
    const pubDate = String(item.pubDate ?? new Date().toISOString());
    const rawSummary = String(item.contentSnippet ?? item.content ?? title).replace(/\s+/g, ' ').trim();
    const summary = rawSummary.length > 240 ? `${rawSummary.slice(0, 237)}...` : rawSummary;
    const guid = String(item.guid ?? (link || `${source}-${idx}`));

    return {
      source,
      memberSlug: meta.memberSlug,
      title,
      link,
      pubDate,
      summary,
      guid,
    };
  });

  return {
    source,
    feedTitle: String(feed.title ?? meta.label),
    items,
  };
}
