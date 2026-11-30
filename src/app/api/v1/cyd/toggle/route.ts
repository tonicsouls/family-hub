import { NextResponse } from 'next/server';
import { isAuthorizedRequest } from '@/lib/auth';
import { toggleTrackerItem } from '@/lib/cyd';

export async function POST(request: Request) {
  if (!isAuthorizedRequest(request)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await request.json();
    const kind = body.kind === 'todo' ? 'todo' : 'habit';
    const id = Number(body.id);
    if (!Number.isInteger(id) || id <= 0) {
      return NextResponse.json({ error: 'Valid numeric id is required' }, { status: 400 });
    }

    const result = toggleTrackerItem(kind, id);
    return NextResponse.json(result);
  } catch (error) {
    const msg = error instanceof Error ? error.message : 'Toggle failed';
    const status = msg.includes('not found') ? 404 : 500;
    return NextResponse.json({ error: msg }, { status });
  }
}
