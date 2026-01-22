'use client';

import { useState, useMemo, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { Search, ChevronRight, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { stories } from '@/data/stories';
import { Genre, Level, GENRE_LABELS, LEVEL_LABELS } from '@/types';
import Link from 'next/link';

const genres: Genre[] = [
  'karnataka-history',
  'historical-personalities',
  'moral-stories',
  'world-stories',
];

const levels: Level[] = [1, 2, 3];

function LibraryContent() {
  const searchParams = useSearchParams();
  const initialGenre = searchParams.get('genre') as Genre | null;
  const initialLevel = searchParams.get('level');

  const [selectedGenre, setSelectedGenre] = useState<Genre | 'all'>(
    initialGenre || 'all'
  );
  const [selectedLevel, setSelectedLevel] = useState<Level | 'all'>(
    initialLevel ? (parseInt(initialLevel) as Level) : 'all'
  );
  const [searchQuery, setSearchQuery] = useState('');

  const filteredStories = useMemo(() => {
    return stories.filter((story) => {
      if (selectedGenre !== 'all' && story.genre !== selectedGenre) return false;
      if (selectedLevel !== 'all' && story.level !== selectedLevel) return false;
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        return (
          story.title.toLowerCase().includes(query) ||
          story.titleEnglish.toLowerCase().includes(query)
        );
      }
      return true;
    });
  }, [selectedGenre, selectedLevel, searchQuery]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-yellow-50 to-white">
      {/* Top Header with Navigation */}
      <div className="bg-gradient-to-r from-red-600 to-red-700 text-white py-4">
        <div className="container px-5 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-2xl">📚</span>
            <span className="text-white font-bold text-lg">ಮಕ್ಕಳು</span>
          </Link>
          <div className="flex items-center gap-4">
            <Link href="/library" className="text-yellow-400 text-sm font-medium">
              ಗ್ರಂಥಾಲಯ
            </Link>
            <Link href="/about" className="text-white/90 hover:text-white text-sm font-medium transition-colors">
              ನಮ್ಮ ಬಗ್ಗೆ
            </Link>
          </div>
        </div>
      </div>

      <div className="container px-5 py-6">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-1">ಗ್ರಂಥಾಲಯ</h1>
          <p className="text-gray-500">ಎಲ್ಲಾ ಕಥೆಗಳನ್ನು ಅನ್ವೇಷಿಸಿ</p>
        </div>

        {/* Search */}
        <div className="relative mb-5">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
          <input
            type="text"
            placeholder="ಕಥೆಯನ್ನು ಹುಡುಕಿ..."
            className="w-full pl-12 pr-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent text-base"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        {/* Level Filter Pills */}
        <div className="mb-5">
          <p className="text-sm text-gray-500 mb-3">ಮಟ್ಟ</p>
          <div className="flex gap-2 overflow-x-auto pb-1">
            <button
              onClick={() => setSelectedLevel('all')}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                selectedLevel === 'all'
                  ? 'bg-red-600 text-white'
                  : 'bg-white text-gray-700 border border-gray-200 hover:border-red-300'
              }`}
            >
              ಎಲ್ಲಾ
            </button>
            {levels.map((level) => (
              <button
                key={level}
                onClick={() => setSelectedLevel(level)}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                  selectedLevel === level
                    ? 'bg-yellow-400 text-red-900'
                    : 'bg-white text-gray-700 border border-gray-200 hover:border-yellow-400'
                }`}
              >
                {LEVEL_LABELS[level].kannada}
              </button>
            ))}
          </div>
        </div>

        {/* Genre Filter Pills */}
        <div className="mb-6">
          <p className="text-sm text-gray-500 mb-3">ವಿಧ</p>
          <div className="flex gap-2 overflow-x-auto pb-1">
            <button
              onClick={() => setSelectedGenre('all')}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                selectedGenre === 'all'
                  ? 'bg-red-600 text-white'
                  : 'bg-white text-gray-700 border border-gray-200 hover:border-red-300'
              }`}
            >
              ಎಲ್ಲಾ
            </button>
            {genres.map((genre) => (
              <button
                key={genre}
                onClick={() => setSelectedGenre(genre)}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                  selectedGenre === genre
                    ? 'bg-yellow-400 text-red-900'
                    : 'bg-white text-gray-700 border border-gray-200 hover:border-yellow-400'
                }`}
              >
                {GENRE_LABELS[genre].kannada}
              </button>
            ))}
          </div>
        </div>

        {/* Results Count */}
        <p className="text-sm text-gray-500 mb-4">
          {filteredStories.length} ಕಥೆಗಳು
        </p>

        {/* Stories List */}
        {filteredStories.length > 0 ? (
          <div className="space-y-3">
            {filteredStories.map((story) => (
              <Link key={story.id} href={`/story/${story.id}`}>
                <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm hover:shadow-md hover:border-yellow-400 transition-all flex items-center gap-4">
                  <div className="w-14 h-14 rounded-xl bg-yellow-50 flex items-center justify-center text-3xl flex-shrink-0">
                    {story.thumbnailEmoji}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-gray-900 mb-1">{story.title}</h3>
                    <p className="text-sm text-gray-500 truncate mb-2">{story.titleEnglish}</p>
                    <div className="flex items-center gap-2">
                      <Badge className="bg-yellow-100 text-yellow-800 text-xs">
                        {LEVEL_LABELS[story.level].kannada}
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
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="text-5xl mb-4">📚</div>
            <p className="text-gray-500 mb-2">ಯಾವುದೇ ಕಥೆಗಳು ಕಂಡುಬಂದಿಲ್ಲ</p>
            <p className="text-sm text-gray-400 mb-4">No stories found</p>
            <Button
              className="bg-red-600 hover:bg-red-700 text-white rounded-full"
              onClick={() => {
                setSelectedGenre('all');
                setSelectedLevel('all');
                setSearchQuery('');
              }}
            >
              ಫಿಲ್ಟರ್ ತೆಗೆದುಹಾಕಿ
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}

function LoadingFallback() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-yellow-50 to-white">
      <div className="container px-5 py-6">
        <div className="h-8 w-32 bg-gray-200 rounded-lg animate-pulse mb-2" />
        <div className="h-4 w-48 bg-gray-200 rounded animate-pulse mb-6" />
        <div className="h-12 bg-gray-200 rounded-xl animate-pulse mb-5" />
        <div className="space-y-3">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-24 bg-gray-200 rounded-xl animate-pulse" />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function LibraryPage() {
  return (
    <Suspense fallback={<LoadingFallback />}>
      <LibraryContent />
    </Suspense>
  );
}
