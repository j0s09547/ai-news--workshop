'use client';

import { useState, useEffect } from 'react';

export default function DebugSimplePage() {
  const [count, setCount] = useState(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    console.log('DebugSimple: useEffect running');
    setMounted(true);
    
    const fetchTest = async () => {
      try {
        const response = await fetch('/api/test');
        const data = await response.json();
        console.log('DebugSimple: API test response', data);
      } catch (error) {
        console.error('DebugSimple: API test error', error);
      }
    };
    
    fetchTest();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-8">
      <h1 className="text-3xl font-bold text-white mb-4">Debug Simple Page</h1>
      <p className="text-white mb-4">Mounted: {mounted ? 'Yes' : 'No'}</p>
      <p className="text-white mb-4">Count: {count}</p>
      <button 
        onClick={() => setCount(count + 1)}
        className="px-4 py-2 glass-effect text-white rounded-lg hover:bg-white/10"
      >
        Increment
      </button>
    </div>
  );
}
