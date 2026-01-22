'use client';

import { BookOpen, Trophy, Flame, Target, TrendingUp } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { stories } from '@/data/stories';

export default function ProgressPage() {
  // Mock progress data (in real app, this would come from localStorage or backend)
  const stats = {
    storiesRead: 3,
    quizzesCompleted: 2,
    streak: 5,
    totalPoints: 150,
  };

  const recentActivity = [
    { story: 'ದುರಾಸೆಯ ನಾಯಿ', action: 'ಓದಲಾಗಿದೆ', time: 'ಇಂದು' },
    { story: 'ಮೊಲ ಮತ್ತು ಆಮೆ', action: 'ಕ್ವಿಜ್ ಪೂರ್ಣ', time: 'ನಿನ್ನೆ' },
    { story: 'ಹಂಪಿಯ ಕಥೆ', action: 'ಓದಲಾಗಿದೆ', time: '2 ದಿನಗಳ ಹಿಂದೆ' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-yellow-50 to-white pb-20">
      {/* Header */}
      <div className="bg-red-700 text-white">
        <div className="container px-5 py-6">
          <h1 className="text-2xl font-bold mb-1">ಪ್ರಗತಿ</h1>
          <p className="text-red-200">ನಿಮ್ಮ ಓದುವ ಪ್ರಯಾಣವನ್ನು ಟ್ರ್ಯಾಕ್ ಮಾಡಿ</p>
        </div>
        <div className="h-1 bg-yellow-400" />
      </div>

      <div className="container px-5 py-6">
        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <Card className="border-2 border-yellow-300 rounded-2xl overflow-hidden">
            <CardContent className="p-4 text-center">
              <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center mx-auto mb-2">
                <BookOpen className="h-6 w-6 text-red-600" />
              </div>
              <div className="text-3xl font-bold text-red-600">{stats.storiesRead}</div>
              <div className="text-xs text-gray-500">ಓದಿದ ಕಥೆಗಳು</div>
            </CardContent>
          </Card>

          <Card className="border-2 border-yellow-300 rounded-2xl overflow-hidden">
            <CardContent className="p-4 text-center">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mx-auto mb-2">
                <Trophy className="h-6 w-6 text-green-600" />
              </div>
              <div className="text-3xl font-bold text-green-600">{stats.quizzesCompleted}</div>
              <div className="text-xs text-gray-500">ಕ್ವಿಜ್ ಪೂರ್ಣ</div>
            </CardContent>
          </Card>

          <Card className="border-2 border-yellow-300 rounded-2xl overflow-hidden">
            <CardContent className="p-4 text-center">
              <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center mx-auto mb-2">
                <Flame className="h-6 w-6 text-orange-600" />
              </div>
              <div className="text-3xl font-bold text-orange-600">{stats.streak}</div>
              <div className="text-xs text-gray-500">ದಿನದ ಸ್ಟ್ರೀಕ್</div>
            </CardContent>
          </Card>

          <Card className="border-2 border-yellow-300 rounded-2xl overflow-hidden">
            <CardContent className="p-4 text-center">
              <div className="w-12 h-12 bg-yellow-100 rounded-xl flex items-center justify-center mx-auto mb-2">
                <Target className="h-6 w-6 text-yellow-600" />
              </div>
              <div className="text-3xl font-bold text-yellow-600">{stats.totalPoints}</div>
              <div className="text-xs text-gray-500">ಒಟ್ಟು ಅಂಕಗಳು</div>
            </CardContent>
          </Card>
        </div>

        {/* Weekly Goal */}
        <Card className="border-2 border-yellow-300 rounded-2xl mb-6">
          <CardContent className="p-5">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-red-600" />
                <span className="font-semibold text-gray-900">ವಾರದ ಗುರಿ</span>
              </div>
              <span className="text-sm text-gray-500">3/5 ಕಥೆಗಳು</span>
            </div>
            <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-red-500 to-yellow-400 rounded-full" style={{ width: '60%' }} />
            </div>
            <p className="text-xs text-gray-500 mt-2">ವಾರಕ್ಕೆ 5 ಕಥೆಗಳನ್ನು ಓದಿ!</p>
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <div className="mb-6">
          <h2 className="text-lg font-bold text-gray-900 mb-4">ಇತ್ತೀಚಿನ ಚಟುವಟಿಕೆ</h2>
          <div className="space-y-3">
            {recentActivity.map((activity, index) => (
              <Card key={index} className="border border-gray-100 rounded-xl">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-gray-900">{activity.story}</p>
                      <p className="text-sm text-gray-500">{activity.action}</p>
                    </div>
                    <span className="text-xs text-gray-400 bg-gray-100 px-2 py-1 rounded-full">{activity.time}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Achievements Preview */}
        <div>
          <h2 className="text-lg font-bold text-gray-900 mb-4">ಸಾಧನೆಗಳು</h2>
          <div className="flex gap-4 overflow-x-auto pb-2">
            {[
              { emoji: '📚', title: 'ಮೊದಲ ಕಥೆ', earned: true },
              { emoji: '🏆', title: 'ಕ್ವಿಜ್ ಮಾಸ್ಟರ್', earned: true },
              { emoji: '🔥', title: '5 ದಿನ ಸ್ಟ್ರೀಕ್', earned: true },
              { emoji: '⭐', title: '10 ಕಥೆಗಳು', earned: false },
              { emoji: '🎯', title: 'ಪರಿಪೂರ್ಣ ಸ್ಕೋರ್', earned: false },
            ].map((achievement, index) => (
              <div
                key={index}
                className={`flex-shrink-0 w-20 text-center ${!achievement.earned && 'opacity-40'}`}
              >
                <div className={`w-14 h-14 rounded-xl flex items-center justify-center mx-auto mb-2 text-2xl ${
                  achievement.earned ? 'bg-yellow-100' : 'bg-gray-100'
                }`}>
                  {achievement.emoji}
                </div>
                <p className="text-xs font-medium text-gray-700 line-clamp-2">{achievement.title}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
