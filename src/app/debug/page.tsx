'use client';

import { useState, useEffect } from 'react';

export default function DebugPage() {
  const [status, setStatus] = useState('Initial');
  const [articles, setArticles] = useState<any[]>([]);

  useEffect(() => {
    console.log('Debug: useEffect running');
    setStatus('useEffect executed');
    
    const fetchData = async () => {
      try {
        console.log('Debug: Starting fetch');
        setStatus('Fetching...');
        
        const response = await fetch('/api/articles');
        console.log('Debug: Response received', response.status);
        
        const data = await response.json();
        console.log('Debug: Data parsed', data);
        
        if (data.success) {
          setStatus(`Success: ${data.count} articles`);
          setArticles(data.articles);
        } else {
          setStatus(`Error: ${data.error}`);
        }
      } catch (error) {
        console.error('Debug: Fetch error', error);
        setStatus(`Error: ${error instanceof Error ? error.message : 'Unknown error'}`);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">Debug Page</h1>
      <p className="text-lg mb-4">Status: {status}</p>
      <p className="text-lg mb-4">Articles Count: {articles.length}</p>
      
      {articles.length > 0 && (
        <div>
          <h2 className="text-xl font-semibold mb-4">First Article:</h2>
          <div className="border p-4 rounded-lg">
            <h3 className="font-semibold">{articles[0].title}</h3>
            <p className="text-sm text-gray-600">{articles[0].publisherName}</p>
          </div>
        </div>
      )}
    </div>
  );
}
