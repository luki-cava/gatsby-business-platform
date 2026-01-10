'use client';

import { NewsArticle } from '@/types';
import { ExternalLink } from 'lucide-react';

interface Props {
  news: NewsArticle[];
}

export default function NewsFeed({ news }: Props) {
  return (
    <div className="space-y-2">
      {news.map(article => (
        <a
          key={article.id}
          href={article.url}
          className="block bg-zinc-800/30 rounded-lg p-3 hover:bg-zinc-800/50 transition-colors group"
        >
          <div className="flex items-start justify-between mb-1">
            <div className="flex items-center gap-2 text-xs text-zinc-500">
              <span className="text-zinc-400">{article.source}</span>
              <span>·</span>
              <span>{new Date(article.publishedAt).toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric'
              })}</span>
            </div>
            <ExternalLink className="w-3 h-3 text-zinc-600 opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
          
          <h4 className="text-sm text-zinc-200 mb-1">
            {article.title}
          </h4>
          
          <p className="text-xs text-zinc-500 line-clamp-2">
            {article.summary}
          </p>
        </a>
      ))}

      {news.length === 0 && (
        <div className="text-center py-6 text-zinc-600 text-sm">
          No recent news
        </div>
      )}
    </div>
  );
}
