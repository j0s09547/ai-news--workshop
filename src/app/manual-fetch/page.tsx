'use client';

import { useState } from 'react';
import { NewsCard } from '@/components/NewsCard';
import { Article, ArticlesResponse } from '@/types';

export default function ManualFetchPage() {
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchArticles = async () => {
    try {
      console.log('Starting fetch...');
      setLoading(true);
      setError(null);
      
      const response = await fetch('/api/articles');
      console.log('Response status:', response.status);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data: ArticlesResponse = await response.json();
      console.log('Data received:', data);
      
      if (data.success && data.articles) {
        console.log('Setting articles:', data.articles.length);
        setArticles(data.articles);
      } else {
        console.log('API returned error:', data.error);
        setError(data.error || 'Failed to fetch articles');
      }
    } catch (err) {
      console.error('Fetch error:', err);
      setError('Error loading articles');
    } finally {
      console.log('Setting loading to false');
      setLoading(false);
    }
  };

  const handleArticleClick = (article: Article) => {
    setSelectedArticle(article);
  };

  if (selectedArticle) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
        <div className="container mx-auto px-4 py-8 max-w-4xl">
          <button
            onClick={() => setSelectedArticle(null)}
            className="mb-6 flex items-center text-gray-300 hover:text-white transition-colors glass-effect px-4 py-2 rounded-lg"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to News
          </button>
          
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-6 leading-tight">
            {selectedArticle.title}
          </h1>
          
          <div className="mb-8">
            <img
              src={selectedArticle.coverImage}
              alt={selectedArticle.title}
              className="w-full h-64 md:h-96 object-cover rounded-lg shadow-lg"
            />
          </div>
          
          <div className="glass-effect p-6 rounded-lg mb-8">
            <h2 className="text-2xl font-bold text-white mb-4">Article Summary</h2>
            <p className="text-gray-300 leading-relaxed">{selectedArticle.detailedSummary}</p>
          </div>
          
          <div className="glass-effect p-6 rounded-lg mb-8">
            <h2 className="text-2xl font-bold text-white mb-4">Why it Matters for MBA Students</h2>
            <p className="text-gray-300 leading-relaxed">{selectedArticle.whyItMatters}</p>
          </div>
          
          <a
            href={selectedArticle.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-6 py-3 glass-effect text-white rounded-lg hover:bg-white/10 transition-colors"
          >
            Read Original Article
            <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <header className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            AI News Hub
          </h1>
          <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto">
            Stay updated with the latest developments in AI, Technology, Startups, Funding, and Machine Learning
          </p>
        </header>

        {/* Fetch Button */}
        <div className="text-center mb-8">
          <button
            onClick={fetchArticles}
            disabled={loading}
            className="px-6 py-3 glass-effect text-white rounded-lg hover:bg-white/10 transition-colors disabled:opacity-50"
          >
            {loading ? 'Loading...' : 'Load Articles'}
          </button>
          {error && (
            <p className="text-red-400 mt-4">{error}</p>
          )}
        </div>

        {/* News Grid */}
        {articles.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {articles.map((article, index) => (
              <NewsCard
                key={article._id}
                article={article}
                onClick={() => handleArticleClick(article)}
                isFirst={index === 0}
              />
            ))}
          </div>
        )}

        {/* Footer */}
        <footer className="mt-16 text-center text-gray-400">
          <p>© 2024 AI News Hub. All rights reserved.</p>
        </footer>
      </div>
    </div>
  );
}
