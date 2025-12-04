"use client";

import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';

interface Joke {
  setup: string;
  punchline: string;
}

const DailyJoke = () => {
  const { data: session, status } = useSession();
  const [joke, setJoke] = useState<Joke | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (status !== 'authenticated') {
      setIsLoading(false);
      return;
    }

    const fetchJoke = async () => {
      try {
        const response = await fetch('/api/jokes');
        if (!response.ok) {
          throw new Error('Failed to fetch joke');
        }
        const data: Joke = await response.json();
        setJoke(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An unknown error occurred');
      } finally {
        setIsLoading(false);
      }
    };

    fetchJoke();
  }, [session, status]);

  if (isLoading) {
    return (
      <div className="bg-white p-6 rounded-lg shadow-md mt-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Daily Joke</h2>
        <p className="text-center">Loading joke...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white p-6 rounded-lg shadow-md mt-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Daily Joke</h2>
        <p className="text-red-500 text-center">Error: {error}</p>
      </div>
    );
  }

  if (!joke) {
    return (
      <div className="bg-white p-6 rounded-lg shadow-md mt-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Daily Joke</h2>
        <p className="text-gray-500 text-center">No joke available today.</p>
      </div>
    );
  }

  return (
    <div className="bg-white p-6 rounded-lg shadow-md mt-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Daily Joke</h2>
      <div className="text-lg text-gray-700">
        <p className="mb-2">**Setup:** {joke.setup}</p>
        <p className="font-semibold">**Punchline:** {joke.punchline}</p>
      </div>
    </div>
  );
};

export default DailyJoke;
