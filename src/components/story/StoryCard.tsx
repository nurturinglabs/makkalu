'use client';

import Link from 'next/link';
import { Clock, ChevronRight } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Story, LEVEL_LABELS } from '@/types';

interface StoryCardProps {
  story: Story;
  variant?: 'card' | 'list';
}

export function StoryCard({ story, variant = 'card' }: StoryCardProps) {
  const levelInfo = LEVEL_LABELS[story.level];

  if (variant === 'list') {
    return (
      <Link href={`/story/${story.id}`}>
        <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm hover:shadow-md hover:border-yellow-400 transition-all flex items-center gap-4">
          <div className="w-14 h-14 rounded-xl bg-yellow-50 flex items-center justify-center text-3xl flex-shrink-0">
            {story.thumbnailEmoji}
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-gray-900 mb-1">{story.title}</h3>
            <p className="text-sm text-gray-500 truncate mb-2">{story.titleEnglish}</p>
            <div className="flex items-center gap-2">
              <Badge className="bg-yellow-100 text-yellow-800 text-xs">
                {levelInfo.kannada}
              </Badge>
              <span className="text-xs text-gray-400 flex items-center gap-1">
                <Clock className="h-3 w-3" />
                {story.readTimeMinutes} ನಿಮಿಷ
              </span>
            </div>
          </div>
          <ChevronRight className="h-5 w-5 text-gray-400 flex-shrink-0" />
        </div>
      </Link>
    );
  }

  return (
    <Link href={`/story/${story.id}`}>
      <Card className="overflow-hidden hover:shadow-lg transition-all cursor-pointer h-full border border-gray-100 hover:border-yellow-400 rounded-2xl">
        <div className="h-24 flex items-center justify-center text-4xl bg-yellow-50">
          {story.thumbnailEmoji}
        </div>
        <CardContent className="p-3">
          <Badge className="text-xs font-medium bg-yellow-100 text-yellow-800 mb-2">
            {levelInfo.kannada}
          </Badge>
          <h3 className="font-semibold text-sm text-gray-900 line-clamp-2 leading-tight mb-1">{story.title}</h3>
          <p className="text-xs text-gray-500">{story.readTimeMinutes} ನಿಮಿಷ</p>
        </CardContent>
      </Card>
    </Link>
  );
}
