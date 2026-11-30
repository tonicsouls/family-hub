import { NextResponse } from 'next/server';
import { getDb } from '@/lib/db';
import { isAuthorizedRequest } from '@/lib/auth';

export async function DELETE(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  if (!isAuthorizedRequest(request)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { id } = await context.params;
    const eventId = Number(id);
    if (!Number.isInteger(eventId) || eventId <= 0) {
      return NextResponse.json({ error: 'Valid event id is required' }, { status: 400 });
    }

    const db = getDb();
    const info = db.prepare('DELETE FROM events WHERE id = ?').run(eventId);
    if (info.changes === 0) {
      return NextResponse.json({ error: 'Event not found' }, { status: 404 });
    }

    return NextResponse.json({ deleted: true, id: eventId });
  } catch (error) {
    console.error('Event delete error:', error);
    return NextResponse.json({ error: 'Failed to delete event' }, { status: 500 });
  }
}
