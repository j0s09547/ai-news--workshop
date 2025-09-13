'use client';

import { useState, useEffect } from 'react';

export default function SimplePage() {
  const [status, setStatus] = useState('Loading...');
  const [articles, setArticles] = useState<any[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setStatus('Fetching data...');
        const response = await fetch('/api/articles');
        const data = await response.json();
        
        if (data.success) {
          setStatus(`Success! Found ${data.count} articles`);
          setArticles(data.articles);
        } else {
          setStatus(`Error: ${data.error}`);
        }
      } catch (error) {
        setStatus(`Error: ${error instanceof Error ? error.message : 'Unknown error'}`);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">Simple Test Page</h1>
      <p className="text-lg mb-4">Status: {status}</p>
      
      {articles.length > 0 && (
        <div>
          <h2 className="text-xl font-semibold mb-4">Articles:</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {articles.slice(0, 4).map((article) => (
              <div key={article._id} className="border p-4 rounded-lg">
                <h3 className="font-semibold mb-2">{article.title}</h3>
                <p className="text-sm text-gray-600 mb-2">{article.publisherName}</p>
                <p className="text-sm text-gray-500">{article.quickSummary}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
