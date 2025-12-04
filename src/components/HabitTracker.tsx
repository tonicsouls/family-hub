"use client";

import { useState, useEffect, FormEvent } from 'react';
import { useSession } from 'next-auth/react';

// Define types for our data
interface Habit {
  id: number;
  name: string;
  user_id: number;
  created_at: string;
}

interface HabitEntry {
  id: number;
  habit_id: number;
  entry_date: string;
}

const HabitTracker = () => {
  const { data: session } = useSession();
  const [habits, setHabits] = useState<Habit[]>([]);
  const [entries, setEntries] = useState<HabitEntry[]>([]);
  const [newHabit, setNewHabit] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch both habits and today's entries when the component mounts
  useEffect(() => {
    if (!session) return; // Don't fetch if no session
    const fetchData = async () => {
      try {
        const [habitsResponse, entriesResponse] = await Promise.all([
          fetch('/api/habits'),
          fetch('/api/habits/entries'),
        ]);
        if (!habitsResponse.ok || !entriesResponse.ok) {
          throw new Error('Failed to fetch habit data');
        }
        const habitsData = await habitsResponse.json();
        const entriesData = await entriesResponse.json();
        setHabits(habitsData);
        setEntries(entriesData);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An unknown error occurred');
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, [session]);

  // Handle the form submission to add a new habit
  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!newHabit.trim() || !session?.user?.id) return;
    try {
      const userId = session.user.id;
      const response = await fetch('/api/habits', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: newHabit, userId }),
      });
      if (!response.ok) throw new Error('Failed to add habit');
      const newHabitData = await response.json();
      setHabits([newHabitData, ...habits]);
      setNewHabit('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred');
    }
  };

  // Handle toggling a habit's completion for the day
  const handleToggleHabit = async (habitId: number) => {
    try {
      const response = await fetch('/api/habits/entries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ habitId }),
      });
      if (!response.ok) throw new Error('Failed to update habit status');
      
      const entriesResponse = await fetch('/api/habits/entries');
      const entriesData = await entriesResponse.json();
      setEntries(entriesData);

    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update habit');
    }
  };

  const completedHabitIds = new Set(entries.map(entry => entry.habit_id));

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
        <button type="submit" className="bg-green-500 text-white px-4 py-2 rounded-md hover:bg-green-600">
          Add Habit
        </button>
      </form>

      {isLoading && <p>Loading habits...</p>}
      {error && <p className="text-red-500">{error}</p>}
      
      <ul>
        {habits.length > 0 ? (
          habits.map((habit) => {
            const isCompleted = completedHabitIds.has(habit.id);
            return (
              <li key={habit.id} className="flex items-center justify-between p-3 border-b border-gray-200">
                <span className={`flex-grow ${isCompleted ? 'text-gray-400' : ''}`}>{habit.name}</span>
                <button 
                  onClick={() => handleToggleHabit(habit.id)}
                  className={`ml-4 border-2 rounded-full h-8 w-8 focus:outline-none transition-colors ${
                    isCompleted 
                      ? 'bg-green-500 border-green-500' 
                      : 'border-gray-400 hover:border-green-500'
                  }`}
                >
                  {isCompleted && <span className="text-white font-bold">✓</span>}
                </button>
              </li>
            );
          })
        ) : (
          !isLoading && <p className="text-gray-500">No habits yet. Add one above!</p>
        )}
      </ul>
    </div>
  );
};

export default HabitTracker;
