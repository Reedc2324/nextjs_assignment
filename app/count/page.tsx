"use client";

import { useState } from "react";

export default function Count() {
  const [count, setCount] = useState(0);

  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold">Counter</h1>

      <p className="my-4">Count: {count}</p>

      <button
        className="border rounded px-4 py-2 mr-2"
        onClick={() => setCount(count + 1)}
      >
        Increase
      </button>

      <button
        className="border rounded px-4 py-2"
        onClick={() => setCount(count - 1)}
      >
        Decrease
      </button>

      <button
        className="border rounded px-4 py-2 ml-2"
        onClick={() => setCount(0)}>
         Reset
      </button>
    </main>
  );
}