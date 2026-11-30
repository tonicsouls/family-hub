import { NextResponse } from 'next/server';
import { isAuthorizedRequest } from '@/lib/auth';
import { ingestEmailUpdate } from '@/lib/sources/emailIngest';

export async function POST(request: Request) {
  if (!isAuthorizedRequest(request)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const payload = await request.json();
    const record = ingestEmailUpdate(payload);
    return NextResponse.json(record, { status: 201 });
  } catch (error) {
    const msg = error instanceof Error ? error.message : 'Email ingest failed';
    const status = msg.includes('required') ? 400 : 500;
    return NextResponse.json({ error: msg }, { status });
  }
}
