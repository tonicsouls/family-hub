import { NextResponse } from 'next/server';
import { getDb } from '@/lib/db';
import { getLocalDateString } from '@/lib/date';
import { isAuthorizedRequest } from '@/lib/auth';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const member = searchParams.get('member');
    const today = getLocalDateString();
    const db = getDb();

    const events = member
      ? db
          .prepare(
            `SELECT * FROM events
             WHERE event_date >= ? AND (member_slug = ? OR member_slug = 'family')
             ORDER BY event_date ASC, event_time ASC, id ASC LIMIT 20`
          )
          .all(today, member)
      : db
          .prepare(
            `SELECT * FROM events
             WHERE event_date >= ?
             ORDER BY event_date ASC, event_time ASC, id ASC LIMIT 20`
          )
          .all(today);

    return NextResponse.json({ today, events });
  } catch (error) {
    console.error('Events fetch error:', error);
    return NextResponse.json({ error: 'Failed to fetch events' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  if (!isAuthorizedRequest(request)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await request.json();
    const title = body?.title?.trim();
    const eventDate = body?.event_date?.trim() || getLocalDateString();
    const eventTime = body?.event_time?.trim() || null;
    const memberSlug = (body?.member_slug || 'family').toLowerCase();
    const color = body?.color?.trim() || 'blue';

    if (!title) {
      return NextResponse.json({ error: 'Event title is required' }, { status: 400 });
    }

    const db = getDb();
    const info = db
      .prepare(
        `INSERT INTO events (member_slug, title, event_date, event_time, color)
         VALUES (?, ?, ?, ?, ?)`
      )
      .run(memberSlug, title, eventDate, eventTime, color);

    const created = db.prepare('SELECT * FROM events WHERE id = ?').get(info.lastInsertRowid);
    return NextResponse.json(created, { status: 201 });
  } catch (error) {
    console.error('Event create error:', error);
    return NextResponse.json({ error: 'Failed to create event' }, { status: 500 });
  }
}
