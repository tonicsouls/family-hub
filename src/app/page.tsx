"use client";

import { useSession } from "next-auth/react";
import { redirect } from "next/navigation";
import Header from "@/components/Header";
import TodoList from "@/components/TodoList";
import HabitTracker from "@/components/HabitTracker";
import PokemonNews from "@/components/PokemonNews";
import DailyJoke from "@/components/DailyJoke";
import HistoryDeepDive from "@/components/HistoryDeepDive"; // Import the new component
import { useEffect } from "react";

export default function Home() {
  const { data: session, status } = useSession();

  useEffect(() => {
    if (status === "unauthenticated") {
      redirect("/login");
    }
  }, [status]);

  if (status === "loading") {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p>Loading...</p>
      </div>
    );
  }

  if (status === "authenticated") {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <main className="container mx-auto p-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-6">
            Family Dashboard
          </h1>
          
          <TodoList />
          <HabitTracker />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
            <PokemonNews />
            <DailyJoke />
          </div>

          <div className="mt-8"> {/* New section for HistoryDeepDive */}
            <HistoryDeepDive />
          </div>

        </main>
      </div>
    );
  }

  return null;
}
