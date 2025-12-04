"use client";

import { useState, useEffect, FormEvent } from 'react';

// Define the type for a single habit item
interface Habit {
  id: number;
  name: string;
  user_id: number;
  created_at: string;
}

const HabitTracker = () => {
  const [habits, setHabits] = useState<Habit[]>([]);
  const [newHabit, setNewHabit] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Function to fetch habits from the API
  const fetchHabits = async () => {
    try {
      const response = await fetch('/api/habits');
      if (!response.ok) {
        throw new Error('Failed to fetch habits');
      }
      const data = await response.json();
      setHabits(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  // Fetch habits when the component mounts
  useEffect(() => {
    fetchHabits();
  }, []);

  // Handle the form submission to add a new habit
  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!newHabit.trim()) return;

    try {
      // Hardcoding userId for now. In a real app, this would come from an auth session.
      const userId = 1; 
      const response = await fetch('/api/habits', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name: newHabit, userId }),
      });

      if (!response.ok) {
        throw new Error('Failed to add habit');
      }

      const newHabitData = await response.json();
      setHabits([newHabitData, ...habits]);
      setNewHabit(''); // Clear the input field
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred');
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md mt-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Habit Tracker</h2>
      
      <form onSubmit={handleSubmit} className="mb-6 flex gap-2">
        <input
          type="text"
          value={newHabit}
          onChange={(e) => setNewHabit(e.target.value)}
          placeholder="Add a new habit..."
          className="flex-grow p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
        />
        <button
          type="submit"
          className="bg-green-500 text-white px-4 py-2 rounded-md hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-green-500"
        >
          Add Habit
        </button>
      </form>

      {isLoading && <p>Loading habits...</p>}
      {error && <p className="text-red-500">{error}</p>}
      
      <ul>
        {habits.length > 0 ? (
          habits.map((habit) => (
            <li
              key={habit.id}
              className="flex items-center justify-between p-3 border-b border-gray-200"
            >
              <span className="flex-grow">{habit.name}</span>
              {/* Placeholder for daily completion */}
              <button className="ml-4 border-2 border-gray-400 rounded-full h-8 w-8 focus:outline-none">
                {/* Checkmark will go here */}
              </button>
            </li>
          ))
        ) : (
          !isLoading && <p className="text-gray-500">No habits yet. Add one above!</p>
        )}
      </ul>
    </div>
  );
};

export default HabitTracker;
