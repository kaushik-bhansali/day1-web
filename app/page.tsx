export default function Home() {
  return (
    <main className="min-h-screen p-8">
      <h1 className="text-4xl font-bold">I am Kaushik building my first web app</h1>

      <button className="mt-6 rounded-lg bg-black px-4 py-2 text-white">
        Click me
      </button>

      <h2 className="mt-8 text-xl font-semibold">What I’m building</h2>
      <ul className="mt-3 list-disc pl-6 space-y-1">
        <li>Billing app</li>
        <li>Singing app</li>
        <li>Freelancing</li>
      </ul>
    </main>
  );
}