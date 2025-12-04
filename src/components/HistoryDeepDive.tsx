"use client";

import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';

interface HistoryArticle {
  title: string;
  summary: string;
  url: string;
  wikipediaId: number;
}

const HistoryDeepDive = () => {
  const { data: session, status } = useSession();
  const [articles, setArticles] = useState<HistoryArticle[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (status !== 'authenticated') {
      setIsLoading(false);
      return;
    }

    const fetchHistoryContent = async () => {
      try {
        const response = await fetch('/api/history/civilizations');
        if (!response.ok) {
          throw new Error('Failed to fetch historical content');
        }
        const data: HistoryArticle[] = await response.json();
        setArticles(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An unknown error occurred');
      } finally {
        setIsLoading(false);
      }
    };

    fetchHistoryContent();
  }, [session, status]);

  if (isLoading) {
    return <div className="p-4 text-center">Loading historical insights...</div>;
  }

  if (error) {
    return <div className="p-4 text-red-500 text-center">Error: {error}</div>;
  }

  if (articles.length === 0) {
    return <div className="p-4 text-center text-gray-500">No historical content found.</div>;
  }

  return (
    <div className="bg-white p-6 rounded-lg shadow-md mt-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Nigel's History Deep Dive</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {articles.map((article) => (
          <a key={article.wikipediaId} href={article.url} target="_blank" rel="noopener noreferrer" className="block border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow p-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">{article.title}</h3>
            <p className="text-sm text-gray-700 line-clamp-4">{article.summary}</p>
            <p className="text-xs text-blue-600 mt-2 hover:underline">Read more on Wikipedia</p>
          </a>
        ))}
      </div>
    </div>
  );
};

export default HistoryDeepDive;
