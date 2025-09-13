'use client';

import Image from 'next/image';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { NewsCardProps } from '@/types';
import { cn } from '@/lib/utils';

export function NewsCard({ article, onClick, isFirst = false }: NewsCardProps) {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'AI':
        return 'bg-blue-100 text-blue-800 hover:bg-blue-200';
      case 'Technology':
        return 'bg-green-100 text-green-800 hover:bg-green-200';
      case 'Startups':
        return 'bg-purple-100 text-purple-800 hover:bg-purple-200';
      case 'Funding':
        return 'bg-yellow-100 text-yellow-800 hover:bg-yellow-200';
      case 'Machine Learning':
        return 'bg-red-100 text-red-800 hover:bg-red-200';
      default:
        return 'bg-gray-100 text-gray-800 hover:bg-gray-200';
    }
  };

  return (
    <Card 
      className="group cursor-pointer transition-all duration-300 hover:scale-[1.02] glass-card"
      onClick={onClick}
    >
      <div className="relative overflow-hidden rounded-t-lg">
        <Image
          src={article.coverImage}
          alt={article.title}
          width={400}
          height={200}
          priority={isFirst}
          className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute top-3 left-3">
          <Badge className={cn("text-xs font-medium", getCategoryColor(article.category))}>
            {article.category}
          </Badge>
        </div>
      </div>
      
      <CardContent className="p-4">
        <h3 className="font-semibold text-lg leading-tight mb-3 line-clamp-2 group-hover:text-blue-400 transition-colors text-white">
          {article.title}
        </h3>
        
        <p className="text-sm text-gray-300 line-clamp-3 mb-4">
          {article.quickSummary}
        </p>
      </CardContent>
      
      <CardFooter className="p-4 pt-0 flex-col items-start space-y-2">
        <div className="flex items-center space-x-2 w-full">
          <Image
            src={article.publisherLogo}
            alt={article.publisherName}
            width={20}
            height={20}
            className="rounded-full"
          />
          <span className="text-sm font-medium text-white">
            {article.publisherName}
          </span>
        </div>
        
        <div className="flex items-center justify-between w-full text-xs text-gray-400">
          <span>By {article.authorName}</span>
          <span>{formatDate(article.datePosted)}</span>
        </div>
      </CardFooter>
    </Card>
  );
}
