'use client';

import { useState, useEffect } from 'react';

export default function FetchTestPage() {
  const [status, setStatus] = useState('Initial');
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    console.log('FetchTest: useEffect running');
    setStatus('useEffect executed');
    
    // Test simple fetch first
    fetch('/api/test')
      .then(response => response.json())
      .then(data => {
        console.log('FetchTest: API test response', data);
        setStatus('API test successful');
        setData(data);
      })
      .catch(error => {
        console.error('FetchTest: API test error', error);
        setStatus('API test failed');
      });
  }, []);

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">Fetch Test Page</h1>
      <p className="text-lg mb-4">Status: {status}</p>
      {data && (
        <div>
          <p className="text-lg mb-2">API Response:</p>
          <pre className="bg-gray-100 p-4 rounded">{JSON.stringify(data, null, 2)}</pre>
        </div>
      )}
    </div>
  );
}
