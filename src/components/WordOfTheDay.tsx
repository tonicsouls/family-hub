"use client";

import { useState, useEffect } from 'react';

interface WordData {
  word: string;
  simple: string;
  advanced: string;
  example: string;
}

const WordOfTheDay = () => {
  const [wordData, setWordData] = useState<WordData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchWord = async () => {
      try {
        const response = await fetch('/api/word-of-day');
        if (!response.ok) {
          throw new Error('Failed to fetch Word of the Day');
        }
        const data: WordData = await response.json();
        setWordData(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An unknown error occurred');
      } finally {
        setIsLoading(false);
      }
    };

    fetchWord();
  }, []); // Empty dependency array means this runs once on mount

  if (isLoading) {
    return (
      <div className="bg-white p-6 rounded-lg shadow-md mt-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Word of the Day</h2>
        <p className="text-center">Loading word...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white p-6 rounded-lg shadow-md mt-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Word of the Day</h2>
        <p className="text-red-500 text-center">Error: {error}</p>
      </div>
    );
  }

  if (!wordData) {
    return (
      <div className="bg-white p-6 rounded-lg shadow-md mt-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Word of the Day</h2>
        <p className="text-gray-500 text-center">No word available today.</p>
      </div>
    );
  }

  return (
    <div className="bg-white p-6 rounded-lg shadow-md mt-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Word of the Day</h2>
      <div className="text-lg text-gray-700 mb-2">
        <p className="font-semibold text-blue-700">{wordData.word}</p>
      </div>
      <div className="text-gray-600 mb-1">
        <p><span className="font-medium">Simple:</span> {wordData.simple}</p>
      </div>
      <div className="text-gray-600 mb-1">
        <p><span className="font-medium">Advanced:</span> {wordData.advanced}</p>
      </div>
      <div className="text-gray-500 text-sm italic">
        <p>Example: "{wordData.example}"</p>
      </div>
    </div>
  );
};

export default WordOfTheDay;