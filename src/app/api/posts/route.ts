import { db } from '@/lib/db';
import { NextResponse } from 'next/server';


/**
 * Handles GET requests to fetch all posts in the family feed.
 * Includes author information.
 */
export async function GET() {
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
  try {
    const { content, imageUrl } = await request.json();

    if (!content && !imageUrl) {
      return NextResponse.json({ message: 'Post must have content or an image' }, { status: 400 });
    }

    // Assuming user_id can be nullable or a default is handled by the DB for unauthenticated posts
    const stmt = db.prepare('INSERT INTO posts (content, image_url) VALUES (?, ?)');
    const info = stmt.run(content, imageUrl);

    const newPost = db.prepare(`
      SELECT
        p.id,
        p.content,
        p.image_url,
        p.created_at
      FROM posts p
      WHERE p.id = ?
    `).get(info.lastInsertRowid);

    return NextResponse.json(newPost, { status: 201 });
  } catch (error) {
    console.error('Failed to create post:', error);
    return NextResponse.json({ message: 'Failed to create post' }, { status: 500 });
  }
}
