'use client';

import { useState, useEffect, use } from 'react';
import { useRouter } from 'next/navigation';
import {
  ArrowLeft,
  Settings,
  Play,
  Pause,
  Square,
  Volume2,
  Heart,
  Twitter,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { Slider } from '@/components/ui/slider';
import { getStoryById } from '@/data/stories';
import {
  LEVEL_LABELS,
  GENRE_LABELS,
  ReaderSettings,
  DEFAULT_READER_SETTINGS,
  THEME_STYLES,
  FONT_SIZE_STYLES,
  LINE_SPACING_STYLES,
  Theme,
  FontSize,
  LineSpacing,
  LineFocus,
} from '@/types';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { useTextToSpeech } from '@/hooks/useTextToSpeech';
import { cn } from '@/lib/utils';

interface StoryPageProps {
  params: Promise<{ id: string }>;
}

export default function StoryPage({ params }: StoryPageProps) {
  const { id } = use(params);
  const router = useRouter();
  const story = getStoryById(id);

  const [settings, setSettings] = useLocalStorage<ReaderSettings>(
    'reader-settings',
    DEFAULT_READER_SETTINGS
  );
  const [speechRate, setSpeechRate] = useState(1);

  const { speak, stop, toggle, isPlaying, isPaused, isSupported } = useTextToSpeech({
    rate: speechRate,
  });

  useEffect(() => {
    return () => {
      stop();
    };
  }, [stop]);

  if (!story) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-500 mb-4">ಕಥೆ ಕಂಡುಬಂದಿಲ್ಲ (Story not found)</p>
          <Button onClick={() => router.push('/library')}>
            ಗ್ರಂಥಾಲಯಕ್ಕೆ ಹಿಂತಿರುಗಿ
          </Button>
        </div>
      </div>
    );
  }

  const levelInfo = LEVEL_LABELS[story.level];
  const genreInfo = GENRE_LABELS[story.genre];
  const themeStyle = THEME_STYLES[settings.theme];
  const fontSizeStyle = FONT_SIZE_STYLES[settings.fontSize];
  const lineSpacingStyle = LINE_SPACING_STYLES[settings.lineSpacing];

  const paragraphs = story.content.split('\n\n');

  const handlePlayPause = () => {
    if (isPlaying || isPaused) {
      toggle();
    } else {
      speak(story.content);
    }
  };

  const handleStop = () => {
    stop();
  };

  const updateSetting = <K extends keyof ReaderSettings>(
    key: K,
    value: ReaderSettings[K]
  ) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <div className={cn('min-h-screen transition-colors', themeStyle.bg, themeStyle.text)}>
      {/* Top Bar */}
      <div className="sticky top-0 z-50 bg-red-700 text-white shadow-md">
        <div className="container flex items-center justify-between h-14 px-4">
          <Button variant="ghost" size="icon" onClick={() => router.back()} className="text-white hover:bg-red-600">
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <h1 className="font-semibold truncate max-w-[200px]">{story.title}</h1>
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="text-white hover:bg-red-600">
                <Settings className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent>
              <SheetHeader>
                <SheetTitle className="text-red-700">ಓದುವಿಕೆ ಸೆಟ್ಟಿಂಗ್‌ಗಳು</SheetTitle>
              </SheetHeader>
              <div className="mt-6 space-y-6">
                {/* Theme */}
                <div>
                  <label className="text-sm font-medium mb-2 block text-gray-700">ಥೀಮ್ (Theme)</label>
                  <div className="flex gap-2">
                    {(Object.keys(THEME_STYLES) as Theme[]).map((theme) => (
                      <Button
                        key={theme}
                        variant={settings.theme === theme ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => updateSetting('theme', theme)}
                        className={cn(
                          'flex-1',
                          settings.theme === theme && 'bg-red-600 hover:bg-red-700',
                          theme === 'dark' && settings.theme !== theme && 'bg-gray-800 text-white border-gray-800',
                          theme === 'sepia' && settings.theme !== theme && 'bg-[#f5e6d3] text-[#5c4033] border-[#d4c4b0]'
                        )}
                      >
                        {THEME_STYLES[theme].name}
                      </Button>
                    ))}
                  </div>
                </div>

                {/* Font Size */}
                <div>
                  <label className="text-sm font-medium mb-2 block text-gray-700">
                    ಅಕ್ಷರ ಗಾತ್ರ (Font Size)
                  </label>
                  <div className="flex gap-2">
                    {(Object.keys(FONT_SIZE_STYLES) as FontSize[]).map((size) => (
                      <Button
                        key={size}
                        variant={settings.fontSize === size ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => updateSetting('fontSize', size)}
                        className={cn('flex-1', settings.fontSize === size && 'bg-red-600 hover:bg-red-700')}
                      >
                        {FONT_SIZE_STYLES[size].name}
                      </Button>
                    ))}
                  </div>
                </div>

                {/* Line Spacing */}
                <div>
                  <label className="text-sm font-medium mb-2 block text-gray-700">
                    ಸಾಲಿನ ಅಂತರ (Line Spacing)
                  </label>
                  <div className="flex gap-2">
                    {(Object.keys(LINE_SPACING_STYLES) as LineSpacing[]).map(
                      (spacing) => (
                        <Button
                          key={spacing}
                          variant={
                            settings.lineSpacing === spacing ? 'default' : 'outline'
                          }
                          size="sm"
                          onClick={() => updateSetting('lineSpacing', spacing)}
                          className={cn('flex-1', settings.lineSpacing === spacing && 'bg-red-600 hover:bg-red-700')}
                        >
                          {LINE_SPACING_STYLES[spacing].name}
                        </Button>
                      )
                    )}
                  </div>
                </div>

                {/* Line Focus */}
                <div>
                  <label className="text-sm font-medium mb-2 block text-gray-700">
                    ಸಾಲು ಫೋಕಸ್ (Line Focus)
                  </label>
                  <div className="flex gap-2">
                    {([0, 1, 3, 5] as LineFocus[]).map((focus) => (
                      <Button
                        key={focus}
                        variant={settings.lineFocus === focus ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => updateSetting('lineFocus', focus)}
                        className={cn('flex-1', settings.lineFocus === focus && 'bg-red-600 hover:bg-red-700')}
                      >
                        {focus === 0 ? 'ಆಫ್' : `${focus}`}
                      </Button>
                    ))}
                  </div>
                </div>

                {/* Speech Rate */}
                {isSupported && (
                  <div>
                    <label className="text-sm font-medium mb-2 block text-gray-700">
                      ಓದುವ ವೇಗ (Speech Rate): {speechRate}x
                    </label>
                    <Slider
                      value={[speechRate]}
                      onValueChange={([value]) => setSpeechRate(value)}
                      min={0.5}
                      max={1.5}
                      step={0.25}
                      className="w-full"
                    />
                  </div>
                )}
              </div>
            </SheetContent>
          </Sheet>
        </div>
        <div className="h-1 bg-yellow-400" />
      </div>

      {/* Story Info */}
      <div className="bg-gradient-to-b from-yellow-50 to-white">
        <div className="container px-5 py-5">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-14 h-14 rounded-xl bg-yellow-100 flex items-center justify-center text-3xl">
              {story.thumbnailEmoji}
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <Badge className="bg-yellow-400 text-red-900 text-xs">
                  {levelInfo.kannada}
                </Badge>
                <Badge variant="outline" className="border-red-300 text-red-700 text-xs">
                  {genreInfo.kannada}
                </Badge>
              </div>
              <h2 className="text-xl font-bold text-gray-900">{story.title}</h2>
              <p className="text-sm text-gray-500">{story.titleEnglish}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Story Content */}
      <div className="container px-5 py-6">
        <div
          className={cn(
            'max-w-2xl mx-auto',
            fontSizeStyle.size,
            lineSpacingStyle.spacing
          )}
        >
          {paragraphs.map((paragraph, index) => (
            <p key={index} className="mb-6">
              {paragraph}
            </p>
          ))}
        </div>

        {/* Moral (if exists) */}
        {story.moral && (
          <div className="max-w-2xl mx-auto mt-8 p-5 bg-yellow-50 rounded-2xl border-2 border-yellow-300">
            <p className="font-semibold text-red-800">
              <span className="text-yellow-600">✨</span> ನೀತಿ: {story.moral}
            </p>
          </div>
        )}

        {/* Social Buttons */}
        <div className="max-w-2xl mx-auto mt-8 pb-24">
          <div className="flex items-center justify-center gap-4">
            <Button
              variant="outline"
              className="gap-2 rounded-full px-6 py-5 border-2 border-red-200 hover:bg-red-50 hover:border-red-300 transition-colors"
              onClick={() => {
                // Toggle like functionality (can be extended with localStorage)
                alert('ಇಷ್ಟಪಟ್ಟಿದ್ದೀರಿ! (Liked!)');
              }}
            >
              <Heart className="h-5 w-5 text-red-500" fill="#ef4444" />
              <span className="text-red-600 font-medium">ಇಷ್ಟ</span>
            </Button>
            <Button
              variant="outline"
              className="gap-2 rounded-full px-6 py-5 border-2 border-blue-200 hover:bg-blue-50 hover:border-blue-300 transition-colors"
              onClick={() => {
                const storyUrl = `${window.location.origin}/story/${story.id}`;
                const tweetText = encodeURIComponent(`ನಾನು "${story.title}" ಓದಿದೆ! 📚\n\nI read "${story.titleEnglish}" on Makkalu!\n\n#Makkalu #ಮಕ್ಕಳು #ಕನ್ನಡ`);
                window.open(`https://twitter.com/intent/tweet?text=${tweetText}&url=${encodeURIComponent(storyUrl)}`, '_blank');
              }}
            >
              <Twitter className="h-5 w-5 text-blue-500" />
              <span className="text-blue-600 font-medium">ಹಂಚಿಕೊಳ್ಳಿ</span>
            </Button>
          </div>
        </div>
      </div>

      {/* Audio Controls */}
      {isSupported && (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t-2 border-yellow-400 shadow-lg">
          <div className="container flex items-center justify-center gap-4 py-4">
            <Button
              variant="outline"
              size="icon"
              onClick={handleStop}
              disabled={!isPlaying && !isPaused}
              className="h-10 w-10 rounded-full border-gray-300"
            >
              <Square className="h-4 w-4" />
            </Button>
            <Button
              onClick={handlePlayPause}
              className="h-14 w-14 rounded-full bg-red-600 hover:bg-red-700 shadow-lg"
            >
              {isPlaying && !isPaused ? (
                <Pause className="h-6 w-6 text-white" />
              ) : (
                <Play className="h-6 w-6 text-white ml-1" />
              )}
            </Button>
            <div className="flex items-center gap-2 bg-yellow-100 px-3 py-2 rounded-full">
              <Volume2 className="h-4 w-4 text-red-600" />
              <span className="text-sm font-medium text-red-800">{speechRate}x</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
