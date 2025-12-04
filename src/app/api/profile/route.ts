import { db } from '@/lib/db';
import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '../../auth/[...nextauth]/route';

/**
 * Handles GET requests to fetch the profile of the logged-in user.
 */
export async function GET() {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  }

  try {
    const user = db.prepare('SELECT id, name, username, avatar_url FROM users WHERE id = ?').get(session.user.id);
    
    if (!user) {
      return NextResponse.json({ message: 'User not found' }, { status: 404 });
    }

    return NextResponse.json(user);
  } catch (error) {
    console.error('Failed to fetch user profile:', error);
    return NextResponse.json({ message: 'Failed to fetch user profile' }, { status: 500 });
  }
}

/**
 * Handles PATCH requests to update the profile of the logged-in user.
 */
export async function PATCH(request: Request) {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { name, avatar_url } = await request.json();
    let updateFields: string[] = [];
    let updateValues: (string | null)[] = [];

    if (name !== undefined) {
      updateFields.push('name = ?');
      updateValues.push(name);
    }
    if (avatar_url !== undefined) {
      updateFields.push('avatar_url = ?');
      updateValues.push(avatar_url);
    }

    if (updateFields.length === 0) {
      return NextResponse.json({ message: 'No fields to update' }, { status: 400 });
    }

    const stmt = db.prepare(`UPDATE users SET ${updateFields.join(', ')} WHERE id = ?`);
    const info = stmt.run(...updateValues, session.user.id);

    if (info.changes === 0) {
      return NextResponse.json({ message: 'User not found or no changes made' }, { status: 404 });
    }

    const updatedUser = db.prepare('SELECT id, name, username, avatar_url FROM users WHERE id = ?').get(session.user.id);
    return NextResponse.json(updatedUser);
  } catch (error) {
    console.error('Failed to update user profile:', error);
    return NextResponse.json({ message: 'Failed to update user profile' }, { status: 500 });
  }
}
