import { db } from '@/lib/db';
import { NextResponse } from 'next/server';

// Type definitions for database results
interface HabitEntry {
  id: number;
  habit_id: number;
  entry_date: string;
}

/**
 * Handles GET requests to fetch all habit entries for the current date.
 */
export async function GET() {
  try {
    const today = new Date().toISOString().slice(0, 10); // YYYY-MM-DD
    const entries = db.prepare('SELECT * FROM habit_entries WHERE entry_date = ?').all(today);
    return NextResponse.json(entries);
  } catch (error) {
    console.error('Failed to fetch habit entries:', error);
    return NextResponse.json({ message: 'Failed to fetch habit entries' }, { status: 500 });
  }
}


/**
 * Handles POST requests to toggle a habit entry for the current date.
 * If an entry exists for the habit today, it's deleted (toggled off).
 * If it doesn't exist, it's created (toggled on).
 */
export async function POST(request: Request) {
  try {
    const { habitId } = await request.json();

    if (!habitId) {
      return NextResponse.json({ message: 'Habit ID is required' }, { status: 400 });
    }

    const today = new Date().toISOString().slice(0, 10); // YYYY-MM-DD

    // Check if an entry already exists for this habit today
    const existingEntry = db.prepare(
      'SELECT id FROM habit_entries WHERE habit_id = ? AND entry_date = ?'
    ).get(habitId, today) as HabitEntry | undefined;

    if (existingEntry) {
      // If it exists, delete it
      const stmt = db.prepare('DELETE FROM habit_entries WHERE id = ?');
      stmt.run(existingEntry.id);
      return NextResponse.json({ message: 'Habit entry deleted', status: 'deleted' });
    } else {
      // If it doesn't exist, create it
      const stmt = db.prepare('INSERT INTO habit_entries (habit_id, entry_date) VALUES (?, ?)');
      const info = stmt.run(habitId, today);
      const newEntry = db.prepare('SELECT * FROM habit_entries WHERE id = ?').get(info.lastInsertRowid) as HabitEntry;
      return NextResponse.json({ ...newEntry, status: 'created' }, { status: 201 });
    }

  } catch (error) {
    console.error('Failed to toggle habit entry:', error);
    return NextResponse.json({ message: 'Failed to toggle habit entry' }, { status: 500 });
  }
}
