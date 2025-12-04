import { db } from '@/lib/db';
import { NextResponse } from 'next/server';

interface RouteParams {
  params: {
    id: string;
  };
}

/**
 * Handles PATCH requests to update a todo item, e.g., mark as complete.
 */
export async function PATCH(request: Request, { params }: RouteParams) {
  try {
    const { id } = params;
    const { is_completed } = await request.json();

    if (typeof is_completed !== 'boolean') {
      return NextResponse.json({ message: 'Invalid "is_completed" value' }, { status: 400 });
    }

    // Convert boolean to integer for SQLite (0 or 1)
    const completedValue = is_completed ? 1 : 0;

    const stmt = db.prepare(
      'UPDATE todos SET is_completed = ? WHERE id = ?'
    );
    const info = stmt.run(completedValue, id);

    if (info.changes === 0) {
      return NextResponse.json({ message: 'Todo not found' }, { status: 404 });
    }

    const updatedTodo = db.prepare('SELECT * FROM todos WHERE id = ?').get(id);

    return NextResponse.json(updatedTodo);
  } catch (error) {
    console.error(`Failed to update todo ${params.id}:`, error);
    return NextResponse.json({ message: 'Failed to update todo' }, { status: 500 });
  }
}
