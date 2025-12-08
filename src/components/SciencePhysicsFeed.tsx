// src/components/SciencePhysicsFeed.tsx

import React from 'react';

interface Article {
  id: number;
  title: string;
  summary: string;
  url: string;
}

const scienceArticles: Article[] = [
  {
    id: 1,
    title: "The Wonders of Quantum Entanglement",
    summary: "A brief introduction to quantum entanglement, where particles become connected and instantly share states.",
    url: "https://example.com/quantum-entanglement" // Placeholder URL
  },
  {
    id: 2,
    title: "Exploring the Mysteries of Dark Matter",
    summary: "An overview of dark matter, the invisible substance making up a significant portion of the universe.",
    url: "https://example.com/dark-matter" // Placeholder URL
  },
  {
    id: 3,
    title: "The Physics Behind Rocket Propulsion",
    summary: "How Newton's laws of motion explain the fundamental principles of rocket science.",
    url: "https://example.com/rocket-propulsion" // Placeholder URL
  },
];

const SciencePhysicsFeed: React.FC = () => {
  return (
    <div className="p-5 border border-gray-300 rounded-lg shadow-md mb-6 bg-white">
      <h2 className="text-2xl font-semibold text-gray-800 mb-4">Nigel's Science & Physics Feed</h2>
      <div className="space-y-4">
        {scienceArticles.map((article) => (
          <div key={article.id} className="pb-4 border-b border-gray-200 last:border-b-0">
            <h3 className="text-xl font-medium text-gray-700 mb-1">{article.title}</h3>
            <p className="text-gray-600 mb-2">{article.summary}</p>
            <a href={article.url} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Read More</a>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SciencePhysicsFeed;
