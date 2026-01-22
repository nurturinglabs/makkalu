import Link from 'next/link';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { stories } from '@/data/stories';
import { Genre, GENRE_LABELS } from '@/types';
import { KannadaLettersBlast } from '@/components/KannadaLettersBlast';

const genreConfig: { genre: Genre; emoji: string; description: string; bgColor: string }[] = [
  { genre: 'karnataka-history', emoji: '🏛️', description: 'ಹಂಪಿ, ಮೈಸೂರು ಮತ್ತು ನಮ್ಮ ನಾಡಿನ ಕಥೆಗಳು', bgColor: 'bg-orange-50' },
  { genre: 'historical-personalities', emoji: '👑', description: 'ಗಾಂಧಿ, ಬಸವಣ್ಣ, ಕುವೆಂಪು ಮುಂತಾದವರ ಜೀವನ', bgColor: 'bg-blue-50' },
  { genre: 'moral-stories', emoji: '🦁', description: 'ಮಕ್ಕಳಿಗೆ ನೀತಿ ಕಲಿಸುವ ಕಥೆಗಳು', bgColor: 'bg-green-50' },
  { genre: 'world-stories', emoji: '🌍', description: 'ಸಿಂಡ್ರೆಲ್ಲಾ, ಪಿನೋಕಿಯೋ ಮತ್ತು ವಿಶ್ವದ ಕಥೆಗಳು', bgColor: 'bg-purple-50' },
  { genre: 'food-we-eat', emoji: '🍌', description: 'ಬಾಳೆ, ಮಾವು, ಆಲೂಗಡ್ಡೆ - ಆಹಾರದ ಇತಿಹಾಸ', bgColor: 'bg-amber-50' },
];

export default function HomePage() {
  const level1Stories = stories.filter(s => s.level === 1).slice(0, 3);
  const level2Stories = stories.filter(s => s.level === 2).slice(0, 3);

  return (
    <div className="min-h-screen bg-gradient-to-b from-yellow-50 to-white">
      {/* Hero Section - Redesigned */}
      <section className="bg-gradient-to-br from-red-600 via-red-700 to-red-800 text-white relative overflow-hidden">
        {/* Decorative Background Pattern */}
        <div className="absolute inset-0 overflow-hidden">
          {/* Kannada Letters Blast Animation */}
          <KannadaLettersBlast />

          <div className="absolute -top-20 -right-20 w-64 h-64 bg-yellow-400/15 rounded-full blur-3xl" />
          <div className="absolute top-1/2 -left-32 w-80 h-80 bg-yellow-400/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-20 right-1/4 w-48 h-48 bg-red-500/20 rounded-full blur-2xl" />
          {/* Floating emojis background */}
          <div className="absolute top-8 right-8 text-4xl opacity-20 animate-float-slow">📚</div>
          <div className="absolute bottom-16 left-8 text-3xl opacity-15 animate-float" style={{ animationDelay: '1s' }}>✨</div>
          <div className="absolute top-1/3 right-1/4 text-2xl opacity-10 animate-pulse-glow">🎓</div>
        </div>

        <div className="relative container px-5 pt-4 pb-8">
          {/* Top Navigation within Hero */}
          <div className="flex items-center justify-between mb-6">
            <Link href="/" className="flex items-center gap-2">
              <span className="text-2xl">📚</span>
              <span className="text-white font-bold text-lg">ಮಕ್ಕಳು</span>
            </Link>
            <div className="flex items-center gap-4">
              <Link href="/library" className="text-white/90 hover:text-white text-sm font-medium transition-colors">
                ಗ್ರಂಥಾಲಯ
              </Link>
              <Link href="/about" className="text-white/90 hover:text-white text-sm font-medium transition-colors">
                ನಮ್ಮ ಬಗ್ಗೆ
              </Link>
            </div>
          </div>

          {/* Badge */}
          <div className="flex justify-center mb-6 animate-fade-in-up opacity-0" style={{ animationDelay: '0ms', animationFillMode: 'forwards' }}>
            <div className="inline-flex items-center gap-2 bg-yellow-400/20 backdrop-blur-sm rounded-full px-4 py-2 border border-yellow-400/30">
              <Sparkles className="h-4 w-4 text-yellow-400 animate-pulse-glow" />
              <span className="text-yellow-200 text-sm font-medium">ಮಕ್ಕಳಿಗಾಗಿ ಕನ್ನಡ ಓದುವಿಕೆ</span>
              <Sparkles className="h-4 w-4 text-yellow-400 animate-pulse-glow" />
            </div>
          </div>

          {/* Main Title - Centered */}
          <div className="text-center mb-6">
            <h1 className="text-5xl font-bold mb-4 leading-tight animate-fade-in-up opacity-0" style={{ animationDelay: '100ms', animationFillMode: 'forwards' }}>
              ಮಕ್ಕಳು
            </h1>
            <p className="text-red-100 text-lg mb-2 animate-fade-in-up opacity-0" style={{ animationDelay: '200ms', animationFillMode: 'forwards' }}>
              ಓದುವುದು ಕಲ್ಪನೆಯ ಬಾಗಿಲನ್ನು ತೆರೆಯುತ್ತದೆ
            </p>
            <p className="text-red-200/80 text-sm animate-fade-in-up opacity-0" style={{ animationDelay: '250ms', animationFillMode: 'forwards' }}>
              Reading opens the door to imagination
            </p>
          </div>

          {/* Rotating Genre Text - Centered */}
          <div className="flex justify-center mb-8 animate-fade-in-up opacity-0" style={{ animationDelay: '300ms', animationFillMode: 'forwards' }}>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl px-6 py-4 border border-white/20">
              <div className="relative h-10 flex items-center justify-center overflow-hidden min-w-[280px]">
                <span className="absolute text-yellow-400 text-xl font-bold whitespace-nowrap animate-text-rotate-1 flex items-center gap-3">
                  <span className="text-2xl">🏛️</span> ಕರ್ನಾಟಕದ ಇತಿಹಾಸ
                </span>
                <span className="absolute text-yellow-400 text-xl font-bold whitespace-nowrap animate-text-rotate-2 flex items-center gap-3">
                  <span className="text-2xl">👑</span> ಐತಿಹಾಸಿಕ ವ್ಯಕ್ತಿಗಳು
                </span>
                <span className="absolute text-yellow-400 text-xl font-bold whitespace-nowrap animate-text-rotate-3 flex items-center gap-3">
                  <span className="text-2xl">🦁</span> ನೀತಿ ಕಥೆಗಳು
                </span>
                <span className="absolute text-yellow-400 text-xl font-bold whitespace-nowrap animate-text-rotate-4 flex items-center gap-3">
                  <span className="text-2xl">🌍</span> ಪ್ರಪಂಚದ ಕಥೆಗಳು
                </span>
                <span className="absolute text-yellow-400 text-xl font-bold whitespace-nowrap animate-text-rotate-5 flex items-center gap-3">
                  <span className="text-2xl">🍌</span> ನಾವು ತಿನ್ನುವ ಆಹಾರ
                </span>
              </div>
            </div>
          </div>

          {/* Stats Cards - Redesigned */}
          <div className="grid grid-cols-3 gap-3 max-w-md mx-auto">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 text-center animate-fade-in-up opacity-0 hover:bg-white/20 transition-all border border-white/10" style={{ animationDelay: '500ms', animationFillMode: 'forwards' }}>
              <div className="text-3xl mb-1">📖</div>
              <div className="text-2xl font-bold text-yellow-400">{stories.length}+</div>
              <div className="text-red-200 text-xs">ಕಥೆಗಳು</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 text-center animate-fade-in-up opacity-0 hover:bg-white/20 transition-all border border-white/10" style={{ animationDelay: '600ms', animationFillMode: 'forwards' }}>
              <div className="text-3xl mb-1">🎯</div>
              <div className="text-2xl font-bold text-yellow-400">5</div>
              <div className="text-red-200 text-xs">ವಿಧಗಳು</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 text-center animate-fade-in-up opacity-0 hover:bg-white/20 transition-all border border-white/10" style={{ animationDelay: '700ms', animationFillMode: 'forwards' }}>
              <div className="text-3xl mb-1">🎓</div>
              <div className="text-2xl font-bold text-yellow-400">3</div>
              <div className="text-red-200 text-xs">ಮಟ್ಟಗಳು</div>
            </div>
          </div>
        </div>

        {/* Bottom Wave/Stripe */}
        <div className="h-2 bg-gradient-to-r from-yellow-400 via-yellow-300 to-yellow-400" />
      </section>

      <div className="container px-5 py-8">
        {/* Genre Categories - Enhanced */}
        <section className="mb-10">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-xl font-bold text-gray-900">ವಿಧಗಳನ್ನು ಅನ್ವೇಷಿಸಿ</h2>
            <span className="text-sm text-gray-500">Explore Genres</span>
          </div>
          <div className="space-y-3">
            {genreConfig.map(({ genre, emoji, description, bgColor }) => {
              const genreInfo = GENRE_LABELS[genre];
              const count = stories.filter(s => s.genre === genre).length;
              return (
                <Link key={genre} href={`/library?genre=${genre}`}>
                  <div className={`${bgColor} rounded-2xl p-4 border-2 border-transparent hover:border-yellow-400 hover:shadow-lg transition-all group`}>
                    <div className="flex items-start gap-4">
                      <div className="w-14 h-14 rounded-xl bg-white shadow-sm flex items-center justify-center text-3xl flex-shrink-0 group-hover:scale-110 transition-transform">
                        {emoji}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                          <h3 className="font-bold text-gray-900">{genreInfo.kannada}</h3>
                          <Badge className="bg-white/80 text-gray-600 text-xs font-medium">
                            {count} ಕಥೆಗಳು
                          </Badge>
                        </div>
                        <p className="text-sm text-gray-600 leading-relaxed">{description}</p>
                        <div className="flex items-center gap-1 mt-2 text-red-600 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                          <span>ಅನ್ವೇಷಿಸಿ</span>
                          <ArrowRight className="h-4 w-4" />
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Beginner Stories */}
        <section className="mb-10">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="text-xl font-bold text-gray-900">ಆರಂಭಿಕರಿಗಾಗಿ</h2>
              <p className="text-sm text-gray-500">ಮಟ್ಟ ೧ • 6-8 ವರ್ಷ</p>
            </div>
            <Link href="/library?level=1">
              <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700">
                ಎಲ್ಲಾ <ArrowRight className="h-4 w-4 ml-1" />
              </Button>
            </Link>
          </div>

          <div className="flex gap-4 overflow-x-auto pb-2 -mx-5 px-5">
            {level1Stories.map((story) => (
              <Link key={story.id} href={`/story/${story.id}`} className="flex-shrink-0 w-40">
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md hover:border-yellow-400 transition-all overflow-hidden">
                  <div className="h-24 bg-green-50 flex items-center justify-center text-4xl">
                    {story.thumbnailEmoji}
                  </div>
                  <div className="p-3">
                    <h3 className="font-semibold text-sm text-gray-900 line-clamp-2 leading-tight mb-1">
                      {story.title}
                    </h3>
                    <p className="text-xs text-gray-500">{story.readTimeMinutes} ನಿಮಿಷ</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Intermediate Stories */}
        <section className="mb-10">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="text-xl font-bold text-gray-900">ಮಧ್ಯಮ ಮಟ್ಟ</h2>
              <p className="text-sm text-gray-500">ಮಟ್ಟ ೨ • 9-11 ವರ್ಷ</p>
            </div>
            <Link href="/library?level=2">
              <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700">
                ಎಲ್ಲಾ <ArrowRight className="h-4 w-4 ml-1" />
              </Button>
            </Link>
          </div>

          <div className="flex gap-4 overflow-x-auto pb-2 -mx-5 px-5">
            {level2Stories.map((story) => (
              <Link key={story.id} href={`/story/${story.id}`} className="flex-shrink-0 w-40">
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md hover:border-yellow-400 transition-all overflow-hidden">
                  <div className="h-24 bg-orange-50 flex items-center justify-center text-4xl">
                    {story.thumbnailEmoji}
                  </div>
                  <div className="p-3">
                    <h3 className="font-semibold text-sm text-gray-900 line-clamp-2 leading-tight mb-1">
                      {story.title}
                    </h3>
                    <p className="text-xs text-gray-500">{story.readTimeMinutes} ನಿಮಿಷ</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* CTA Banner */}
        <section className="mb-6">
          <div className="bg-yellow-400 rounded-2xl p-6 text-center">
            <h3 className="text-xl font-bold text-red-900 mb-2">ಇನ್ನಷ್ಟು ಕಥೆಗಳನ್ನು ಅನ್ವೇಷಿಸಿ</h3>
            <p className="text-red-800 mb-4">Explore more stories in our library</p>
            <Link href="/library">
              <Button className="bg-red-700 hover:bg-red-800 text-white rounded-full px-6">
                ಗ್ರಂಥಾಲಯಕ್ಕೆ ಹೋಗಿ
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </Link>
          </div>
        </section>

        {/* Footer Links */}
        <footer className="text-center py-6 border-t border-gray-200">
          <Link href="/about" className="text-red-600 hover:text-red-700 font-medium">
            ನಮ್ಮ ಬಗ್ಗೆ (About Us)
          </Link>
          <p className="text-gray-500 text-sm mt-3">Made with ❤️ for Kannada children</p>
        </footer>
      </div>
    </div>
  );
}
