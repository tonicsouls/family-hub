import { NextResponse } from 'next/server';
import { getDb } from '@/lib/db';
import { getLocalDateString } from '@/lib/date';

export async function GET() {
  try {
    const db = getDb();
    const usersCount = (db.prepare('SELECT COUNT(*) as count FROM users').get() as { count: number }).count;
    const habitsCount = (db.prepare('SELECT COUNT(*) as count FROM habits').get() as { count: number }).count;

    return NextResponse.json({
      status: 'ok',
      date: getLocalDateString(),
      usersCount,
      habitsCount,
      geminiConfigured: Boolean(process.env.GEMINI_API_KEY),
      gnewsConfigured: Boolean(process.env.GNEWS_API_KEY),
      hubSecretConfigured: Boolean(process.env.HUB_API_SECRET),
    });
  } catch (error) {
    console.error('Health check failed:', error);
    return NextResponse.json({ status: 'error' }, { status: 500 });
  }
}
