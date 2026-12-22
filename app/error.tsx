"use client";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <main className="allactant">
      <h1>Something went wrong</h1>
      <p>We could not load this page.</p>
      <button className="button primary" onClick={reset}>
        Try again
      </button>
    </main>
  );
}
