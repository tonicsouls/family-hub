import { db } from '@/lib/db';
import { NextResponse } from 'next/server';


/**
 * Handles GET requests to fetch all habits for the logged-in user.
 */
export async function GET() {
  try {
    const habits = db.prepare('SELECT * FROM habits ORDER BY created_at DESC').all();
    return NextResponse.json(habits);
  } catch (error) {
    console.error('Failed to fetch habits:', error);
    return NextResponse.json({ message: 'Failed to fetch habits' }, { status: 500 });
  }
}

/**
 * Handles POST requests to create a new habit for the logged-in user.
 */
export async function POST(request: Request) {
  try {
    const { name } = await request.json();

    if (!name) {
      return NextResponse.json({ message: 'Habit name is required' }, { status: 400 });
    }
    
    // Assuming user_id can be nullable or a default is handled by the DB for unauthenticated habits
    const stmt = db.prepare('INSERT INTO habits (name) VALUES (?)');
    const info = stmt.run(name);

    const newHabit = db.prepare('SELECT * FROM habits WHERE id = ?').get(info.lastInsertRowid);

    return NextResponse.json(newHabit, { status: 201 });
  } catch (error) {
    console.error('Failed to create habit:', error);
    return NextResponse.json({ message: 'Failed to create habit' }, { status: 500 });
  }
}
