import test, { after, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'family-hub-test-'));
const testDbPath = path.join(tempDir, 'test-family-hub.db');
process.env.FAMILY_HUB_DB_PATH = testDbPath;
process.env.HUB_TIMEZONE = 'America/Chicago';

import { closeDb, getDb } from '@/lib/db';
import { getLocalDateString } from '@/lib/date';
import { isAuthorizedRequest } from '@/lib/auth';
import { buildCydSnapshot, toggleTrackerItem } from '@/lib/cyd';
import { getPokemonProfile } from '@/lib/pokemon';
import { fetchRssSource, isValidRssSource, RSS_FEEDS, type RssSourceKey } from '@/lib/sources/rss';
import { curateDailyFeed } from '@/lib/sources/geminiCurator';
import { ingestEmailUpdate } from '@/lib/sources/emailIngest';

beforeEach(() => {
  closeDb();
  if (fs.existsSync(testDbPath)) {
    fs.unlinkSync(testDbPath);
  }
  delete process.env.HUB_API_SECRET;
  delete process.env.GEMINI_API_KEY;
});

after(() => {
  closeDb();
  fs.rmSync(tempDir, { recursive: true, force: true });
});

test('1. DB schema & defaults seed Dad, Isaac, Nigel, habits, and Pokemon profiles', () => {
  const db = getDb();
  const users = db.prepare('SELECT slug, role FROM users ORDER BY id').all() as Array<{
    slug: string;
    role: string;
  }>;
  assert.deepEqual(
    users.map((u) => u.slug),
    ['dad', 'isaac', 'nigel', 'family']
  );

  const isaacPoke = getPokemonProfile('isaac');
  assert.equal(isaacPoke.buddy_name, 'Pikachu');
  assert.equal(isaacPoke.buddy_id, 25);

  const nigelPoke = getPokemonProfile('nigel');
  assert.equal(nigelPoke.buddy_name, 'Lucario');

  const today = getLocalDateString(new Date('2026-11-30T23:30:00Z'), 'America/Chicago');
  assert.equal(today, '2026-11-30');
});

for (const sourceKey of Object.keys(RSS_FEEDS) as RssSourceKey[]) {
  test(`2. RSS source [${sourceKey}] normalizes items and routes to expected member`, async () => {
    const mockParser = {
      async parseURL() {
        return {
          title: `${sourceKey} Feed`,
          items: [
            {
              title: `Sample ${sourceKey} headline with extra whitespace   for testing`,
              link: `https://example.com/${sourceKey}/1`,
              pubDate: 'Mon, 30 Nov 2026 12:00:00 GMT',
              contentSnippet: 'Short summary for testing normalization.',
              guid: `${sourceKey}-1`,
            },
          ],
        };
      },
    };

    const result = await fetchRssSource(sourceKey, 5, mockParser);
    assert.equal(result.source, sourceKey);
    assert.equal(result.items.length, 1);
    assert.equal(result.items[0].memberSlug, RSS_FEEDS[sourceKey].memberSlug);
    assert.ok(!result.items[0].title.includes('   '));
  });
}

test('3. RSS source validator rejects unknown sources', () => {
  assert.equal(isValidRssSource('pokemon'), true);
  assert.equal(isValidRssSource('unknown-feed'), false);
});

test('4. Gemini curator pipeline persists structured cards and caps CYD headlines', async () => {
  const mockRss = [
    {
      source: 'pokemon' as const,
      memberSlug: 'isaac',
      title: 'New Scarlet & Violet Promo Card Revealed',
      link: 'https://example.com/poke',
      pubDate: '2026-11-30',
      summary: 'A new promo card is releasing next month.',
      guid: 'poke-1',
    },
  ];

  const mockGenerator = async () =>
    JSON.stringify([
      {
        source: 'gemini:pokemon',
        member_slug: 'isaac',
        title: 'New Pokémon Promo Card!',
        summary: 'A new Scarlet & Violet promo card arrives next month.',
        cyd_headline: 'New Pokemon Promo Card Revealed Today!! Extra Long',
        url: 'https://example.com/poke',
      },
    ]);

  const result = await curateDailyFeed({
    rssItemsOverride: mockRss,
    generator: mockGenerator,
  });

  assert.equal(result.usedGemini, true);
  assert.equal(result.insertedCount, 1);
  assert.ok(result.cards[0].cyd_headline.length <= 42);

  const db = getDb();
  const rows = db.prepare('SELECT * FROM feed_items').all() as Array<{ cyd_headline: string }>;
  assert.equal(rows.length, 1);
  assert.ok(rows[0].cyd_headline.length <= 42);
});

test('5. Gemini curator falls back cleanly when GEMINI_API_KEY is missing', async () => {
  const result = await curateDailyFeed({ rssItemsOverride: [] });
  assert.equal(result.usedGemini, false);
  assert.ok(result.insertedCount >= 2);
});

test('6. Email ingest pipeline (gmail@CC) strips HTML and saves feed item', () => {
  const record = ingestEmailUpdate({
    subject: 'Daily CC: Isaac Soccer Practice & Nigel Robotics Club',
    body: '<p>Reminder: <b>Soccer</b> at 5:00 PM.<br/>Robotics at 6:00 PM.</p>',
    from: 'darryl.erby@gmail.com',
    member_slug: 'family',
  });

  assert.equal(record.source, 'email');
  assert.equal(record.member_slug, 'family');
  assert.ok(!record.summary.includes('<p>'));
  assert.ok(record.cyd_headline.length <= 42);

  assert.throws(() => ingestEmailUpdate({ subject: '', body: 'hello' }), /required/);
});

test('7. CYD snapshot stays under 2KB and 1-tap toggle updates Pokemon XP', () => {
  const before = buildCydSnapshot('isaac');
  const payloadBytes = Buffer.byteLength(JSON.stringify(before), 'utf8');
  assert.ok(payloadBytes < 2048, `Expected <2048 bytes, got ${payloadBytes}`);
  assert.ok(before.habits.length > 0);

  const firstHabit = before.habits[0];
  assert.equal(firstHabit.done, false);

  const toggledOn = toggleTrackerItem('habit', firstHabit.id);
  assert.equal(toggledOn.done, true);
  assert.equal(toggledOn.profile.xp, before.buddy.xp + firstHabit.xp);

  const toggledOff = toggleTrackerItem('habit', firstHabit.id);
  assert.equal(toggledOff.done, false);
  assert.equal(toggledOff.profile.xp, before.buddy.xp);
});

test('8. Auth guard enforces HUB_API_SECRET when configured', () => {
  const openReq = new Request('http://localhost/api/v1/cyd/toggle', { method: 'POST' });
  assert.equal(isAuthorizedRequest(openReq), true);

  process.env.HUB_API_SECRET = 'top-secret-123';
  assert.equal(isAuthorizedRequest(openReq), false);

  const headerReq = new Request('http://localhost/api/v1/cyd/toggle', {
    method: 'POST',
    headers: { 'x-hub-secret': 'top-secret-123' },
  });
  assert.equal(isAuthorizedRequest(headerReq), true);

  const bearerReq = new Request('http://localhost/api/v1/cyd/toggle', {
    method: 'POST',
    headers: { authorization: 'Bearer top-secret-123' },
  });
  assert.equal(isAuthorizedRequest(bearerReq), true);
});

test('9. Calendar reminders persist and surface as next_event in CYD snapshot', () => {
  const db = getDb();
  const today = getLocalDateString();
  db.prepare(
    `INSERT INTO events (member_slug, title, event_date, event_time, color)
     VALUES (?, ?, ?, ?, ?)`
  ).run('isaac', 'Soccer Practice at Field 3', today, '5:00 PM', 'green');

  const snapshot = buildCydSnapshot('isaac');
  assert.ok(snapshot.next_event);
  assert.equal(snapshot.next_event.title, 'Soccer Practice at Field 3');
  assert.equal(snapshot.next_event.time, '5:00 PM');
  assert.ok(Buffer.byteLength(JSON.stringify(snapshot), 'utf8') < 2048);
});
