import NewsAPI from 'newsapi';

const NEWS_API_KEY = process.env.NEWS_API_KEY;

if (!NEWS_API_KEY) {
  throw new Error('Please define the NEWS_API_KEY environment variable inside .env.local');
}

// Initialize NewsAPI client
const newsapi = new NewsAPI(NEWS_API_KEY);

export interface NewsArticle {
  source: {
    id: string | null;
    name: string;
  };
  author: string | null;
  title: string;
  description: string | null;
  url: string;
  urlToImage: string | null;
  publishedAt: string;
  content: string | null;
}

export interface NewsResponse {
  status: string;
  totalResults: number;
  articles: NewsArticle[];
}

export class NewsAPIClient {
  private client: NewsAPI;

  constructor() {
    this.client = newsapi;
  }

  /**
   * Get top headlines from specific categories
   */
  async getTopHeadlines(category: string, pageSize: number = 20): Promise<NewsResponse> {
    try {
      const response = await this.client.v2.topHeadlines({
        category: category.toLowerCase(),
        language: 'en',
        pageSize: pageSize,
        sortBy: 'publishedAt'
      });
      return response;
    } catch (error) {
      console.error('Error fetching top headlines:', error);
      throw new Error('Failed to fetch news articles');
    }
  }

  /**
   * Search for articles with specific keywords
   */
  async searchArticles(query: string, pageSize: number = 20): Promise<NewsResponse> {
    try {
      const response = await this.client.v2.everything({
        q: query,
        language: 'en',
        pageSize: pageSize,
        sortBy: 'publishedAt'
      });
      return response;
    } catch (error) {
      console.error('Error searching articles:', error);
      throw new Error('Failed to search news articles');
    }
  }

  /**
   * Get articles from specific sources
   */
  async getArticlesFromSources(sources: string[], pageSize: number = 20): Promise<NewsResponse> {
    try {
      const response = await this.client.v2.topHeadlines({
        sources: sources.join(','),
        language: 'en',
        pageSize: pageSize,
        sortBy: 'publishedAt'
      });
      return response;
    } catch (error) {
      console.error('Error fetching articles from sources:', error);
      throw new Error('Failed to fetch articles from sources');
    }
  }

  /**
   * Test the connection to News API
   */
  async testConnection(): Promise<boolean> {
    try {
      const response = await this.client.v2.topHeadlines({
        category: 'technology',
        language: 'en',
        pageSize: 1
      });
      return response.status === 'ok';
    } catch (error) {
      console.error('News API connection test failed:', error);
      return false;
    }
  }
}

// Export a singleton instance
export const newsAPIClient = new NewsAPIClient();
