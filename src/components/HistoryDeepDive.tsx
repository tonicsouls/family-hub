"use client";

import { useState, useEffect } from 'react';

interface HistoryArticle {
  title: string;
  summary: string;
  url: string;
  wikipediaId: number;
}

const HistoryDeepDive = () => {
  const [articles, setArticles] = useState<HistoryArticle[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchHistoryContent = async () => {
      try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 10000); // 10 second timeout

        const response = await fetch('/api/history/civilizations', {
          signal: controller.signal
        });
        clearTimeout(timeoutId);

        if (!response.ok) {
          throw new Error('Failed to fetch historical content');
        }
        const data: HistoryArticle[] = await response.json();
        setArticles(data);
      } catch (err) {
        if (err instanceof Error && err.name === 'AbortError') {
          setError('Request timed out. Loading historical content takes a moment.');
        } else {
          setError(err instanceof Error ? err.message : 'An unknown error occurred');
        }
      } finally {
        setIsLoading(false);
      }
    };

    fetchHistoryContent();
  }, []);

  if (isLoading) {
    return (
      <div className="bg-white p-6 rounded-lg shadow-md mt-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Nigel&apos;s History Deep Dive</h2>
        <div className="p-4 text-center text-gray-500">Loading historical insights...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white p-6 rounded-lg shadow-md mt-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Nigel&apos;s History Deep Dive</h2>
        <div className="p-4 text-center text-amber-600 bg-amber-50 rounded-lg">
          <p>⚠️ {error}</p>
          <p className="text-sm mt-2">Historical content from Wikipedia is temporarily unavailable.</p>
        </div>
      </div>
    );
  }

  if (articles.length === 0) {
    return (
      <div className="bg-white p-6 rounded-lg shadow-md mt-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Nigel&apos;s History Deep Dive</h2>
        <div className="p-4 text-center text-gray-500">No historical content found.</div>
      </div>
    );
  }

  return (
    <div className="bg-white p-6 rounded-lg shadow-md mt-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Nigel&apos;s History Deep Dive</h2>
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

