import { NextResponse } from 'next/server';
import { getDb } from '@/lib/db';
import { getLocalDateString } from '@/lib/date';
import { curateDailyFeed } from '@/lib/sources/geminiCurator';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const member = searchParams.get('member');
    const db = getDb();
    const today = getLocalDateString();

    const todayCount = (
      db
        .prepare("SELECT COUNT(*) as count FROM feed_items WHERE feed_date = ? AND source != 'email'")
        .get(today) as { count: number }
    ).count;

    if (todayCount === 0 && searchParams.get('autorefresh') !== 'false') {
      await curateDailyFeed();
    }

    const items = member
      ? db
          .prepare(
            `SELECT * FROM feed_items
             WHERE member_slug = ? OR member_slug = 'family'
             ORDER BY feed_date DESC, id DESC LIMIT 20`
          )
          .all(member)
      : db.prepare('SELECT * FROM feed_items ORDER BY feed_date DESC, id DESC LIMIT 20').all();

    return NextResponse.json({ feedDate: today, items });
  } catch (error) {
    console.error('Feed fetch error:', error);
    return NextResponse.json({ error: 'Failed to load feed' }, { status: 500 });
  }
}
