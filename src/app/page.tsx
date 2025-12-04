import Header from "@/components/Header";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="container mx-auto p-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">
          Family Feed
        </h1>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <p className="text-gray-600">
            Posts from the family will appear here soon...
          </p>
        </div>
      </main>
    </div>
  );
}
