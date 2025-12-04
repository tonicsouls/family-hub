"use client";

import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';

interface Article {
  title: string;
  description: string;
  url: string;
  image?: string;
  publishedAt: string;
  content?: string;
}

const PokemonNews = () => {
  const { data: session, status } = useSession();
  const [articles, setArticles] = useState<Article[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Only fetch if authenticated
    if (status !== 'authenticated') {
      setIsLoading(false);
      return;
    }

    const fetchPokemonNews = async () => {
      try {
        const response = await fetch('/api/news/pokemon');
        if (!response.ok) {
          throw new Error('Failed to fetch Pokémon news');
        }
        const data: Article[] = await response.json();
        setArticles(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An unknown error occurred');
      } finally {
        setIsLoading(false);
      }
    };

    fetchPokemonNews();
  }, [session, status]); // Refetch if session status changes

  if (isLoading) {
    return <div className="p-4 text-center">Loading Pokémon news...</div>;
  }

  if (error) {
    return <div className="p-4 text-red-500 text-center">Error: {error}</div>;
  }

  if (articles.length === 0) {
    return <div className="p-4 text-center text-gray-500">No Pokémon news found.</div>;
  }

  return (
    <div className="bg-white p-6 rounded-lg shadow-md mt-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Pokémon News for Isaac</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {articles.map((article, index) => (
          <a key={index} href={article.url} target="_blank" rel="noopener noreferrer" className="block border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
            {article.image && (
              <img src={article.image} alt={article.title} className="w-full h-48 object-cover"/>
            )}
            <div className="p-4">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{article.title}</h3>
              <p className="text-sm text-gray-600 line-clamp-3">{article.description}</p>
              <p className="text-xs text-gray-500 mt-2">{new Date(article.publishedAt).toLocaleDateString()}</p>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
};

export default PokemonNews;
