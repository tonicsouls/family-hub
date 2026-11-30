import { getDb } from '@/lib/db';
import { getLocalDateString } from '@/lib/date';
import { toggleTrackerItem } from '@/lib/cyd';
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const db = getDb();
    const today = getLocalDateString();
    const entries = db.prepare('SELECT * FROM habit_entries WHERE entry_date = ?').all(today);
    return NextResponse.json(entries);
  } catch (error) {
    console.error('Failed to fetch habit entries:', error);
    return NextResponse.json({ message: 'Failed to fetch habit entries' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const { habitId } = await request.json();
    if (!habitId) {
      return NextResponse.json({ message: 'Habit ID is required' }, { status: 400 });
    }

    const result = toggleTrackerItem('habit', Number(habitId));
    return NextResponse.json(
      { ...result, status: result.done ? 'created' : 'deleted' },
      { status: result.done ? 201 : 200 }
    );
  } catch (error) {
    console.error('Failed to toggle habit entry:', error);
    return NextResponse.json({ message: 'Failed to toggle habit entry' }, { status: 500 });
  }
}
