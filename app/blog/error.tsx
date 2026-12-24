"use client";

export default function BlogError({ reset }: { reset: () => void }) {
  return (
    <main
      id="main"
      className="flex min-h-screen flex-col items-center justify-center gap-4 bg-forest-900 px-6 text-center text-white"
    >
      <h1 className="text-h3">Articles could not be loaded</h1>
      <p className="text-white/70">Please try again in a moment.</p>
      <button
        onClick={reset}
        className="rounded-full bg-leaf-500 px-6 py-2.5 font-semibold text-forest-900"
      >
        Try again
      </button>
    </main>
  );
}
