import { db } from '@/lib/db';
import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '../../auth/[...nextauth]/route';

/**
 * Handles GET requests to fetch all posts in the family feed.
 * Includes author information.
 */
export async function GET() {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  }

  try {
    const posts = db.prepare(`
      SELECT
        p.id,
        p.content,
        p.image_url,
        p.created_at,
        u.name as author_name,
        u.avatar_url as author_avatar
      FROM posts p
      JOIN users u ON p.user_id = u.id
      ORDER BY p.created_at DESC
    `).all();
    return NextResponse.json(posts);
  } catch (error) {
    console.error('Failed to fetch posts:', error);
    return NextResponse.json({ message: 'Failed to fetch posts' }, { status: 500 });
  }
}

/**
 * Handles POST requests to create a new post in the family feed.
 */
export async function POST(request: Request) {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { content, imageUrl } = await request.json();

    if (!content && !imageUrl) {
      return NextResponse.json({ message: 'Post must have content or an image' }, { status: 400 });
    }

    const stmt = db.prepare('INSERT INTO posts (user_id, content, image_url) VALUES (?, ?, ?)');
    const info = stmt.run(session.user.id, content, imageUrl);

    const newPost = db.prepare(`
      SELECT
        p.id,
        p.content,
        p.image_url,
        p.created_at,
        u.name as author_name,
        u.avatar_url as author_avatar
      FROM posts p
      JOIN users u ON p.user_id = u.id
      WHERE p.id = ?
    `).get(info.lastInsertRowid);

    return NextResponse.json(newPost, { status: 201 });
  } catch (error) {
    console.error('Failed to create post:', error);
    return NextResponse.json({ message: 'Failed to create post' }, { status: 500 });
  }
}
