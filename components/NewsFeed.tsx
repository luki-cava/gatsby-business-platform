'use client';

import { NewsArticle } from '@/types';
import { ExternalLink } from 'lucide-react';

interface Props {
  news: NewsArticle[];
}

export default function NewsFeed({ news }: Props) {
  if (news.length === 0) {
    return (
      <div className="text-center py-6 text-zinc-600 text-xs">
        No related news available.
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {news.map(article => (
        <div 
          key={article.id}
          className="bg-zinc-800/20 rounded p-3 border border-zinc-800/50"
        >
          <div className="flex items-start justify-between mb-2">
            <p className="text-sm text-zinc-300 pr-4">
              {article.title}
            </p>
            <a 
              href={article.url}
              target="_blank"
              rel="noopener noreferrer"
              className="p-1 hover:bg-zinc-700 rounded transition-colors shrink-0"
            >
              <ExternalLink className="w-3 h-3 text-zinc-600" />
            </a>
          </div>
          
          <p className="text-xs text-zinc-600 mb-2">
            {article.summary}
          </p>
          
          <div className="flex items-center justify-between text-[10px] text-zinc-600">
            <span>{article.source}</span>
            <span>{new Date(article.publishedAt).toLocaleDateString()}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
