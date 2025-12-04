import { db } from '@/lib/db';
import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '../../../auth/[...nextauth]/route';

interface RouteParams {
  params: {
    postId: string;
  };
}

/**
 * Handles GET requests to fetch comments for a specific post.
 */
export async function GET(request: Request, { params }: RouteParams) {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { postId } = params;
    
    const comments = db.prepare(`
      SELECT
        c.id,
        c.content,
        c.created_at,
        u.name as author_name,
        u.avatar_url as author_avatar
      FROM comments c
      JOIN users u ON c.user_id = u.id
      WHERE c.post_id = ?
      ORDER BY c.created_at ASC
    `).all(postId);

    return NextResponse.json(comments);
  } catch (error) {
    console.error(`Failed to fetch comments for post ${params.postId}:`, error);
    return NextResponse.json({ message: 'Failed to fetch comments' }, { status: 500 });
  }
}

/**
 * Handles POST requests to create a new comment on a specific post.
 */
export async function POST(request: Request, { params }: RouteParams) {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { postId } = params;
    const { content } = await request.json();

    if (!content) {
      return NextResponse.json({ message: 'Comment content is required' }, { status: 400 });
    }

    const stmt = db.prepare('INSERT INTO comments (post_id, user_id, content) VALUES (?, ?, ?)');
    const info = stmt.run(postId, session.user.id, content);

    const newComment = db.prepare(`
      SELECT
        c.id,
        c.content,
        c.created_at,
        u.name as author_name,
        u.avatar_url as author_avatar
      FROM comments c
      JOIN users u ON c.user_id = u.id
      WHERE c.id = ?
    `).get(info.lastInsertRowid);

    return NextResponse.json(newComment, { status: 201 });
  } catch (error) {
    console.error(`Failed to create comment for post ${params.postId}:`, error);
    return NextResponse.json({ message: 'Failed to create comment' }, { status: 500 });
  }
}
