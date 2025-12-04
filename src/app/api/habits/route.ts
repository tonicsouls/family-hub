import { db } from '@/lib/db';
import { NextResponse } from 'next/server';

/**
 * Handles GET requests to fetch all habits.
 * For simplicity, this fetches all habits. A future enhancement could be to fetch habits per user.
 */
export async function GET() {
  try {
    // In a real app, you'd likely fetch habits for the logged-in user.
    // SELECT h.*, he.entry_date FROM habits h LEFT JOIN habit_entries he ON h.id = he.habit_id WHERE he.entry_date = CURRENT_DATE
    const habits = db.prepare('SELECT * FROM habits ORDER BY created_at DESC').all();
    return NextResponse.json(habits);
  } catch (error) {
    console.error('Failed to fetch habits:', error);
    return NextResponse.json({ message: 'Failed to fetch habits' }, { status: 500 });
  }
}

/**
 * Handles POST requests to create a new habit.
 */
export async function POST(request: Request) {
  try {
    const { name, userId } = await request.json();

    if (!name) {
      return NextResponse.json({ message: 'Habit name is required' }, { status: 400 });
    }
    
    // In a real app, userId would come from the session. We'll pass it for now.
    if (!userId) {
       return NextResponse.json({ message: 'User ID is required' }, { status: 400 });
    }

    const stmt = db.prepare('INSERT INTO habits (name, user_id) VALUES (?, ?)');
    const info = stmt.run(name, userId);

    const newHabit = db.prepare('SELECT * FROM habits WHERE id = ?').get(info.lastInsertRowid);

    return NextResponse.json(newHabit, { status: 201 });
  } catch (error) {
    console.error('Failed to create habit:', error);
    return NextResponse.json({ message: 'Failed to create habit' }, { status: 500 });
  }
}
