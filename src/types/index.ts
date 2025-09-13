export interface Article {
  _id: string;
  title: string;
  coverImage: string;
  publisherName: string;
  publisherLogo: string;
  authorName: string;
  datePosted: string;
  quickSummary: string;
  detailedSummary: string;
  whyItMatters: string;
  sourceUrl: string;
  category: 'AI' | 'Technology' | 'Startups' | 'Funding' | 'Machine Learning';
  createdAt: string;
  updatedAt: string;
}

export interface NewsCardProps {
  article: Article;
  onClick: () => void;
  isFirst?: boolean;
}

export interface ArticlePageProps {
  article: Article;
}

export interface ArticlesResponse {
  success: boolean;
  count: number;
  articles: Article[];
}

export interface ArticleResponse {
  success: boolean;
  article: Article;
}
