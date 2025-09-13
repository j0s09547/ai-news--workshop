'use client';

import { useState, useEffect } from 'react';

export default function TestPage() {
  const [apiStatus, setApiStatus] = useState<string>('Testing...');
  const [articles, setArticles] = useState<any[]>([]);

  useEffect(() => {
    const testAPI = async () => {
      try {
        console.log('Testing API connection...');
        const response = await fetch('/api/articles');
        const data = await response.json();
        
        console.log('API Response:', data);
        
        if (data.success) {
          setApiStatus(`✅ API Working - ${data.count} articles found`);
          setArticles(data.articles);
        } else {
          setApiStatus(`❌ API Error: ${data.error}`);
        }
      } catch (error) {
        console.error('API Test Error:', error);
        setApiStatus(`❌ Connection Error: ${error instanceof Error ? error.message : 'Unknown error'}`);
      }
    };

    testAPI();
  }, []);

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">API Test Page</h1>
      
      <div className="mb-6">
        <h2 className="text-xl font-semibold mb-2">API Status:</h2>
        <p className="text-lg">{apiStatus}</p>
      </div>

      {articles.length > 0 && (
        <div>
          <h2 className="text-xl font-semibold mb-4">Articles ({articles.length}):</h2>
          <div className="space-y-4">
            {articles.slice(0, 3).map((article, index) => (
              <div key={article._id} className="border p-4 rounded-lg">
                <h3 className="font-semibold">{article.title}</h3>
                <p className="text-sm text-gray-600">Publisher: {article.publisherName}</p>
                <p className="text-sm text-gray-600">Category: {article.category}</p>
                <p className="text-sm text-gray-600">Author: {article.authorName}</p>
                <p className="text-sm text-gray-500 mt-2">{article.quickSummary}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
