import Header from "@/components/Header";
import TodoList from "@/components/TodoList";
import HabitTracker from "@/components/HabitTracker";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="container mx-auto p-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">
          Family Dashboard
        </h1>
        
        {/* The TodoList component */}
        <TodoList />

        {/* The HabitTracker component, added below the TodoList */}
        <HabitTracker />

      </main>
    </div>
  );
}
