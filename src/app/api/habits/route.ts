import { db } from '@/lib/db';
import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '../auth/[...nextauth]/route';

/**
 * Handles GET requests to fetch all habits for the logged-in user.
 */
export async function GET() {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  }

  try {
    const habits = db.prepare('SELECT * FROM habits WHERE user_id = ? ORDER BY created_at DESC').all(session.user.id);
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
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { name } = await request.json();

    if (!name) {
      return NextResponse.json({ message: 'Habit name is required' }, { status: 400 });
    }
    
    const stmt = db.prepare('INSERT INTO habits (name, user_id) VALUES (?, ?)');
    const info = stmt.run(name, session.user.id);

    const newHabit = db.prepare('SELECT * FROM habits WHERE id = ?').get(info.lastInsertRowid);

    return NextResponse.json(newHabit, { status: 201 });
  } catch (error) {
    console.error('Failed to create habit:', error);
    return NextResponse.json({ message: 'Failed to create habit' }, { status: 500 });
  }
}
