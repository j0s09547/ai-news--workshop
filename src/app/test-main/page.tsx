'use client';

import { useState, useEffect } from 'react';

export default function TestMainPage() {
  const [status, setStatus] = useState('Initial');
  const [articles, setArticles] = useState<any[]>([]);

  useEffect(() => {
    console.log('TestMain: useEffect running');
    setStatus('useEffect executed');
    
    const fetchArticles = async () => {
      try {
        console.log('TestMain: Starting fetch');
        setStatus('Fetching...');
        
        const response = await fetch('/api/articles');
        console.log('TestMain: Response received', response.status);
        
        const data = await response.json();
        console.log('TestMain: Data received', data);
        
        if (data.success) {
          setStatus(`Success: ${data.count} articles`);
          setArticles(data.articles);
        } else {
          setStatus(`Error: ${data.error}`);
        }
      } catch (error) {
        console.error('TestMain: Fetch error', error);
        setStatus(`Error: ${error instanceof Error ? error.message : 'Unknown error'}`);
      }
    };

    fetchArticles();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-white mb-6">Test Main Page</h1>
        <p className="text-lg text-gray-300 mb-4">Status: {status}</p>
        <p className="text-lg text-gray-300 mb-4">Articles Count: {articles.length}</p>
        
        {articles.length > 0 && (
          <div>
            <h2 className="text-xl font-semibold text-white mb-4">First Article:</h2>
            <div className="glass-effect p-4 rounded-lg">
              <h3 className="font-semibold text-white">{articles[0].title}</h3>
              <p className="text-sm text-gray-300">{articles[0].publisherName}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
