import { db } from '@/lib/db';
import { NextResponse } from 'next/server';


/**
 * Handles GET requests to fetch all todo items for the logged-in user.
 */
export async function GET() {
  try {
    const todos = db.prepare('SELECT * FROM todos ORDER BY created_at DESC').all();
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
  try {
    const { task } = await request.json();

    if (!task) {
      return NextResponse.json({ message: 'Task content is required' }, { status: 400 });
    }

    const stmt = db.prepare('INSERT INTO todos (task) VALUES (?)');
    const info = stmt.run(task);

    const newTodo = db.prepare('SELECT * FROM todos WHERE id = ?').get(info.lastInsertRowid);

    return NextResponse.json(newTodo, { status: 201 });
  } catch (error) {
    console.error('Failed to create todo:', error);
    return NextResponse.json({ message: 'Failed to create todo' }, { status: 500 });
  }
}
