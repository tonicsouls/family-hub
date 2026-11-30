import { NextResponse } from 'next/server';
import { buildCydSnapshot } from '@/lib/cyd';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const member = searchParams.get('member') || 'isaac';
    const snapshot = buildCydSnapshot(member);
    return NextResponse.json(snapshot);
  } catch (error) {
    console.error('CYD snapshot error:', error);
    return NextResponse.json({ error: 'Failed to build CYD snapshot' }, { status: 500 });
  }
}
