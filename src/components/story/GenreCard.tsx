'use client';

import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { Genre, GENRE_LABELS } from '@/types';

interface GenreCardProps {
  genre: Genre;
  storyCount: number;
  emoji: string;
}

export function GenreCard({ genre, storyCount, emoji }: GenreCardProps) {
  const genreInfo = GENRE_LABELS[genre];

  return (
    <Link href={`/library?genre=${genre}`}>
      <Card
        className="overflow-hidden hover:shadow-lg transition-all cursor-pointer hover:scale-105"
        style={{ borderColor: genreInfo.color, borderWidth: '2px' }}
      >
        <CardContent className="p-4">
          <div
            className="w-12 h-12 rounded-full flex items-center justify-center text-2xl mb-3"
            style={{ backgroundColor: `${genreInfo.color}20` }}
          >
            {emoji}
          </div>
          <h3 className="font-semibold text-base mb-1">{genreInfo.kannada}</h3>
          <p className="text-xs text-gray-500">{storyCount} ಕಥೆಗಳು</p>
        </CardContent>
      </Card>
    </Link>
  );
}
