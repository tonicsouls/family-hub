// src/components/DailyJokeAndRiddle.tsx

import React from 'react';

interface Joke {
  id: number;
  question: string;
  answer: string;
}

interface Riddle {
  id: number;
  question: string;
  answer: string;
}

const jokes: Joke[] = [
  { id: 1, question: "Why don't scientists trust atoms?", answer: "Because they make up everything!" },
  { id: 2, question: "What do you call a fake noodle?", answer: "An impasta!" },
  { id: 3, question: "Why did the scarecrow win an award?", answer: "Because he was outstanding in his field!" },
];

const riddles: Riddle[] = [
  { id: 1, question: "I speak without a mouth and hear without ears. I have no body, but I come alive with wind. What am I?", answer: "An echo" },
  { id: 2, question: "What has an eye, but cannot see?", answer: "A needle" },
  { id: 3, question: "What is full of holes but still holds water?", answer: "A sponge" },
];

const DailyJokeAndRiddle: React.FC = () => {
  // Use date to pick a deterministic index so server/client match
  const today = new Date();
  const index = (today.getFullYear() + today.getMonth() + today.getDate()) % jokes.length;

  const dailyJoke = jokes[index % jokes.length];
  const dailyRiddle = riddles[index % riddles.length];

  return (
    <div className="p-5 border border-gray-300 rounded-lg shadow-md mb-6 bg-white">
      <h2 className="text-2xl font-semibold text-gray-800 mb-4">Isaac's Daily Fun</h2>
      <div className="mb-4">
        <h3 className="text-xl font-medium text-gray-700 mb-2">Joke of the Day:</h3>
        <p className="text-gray-600 mb-1"><strong>Q:</strong> {dailyJoke.question}</p>
        <p className="text-gray-600"><strong>A:</strong> {dailyJoke.answer}</p>
      </div>

      <div>
        <h3 className="text-xl font-medium text-gray-700 mb-2">Riddle of the Day:</h3>
        <p className="text-gray-600 mb-1"><strong>Q:</strong> {dailyRiddle.question}</p>
        <p className="text-gray-600"><strong>A:</strong> {dailyRiddle.answer}</p>
      </div>
    </div>
  );
};


export default DailyJokeAndRiddle;
