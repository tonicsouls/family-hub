"use client";

import { useSession } from "next-auth/react";
import { redirect } from "next/navigation";
import Header from "@/components/Header";
import TodoList from "@/components/TodoList";
import HabitTracker from "@/components/HabitTracker";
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

        </main>
      </div>
    );
  }

  return null; // Or a loading spinner, but this state is brief
}
