import { NextResponse } from 'next/server';
import { isAuthorizedRequest } from '@/lib/auth';
import { curateDailyFeed } from '@/lib/sources/geminiCurator';

export async function POST(request: Request) {
  if (!isAuthorizedRequest(request)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const result = await curateDailyFeed();
    return NextResponse.json(result);
  } catch (error) {
    console.error('Feed refresh error:', error);
    return NextResponse.json({ error: 'Failed to refresh daily feed' }, { status: 500 });
  }
}
