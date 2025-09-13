'use client';

import { useState, useEffect } from 'react';
import { NewsCard } from '@/components/NewsCard';
import { Article, ArticlesResponse } from '@/types';

export default function HomePage() {
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  // Fetch articles from API - using a different approach since useEffect isn't working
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

  // Trigger fetch on component mount if not already loaded
  if (loading && articles.length === 0 && !error) {
    fetchArticles();
  }

  const handleArticleClick = (article: Article) => {
    setSelectedArticle(article);
  };

  if (selectedArticle) {
    return <ArticlePage article={selectedArticle} onBack={() => setSelectedArticle(null)} />;
  }

  if (loading) {
    console.log('Rendering loading state, articles count:', articles.length);
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
        <div className="container mx-auto px-4 py-8">
          <header className="text-center mb-12">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              AI News Hub
            </h1>
            <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto">
              Stay updated with the latest developments in AI, Technology, Startups, Funding, and Machine Learning
            </p>
          </header>
          <div className="flex justify-center items-center py-20">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-400 mx-auto mb-4"></div>
              <p className="text-gray-300">Loading latest news...</p>
              <p className="text-gray-400 text-sm mt-2">Debug: Loading={loading.toString()}, Articles={articles.length}</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
        <div className="container mx-auto px-4 py-8">
          <header className="text-center mb-12">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              AI News Hub
            </h1>
            <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto">
              Stay updated with the latest developments in AI, Technology, Startups, Funding, and Machine Learning
            </p>
          </header>
          <div className="flex justify-center items-center py-20">
            <div className="text-center">
              <p className="text-red-400 mb-4">{error}</p>
              <button 
                onClick={() => window.location.reload()} 
                className="px-4 py-2 glass-effect text-white rounded-lg hover:bg-white/10"
              >
                Try Again
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  console.log('Rendering main page, loading:', loading, 'articles:', articles.length);
  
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
          <p className="text-sm text-gray-400 mt-2">
            {articles.length} articles loaded
          </p>
        </header>

      {/* News Grid */}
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

        {/* Footer */}
        <footer className="mt-16 text-center text-gray-400">
          <p>© 2024 AI News Hub. All rights reserved.</p>
        </footer>
      </div>
    </div>
  );
}

// Article Page Component
function ArticlePage({ article, onBack }: { article: Article; onBack: () => void }) {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'AI':
        return 'bg-blue-100 text-blue-800';
      case 'Technology':
        return 'bg-green-100 text-green-800';
      case 'Startups':
        return 'bg-purple-100 text-purple-800';
      case 'Funding':
        return 'bg-yellow-100 text-yellow-800';
      case 'Machine Learning':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Back Button */}
        <button
          onClick={onBack}
          className="mb-6 flex items-center text-gray-300 hover:text-white transition-colors glass-effect px-4 py-2 rounded-lg"
        >
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to News
        </button>

      {/* Article Header */}
      <div className="mb-8">
        <div className="mb-4">
          <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${getCategoryColor(article.category)}`}>
            {article.category}
          </span>
        </div>
        
        <h1 className="text-3xl md:text-4xl font-bold text-white mb-6 leading-tight">
          {article.title}
        </h1>
      </div>

      {/* Cover Image */}
      <div className="mb-8">
        <img
          src={article.coverImage}
          alt={article.title}
          className="w-full h-64 md:h-96 object-cover rounded-lg shadow-lg"
        />
      </div>

      {/* Publisher Info */}
      <div className="flex items-center space-x-4 mb-8 p-4 glass-effect rounded-lg">
        <img
          src={article.publisherLogo}
          alt={article.publisherName}
          className="w-12 h-12 rounded-full"
        />
        <div>
          <h3 className="font-semibold text-white">{article.publisherName}</h3>
          <p className="text-sm text-gray-300">By {article.authorName}</p>
          <p className="text-sm text-gray-400">{formatDate(article.datePosted)}</p>
        </div>
      </div>

      {/* Detailed Summary */}
      <div className="mb-8 glass-effect p-6 rounded-lg">
        <h2 className="text-2xl font-bold text-white mb-4">Article Summary</h2>
        <div className="text-gray-300 leading-relaxed">
          <p className="mb-4 text-lg">
            {article.detailedSummary.split('. ')[0]}. {article.detailedSummary.split('. ')[1]}. {article.detailedSummary.split('. ')[2]}.
          </p>
          <div className="space-y-2">
            <h3 className="text-lg font-semibold text-white mb-3">Key Points:</h3>
            <ul className="space-y-2">
              {article.detailedSummary.split('. ').slice(3, 8).map((point, index) => (
                <li key={index} className="flex items-start">
                  <span className="text-blue-400 mr-2 mt-1">•</span>
                  <span>{point.replace(/^[^a-zA-Z]*/, '')}.</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Why it Matters */}
      <div className="mb-8 glass-effect p-6 rounded-lg border-l-4 border-blue-400">
        <h2 className="text-2xl font-bold text-white mb-4">Why it Matters for MBA Students</h2>
        <div className="text-gray-300 leading-relaxed">
          <p className="mb-4 text-lg">
            {article.whyItMatters}
          </p>
          <div className="mt-4 p-4 bg-blue-900/20 rounded-lg border border-blue-400/30">
            <h3 className="text-lg font-semibold text-blue-300 mb-2">Business Impact:</h3>
            <ul className="space-y-1 text-sm">
              <li className="flex items-start">
                <span className="text-blue-400 mr-2 mt-1">•</span>
                <span>Market opportunity analysis for tech investments</span>
              </li>
              <li className="flex items-start">
                <span className="text-blue-400 mr-2 mt-1">•</span>
                <span>Strategic implications for digital transformation</span>
              </li>
              <li className="flex items-start">
                <span className="text-blue-400 mr-2 mt-1">•</span>
                <span>Competitive landscape and market positioning</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Read Original Button */}
      <div className="mb-8">
        <a
          href={article.sourceUrl}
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

      {/* AI Chatbot */}
      <div className="fixed bottom-6 right-6">
        <button 
          onClick={() => {
            alert('AI Chatbot feature coming soon! This will allow you to ask questions about the article content.');
          }}
          className="w-14 h-14 glass-effect text-white rounded-full shadow-lg hover:bg-white/10 transition-colors flex items-center justify-center"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
          </svg>
        </button>
      </div>
      </div>
    </div>
  );
}
