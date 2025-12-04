"use client";

import { useState, useEffect, FormEvent } from 'react';

// Define the type for a single todo item
interface Todo {
  id: number;
  task: string;
  is_completed: number; // SQLite uses 0 for false, 1 for true
  created_at: string;
}

const TodoList = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [newTask, setNewTask] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Function to fetch todos from the API
  const fetchTodos = async () => {
    try {
      const response = await fetch('/api/todos');
      if (!response.ok) {
        throw new Error('Failed to fetch tasks');
      }
      const data = await response.json();
      setTodos(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  // Fetch todos when the component mounts
  useEffect(() => {
    fetchTodos();
  }, []);

  // Handle the form submission to add a new task
  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!newTask.trim()) return;

    try {
      const response = await fetch('/api/todos', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ task: newTask }),
      });

      if (!response.ok) {
        throw new Error('Failed to add task');
      }

      const newTodo = await response.json();
      setTodos([newTodo, ...todos]);
      setNewTask(''); // Clear the input field
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred');
    }
  };

  // Handle toggling the completion status of a todo
  const handleToggleComplete = async (id: number, currentStatus: number) => {
    const newStatus = !currentStatus;
    
    // Optimistically update the UI
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, is_completed: newStatus ? 1 : 0 } : todo
    ));

    try {
      const response = await fetch(`/api/todos/${id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ is_completed: newStatus }),
      });

      if (!response.ok) {
        throw new Error('Failed to update task status');
      }
      // Optionally, you can refetch or update state with the response from the server
      // const updatedTodo = await response.json();
      // setTodos(todos.map(todo => todo.id === id ? updatedTodo : todo));

    } catch (err) {
      // If the API call fails, revert the optimistic update
      setTodos(todos.map(todo => 
        todo.id === id ? { ...todo, is_completed: currentStatus } : todo
      ));
      setError(err instanceof Error ? err.message : 'Failed to update task');
    }
  };

  if (isLoading) {
    return <div className="text-center p-4">Loading tasks...</div>;
  }

  if (error) {
    return <div className="text-center p-4 text-red-500">Error: {error}</div>;
  }

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <form onSubmit={handleSubmit} className="mb-6 flex gap-2">
        <input
          type="text"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          placeholder="Add a new task..."
          className="flex-grow p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          type="submit"
          className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          Add Task
        </button>
      </form>
      
      <ul>
        {todos.length > 0 ? (
          todos.map((todo) => (
            <li
              key={todo.id}
              className="flex items-center justify-between p-3 border-b border-gray-200"
            >
              <span 
                className={`flex-grow cursor-pointer ${todo.is_completed ? 'line-through text-gray-500' : ''}`}
                onClick={() => handleToggleComplete(todo.id, todo.is_completed)}
              >
                {todo.task}
              </span>
              <input 
                type="checkbox" 
                checked={!!todo.is_completed} 
                onChange={() => handleToggleComplete(todo.id, todo.is_completed)}
                className="ml-4 h-5 w-5 cursor-pointer"
              />
            </li>
          ))
        ) : (
          <p className="text-gray-500">No tasks yet. Add one above!</p>
        )}
      </ul>
    </div>
  );
};

export default TodoList;
