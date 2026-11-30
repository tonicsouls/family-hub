import { getDb } from '@/lib/db';
import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const member = searchParams.get('member');
    const db = getDb();

    const habits = member
      ? db
          .prepare('SELECT * FROM habits WHERE active = 1 AND (member_slug = ? OR member_slug = ?) ORDER BY sort_order ASC, created_at DESC')
          .all(member, 'family')
      : db.prepare('SELECT * FROM habits WHERE active = 1 ORDER BY sort_order ASC, created_at DESC').all();

    return NextResponse.json(habits);
  } catch (error) {
    console.error('Failed to fetch habits:', error);
    return NextResponse.json({ message: 'Failed to fetch habits' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = body?.name?.trim();
    const memberSlug = (body?.member_slug || 'family').toLowerCase();
    const xpValue = Number(body?.xp_value ?? 15);

    if (!name) {
      return NextResponse.json({ message: 'Habit name is required' }, { status: 400 });
    }

    const db = getDb();
    const user = db.prepare('SELECT id FROM users WHERE slug = ?').get(memberSlug) as { id: number } | undefined;
    const info = db
      .prepare('INSERT INTO habits (user_id, member_slug, name, xp_value) VALUES (?, ?, ?, ?)')
      .run(user?.id ?? null, memberSlug, name, xpValue);

    const newHabit = db.prepare('SELECT * FROM habits WHERE id = ?').get(info.lastInsertRowid);
    return NextResponse.json(newHabit, { status: 201 });
  } catch (error) {
    console.error('Failed to create habit:', error);
    return NextResponse.json({ message: 'Failed to create habit' }, { status: 500 });
  }
}
