import { db } from '@/lib/db';
import { NextResponse } from 'next/server';


/**
 * Handles GET requests to fetch the profile of the logged-in user.
 */
export async function GET() {
  return NextResponse.json({ message: 'User profile not available without authentication' }, { status: 404 });
}

/**
 * Handles PATCH requests to update the profile of the logged-in user.
 */
export async function PATCH(request: Request) {
  return NextResponse.json({ message: 'Profile updates not available without authentication' }, { status: 401 });
}
