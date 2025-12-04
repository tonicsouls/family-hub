"use client";

import { useState, useEffect, FormEvent } from 'react';
import { useSession } from 'next-auth/react';

interface Post {
  id: number;
  content: string;
  image_url: string | null;
  created_at: string;
  author_name: string;
  author_avatar: string | null;
}

interface Comment {
  id: number;
  content: string;
  created_at: string;
  author_name: string;
  author_avatar: string | null;
}

const FamilyFeed = () => {
  const { data: session, status } = useSession();
  const [posts, setPosts] = useState<Post[]>([]);
  const [newPostContent, setNewPostContent] = useState('');
  const [newPostImageUrl, setNewPostImageUrl] = useState('');
  const [loadingPosts, setLoadingPosts] = useState(true);
  const [postsError, setPostsError] = useState<string | null>(null);
  const [showCommentsForPost, setShowCommentsForPost] = useState<number | null>(null);
  const [currentPostComments, setCurrentPostComments] = useState<Comment[]>([]);
  const [newCommentContent, setNewCommentContent] = useState('');
  const [loadingComments, setLoadingComments] = useState(false);
  const [commentsError, setCommentsError] = useState<string | null>(null);


  // Fetch all posts
  useEffect(() => {
    if (status !== 'authenticated') {
      setLoadingPosts(false);
      return;
    }

    const fetchPosts = async () => {
      try {
        const response = await fetch('/api/posts');
        if (!response.ok) {
          throw new Error('Failed to fetch posts');
        }
        const data: Post[] = await response.json();
        setPosts(data);
      } catch (err) {
        setPostsError(err instanceof Error ? err.message : 'An unknown error occurred');
      } finally {
        setLoadingPosts(false);
      }
    };

    fetchPosts();
  }, [session, status]);

  // Handle new post submission
  const handlePostSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!newPostContent.trim() && !newPostImageUrl.trim()) return;
    if (status !== 'authenticated') return;

    try {
      const response = await fetch('/api/posts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content: newPostContent, imageUrl: newPostImageUrl }),
      });

      if (!response.ok) {
        throw new Error('Failed to create post');
      }

      const newPost = await response.json();
      setPosts([newPost, ...posts]);
      setNewPostContent('');
      setNewPostImageUrl('');
    } catch (err) {
      setPostsError(err instanceof Error ? err.message : 'An unknown error occurred');
    }
  };

  // Fetch comments for a specific post
  const fetchComments = async (postId: number) => {
    setLoadingComments(true);
    setCommentsError(null);
    try {
      const response = await fetch(`/api/posts/${postId}/comments`);
      if (!response.ok) {
        throw new Error('Failed to fetch comments');
      }
      const data: Comment[] = await response.json();
      setCurrentPostComments(data);
    } catch (err) {
      setCommentsError(err instanceof Error ? err.message : 'An unknown error occurred');
    } finally {
      setLoadingComments(false);
    }
  };

  // Handle comment submission
  const handleCommentSubmit = async (e: FormEvent, postId: number) => {
    e.preventDefault();
    if (!newCommentContent.trim()) return;
    if (status !== 'authenticated') return;

    try {
      const response = await fetch(`/api/posts/${postId}/comments`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content: newCommentContent }),
      });

      if (!response.ok) {
        throw new Error('Failed to create comment');
      }

      const newComment = await response.json();
      setCurrentPostComments([...currentPostComments, newComment]);
      setNewCommentContent('');
    } catch (err) {
      setCommentsError(err instanceof Error ? err.message : 'An unknown error occurred');
    }
  };


  if (loadingPosts) {
    return <div className="p-4 text-center">Loading Family Feed...</div>;
  }

  if (postsError) {
    return <div className="p-4 text-red-500 text-center">Error: {postsError}</div>;
  }

  return (
    <div className="bg-white p-6 rounded-lg shadow-md mt-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Family Feed</h2>

      {/* New Post Form */}
      <form onSubmit={handlePostSubmit} className="mb-8 p-4 border rounded-lg bg-gray-50">
        <textarea
          value={newPostContent}
          onChange={(e) => setNewPostContent(e.target.value)}
          placeholder="What's on your mind, family?"
          className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 mb-2"
          rows={3}
        />
        <input
          type="text"
          value={newPostImageUrl}
          onChange={(e) => setNewPostImageUrl(e.target.value)}
          placeholder="Optional: Image URL"
          className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 mb-2"
        />
        <button
          type="submit"
          className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          Post to Feed
        </button>
      </form>

      {/* Posts List */}
      <div className="space-y-6">
        {posts.length > 0 ? (
          posts.map((post) => (
            <div key={post.id} className="border p-4 rounded-lg shadow-sm bg-white">
              <div className="flex items-center mb-2">
                {post.author_avatar && (
                  <img src={post.author_avatar} alt={post.author_name} className="w-8 h-8 rounded-full mr-2 object-cover" />
                )}
                <span className="font-semibold text-gray-800">{post.author_name}</span>
                <span className="text-sm text-gray-500 ml-auto">{new Date(post.created_at).toLocaleString()}</span>
              </div>
              {post.content && <p className="text-gray-700 mb-2">{post.content}</p>}
              {post.image_url && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={post.image_url} alt="Post image" className="w-full h-auto rounded-md mt-2 max-h-96 object-contain" />
              )}
              
              <div className="mt-4">
                <button 
                  onClick={() => {
                    if (showCommentsForPost === post.id) {
                      setShowCommentsForPost(null);
                    } else {
                      setShowCommentsForPost(post.id);
                      fetchComments(post.id);
                    }
                  }}
                  className="text-blue-500 hover:underline text-sm"
                >
                  {showCommentsForPost === post.id ? 'Hide Comments' : `View Comments (${currentPostComments.length})`}
                </button>

                {showCommentsForPost === post.id && (
                  <div className="mt-4 border-t pt-4">
                    {loadingComments && <p className="text-sm text-center">Loading comments...</p>}
                    {commentsError && <p className="text-sm text-red-500 text-center">Error loading comments: {commentsError}</p>}
                    
                    {currentPostComments.length > 0 ? (
                      <div className="space-y-3">
                        {currentPostComments.map(comment => (
                          <div key={comment.id} className="bg-gray-50 p-3 rounded-lg text-sm">
                            <div className="flex items-center mb-1">
                              {comment.author_avatar && (
                                <img src={comment.author_avatar} alt={comment.author_name} className="w-6 h-6 rounded-full mr-2 object-cover" />
                              )}
                              <span className="font-semibold text-gray-700">{comment.author_name}</span>
                              <span className="text-xs text-gray-500 ml-auto">{new Date(comment.created_at).toLocaleString()}</span>
                            </div>
                            <p className="text-gray-600">{comment.content}</p>
                          </div>
                        ))}
                      </div>
                    ) : (
                      !loadingComments && !commentsError && <p className="text-sm text-gray-500">No comments yet. Be the first!</p>
                    )}

                    <form onSubmit={(e) => handleCommentSubmit(e, post.id)} className="mt-4 flex gap-2">
                      <input
                        type="text"
                        value={newCommentContent}
                        onChange={(e) => setNewCommentContent(e.target.value)}
                        placeholder="Add a comment..."
                        className="flex-grow p-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                      <button
                        type="submit"
                        className="bg-blue-500 text-white px-3 py-1 rounded-md text-sm hover:bg-blue-600 focus:outline-none"
                      >
                        Comment
                      </button>
                    </form>
                  </div>
                )}
              </div>
            </div>
          ))
        ) : (
          !loadingPosts && !postsError && <p className="text-gray-500 text-center">No posts yet. Be the first to share something!</p>
        )}
      </div>
    </div>
  );
};

export default FamilyFeed;
