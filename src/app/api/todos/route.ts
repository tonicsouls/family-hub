import { db } from '@/lib/db';
import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '../auth/[...nextauth]/route';

/**
 * Handles GET requests to fetch all todo items for the logged-in user.
 */
export async function GET() {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  }

  try {
    const todos = db.prepare('SELECT * FROM todos WHERE user_id = ? ORDER BY created_at DESC').all(session.user.id);
    return NextResponse.json(todos);
  } catch (error) {
    console.error('Failed to fetch todos:', error);
    return NextResponse.json({ message: 'Failed to fetch todos' }, { status: 500 });
  }
}

/**
 * Handles POST requests to create a new todo item for the logged-in user.
 */
export async function POST(request: Request) {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { task } = await request.json();

    if (!task) {
      return NextResponse.json({ message: 'Task content is required' }, { status: 400 });
    }

    const stmt = db.prepare('INSERT INTO todos (task, user_id) VALUES (?, ?)');
    // Use the user ID from the session for security
    const info = stmt.run(task, session.user.id);

    const newTodo = db.prepare('SELECT * FROM todos WHERE id = ?').get(info.lastInsertRowid);

    return NextResponse.json(newTodo, { status: 201 });
  } catch (error) {
    console.error('Failed to create todo:', error);
    return NextResponse.json({ message: 'Failed to create todo' }, { status: 500 });
  }
}
