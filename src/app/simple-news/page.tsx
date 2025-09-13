'use client';

import { useState } from 'react';

export default function SimpleNewsPage() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(false);

  const loadArticles = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/articles');
      const data = await response.json();
      if (data.success) {
        setArticles(data.articles);
      }
    } catch (error) {
      console.error('Error:', error);
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white p-8">
      <h1 className="text-4xl font-bold mb-8 text-center">AI News Hub</h1>
      
      <div className="text-center mb-8">
        <button
          onClick={loadArticles}
          disabled={loading}
          className="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:opacity-50"
        >
          {loading ? 'Loading...' : 'Load Articles'}
        </button>
      </div>

      {articles.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.map((article: any) => (
            <div key={article._id} className="bg-white/10 backdrop-blur-lg rounded-lg p-6 border border-white/20">
              <h3 className="text-xl font-bold mb-3">{article.title}</h3>
              <p className="text-gray-300 mb-4">{article.quickSummary}</p>
              <div className="flex items-center justify-between text-sm text-gray-400">
                <span>{article.publisherName}</span>
                <span>{new Date(article.datePosted).toLocaleDateString()}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
