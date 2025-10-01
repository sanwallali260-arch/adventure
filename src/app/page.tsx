// app/page.tsx

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-sky-50 p-8">
      {/* Heading */}
      <h1 className="text-5xl font-bold text-sky-900 mb-4">
        Adventure Awaits
      </h1>

      {/* Subtext */}
      <p className="text-lg text-sky-700 mb-6 text-center max-w-xl">
        Escape the ordinary. Explore new horizons, climb mountains,  
        and discover the beauty of the world around you.
      </p>

      {/* Picture */}
      <img
        src="/adventure.jpg"
        alt="Adventure"
        className="max-w-3xl w-full rounded-2xl shadow-lg"
      />
    </main>
  );
}
