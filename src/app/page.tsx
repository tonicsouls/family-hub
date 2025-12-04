import Header from "@/components/Header";
import TodoList from "@/components/TodoList";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="container mx-auto p-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">
          Family Dashboard
        </h1>
        
        {/* The TodoList component is now rendered here */}
        <TodoList />

        {/* We can add other components like the Family Feed here later */}

      </main>
    </div>
  );
}
