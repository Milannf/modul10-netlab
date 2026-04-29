"use client";

import { useState, useEffect } from 'react';

export default function Counter() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (count !== 0 && count % 10 === 0) {
      alert(`${count} is divisible by 10`);
    }
  }, [count]);

  return (
    <section className="flex flex-col items-center bg-white p-10 rounded-lg border border-gray-500 max-w-md mx-auto">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">Counter Demo</h2>
      <div className="text-4xl font-semibold mb-8 text-emerald-600">{count}</div>
      <div className="flex gap-4">
        <button 
          onClick={() => setCount(count - 1)} 
          className="px-6 py-2 bg-blue-200 hover:bg-blue-300 text-blue-800 font-bold rounded-full transition-colors"
        >
          -
        </button>
        <button 
          onClick={() => setCount(0)} 
          className="px-6 py-2 bg-blue-200 hover:bg-blue-300 text-blue-800 font-bold rounded-full transition-colors"
        >
          Reset
        </button>
        <button 
          onClick={() => setCount(count + 1)} 
          className="px-6 py-2 bg-blue-200 hover:bg-blue-300 text-blue-800 font-bold rounded-full transition-colors"
        >
          +
        </button>
      </div>
    </section>
  );
}