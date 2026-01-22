'use client';

import Link from 'next/link';
import { BookOpen, Heart, Sparkles, Clock, Brain, Users, Target, Star, Zap, Eye, MessageCircle, Lightbulb, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 via-white to-amber-50/50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-red-600 via-red-700 to-red-800 text-white py-8 relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-20 -right-20 w-64 h-64 bg-yellow-400/20 rounded-full blur-3xl" />
          <div className="absolute bottom-0 -left-20 w-80 h-80 bg-yellow-400/10 rounded-full blur-3xl" />
          <div className="absolute top-10 left-10 text-6xl opacity-10 font-bold">ಅ</div>
          <div className="absolute bottom-10 right-10 text-6xl opacity-10 font-bold">ಆ</div>
        </div>

        <div className="container px-5 relative">
          {/* Top Navigation */}
          <div className="flex items-center justify-between mb-8">
            <Link href="/" className="flex items-center gap-2">
              <span className="text-2xl">📚</span>
              <span className="text-white font-bold text-lg">ಮಕ್ಕಳು</span>
            </Link>
            <div className="flex items-center gap-4">
              <Link href="/library" className="text-white/90 hover:text-white text-sm font-medium transition-colors">
                ಗ್ರಂಥಾಲಯ
              </Link>
              <Link href="/about" className="text-yellow-400 text-sm font-medium">
                ನಮ್ಮ ಬಗ್ಗೆ
              </Link>
            </div>
          </div>

          <div className="text-center pb-4">
            <div className="inline-flex items-center gap-2 bg-yellow-400/20 backdrop-blur-sm rounded-full px-4 py-2 mb-6 border border-yellow-400/30">
              <Heart className="h-4 w-4 text-yellow-400" />
              <span className="text-yellow-200 text-sm font-medium">ಕನ್ನಡ ಪ್ರೀತಿ</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">ನಮ್ಮ ಬಗ್ಗೆ</h1>
            <p className="text-red-100 text-lg max-w-lg mx-auto leading-relaxed">
              ಮಕ್ಕಳಲ್ಲಿ ಕನ್ನಡ ಓದುವ ಪ್ರೀತಿಯನ್ನು ಬೆಳೆಸುವ ಮತ್ತು ನಮ್ಮ ಸಂಸ್ಕೃತಿಯನ್ನು ಉಳಿಸುವ ಒಂದು ಪ್ರಯತ್ನ
            </p>
          </div>
        </div>
        <div className="h-1 bg-gradient-to-r from-yellow-400 via-yellow-300 to-yellow-400" />
      </section>

      <div className="container px-5 py-10">
        {/* ನಮ್ಮ ಉದ್ದೇಶ - Our Mission */}
        <section className="mb-12">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-yellow-400 to-amber-500 rounded-2xl mb-4 shadow-lg">
              <Target className="h-8 w-8 text-white" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">ನಮ್ಮ ಉದ್ದೇಶ</h2>
            <p className="text-gray-500">Our Mission</p>
          </div>

          <div className="bg-white rounded-3xl p-8 border border-amber-100 shadow-sm">
            <div className="max-w-2xl mx-auto space-y-6 text-gray-700 leading-relaxed">
              <p className="text-lg">
                <span className="text-2xl mr-2">🌱</span>
                ಇಂದಿನ ಡಿಜಿಟಲ್ ಯುಗದಲ್ಲಿ, ನಮ್ಮ ಮಕ್ಕಳು ಮೊಬೈಲ್ ಮತ್ತು ಟ್ಯಾಬ್ಲೆಟ್‌ಗಳಲ್ಲಿ ಹೆಚ್ಚು ಸಮಯ ಕಳೆಯುತ್ತಾರೆ.
                ಈ ಸ್ಕ್ರೀನ್ ಸಮಯವನ್ನು <strong className="text-red-700">ಅರ್ಥಪೂರ್ಣ ಕನ್ನಡ ಓದುವಿಕೆಗೆ</strong> ಬದಲಾಯಿಸುವುದು ನಮ್ಮ ಮುಖ್ಯ ಗುರಿ.
              </p>

              <p className="text-lg">
                <span className="text-2xl mr-2">📚</span>
                ಕನ್ನಡ ನಮ್ಮ ತಾಯ್ನುಡಿ. ಆದರೆ ಇಂಗ್ಲಿಷ್ ಮಾಧ್ಯಮ ಶಾಲೆಗಳಲ್ಲಿ ಓದುವ ಮಕ್ಕಳಿಗೆ ಕನ್ನಡ ಓದುವ ಅವಕಾಶ ಕಡಿಮೆ.
                <strong className="text-red-700"> ಮಕ್ಕಳು</strong> ಈ ಅಂತರವನ್ನು ಕಡಿಮೆ ಮಾಡಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ.
              </p>

              <p className="text-lg">
                <span className="text-2xl mr-2">🎯</span>
                ನಮ್ಮ ಕಥೆಗಳು ಸರಳ, ಆಸಕ್ತಿಕರ ಮತ್ತು <strong className="text-red-700">5-10 ನಿಮಿಷಗಳಲ್ಲಿ</strong> ಓದಬಹುದಾದವು.
                ಇದರಿಂದ ಮಕ್ಕಳು ಬೇಸರಪಡದೆ, ಪ್ರತಿದಿನ ಒಂದು ಕಥೆ ಓದುವ ಹವ್ಯಾಸ ಬೆಳೆಸಿಕೊಳ್ಳಬಹುದು.
              </p>

              <div className="bg-amber-50 rounded-2xl p-6 mt-6 border border-amber-200">
                <p className="text-center text-lg font-medium text-red-800">
                  "ಓದುವಿಕೆ ಕಲ್ಪನೆಗೆ ರೆಕ್ಕೆ ನೀಡುತ್ತದೆ"
                </p>
                <p className="text-center text-sm text-gray-500 mt-1">
                  Reading gives wings to imagination
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* What We Believe */}
        <section className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center">
              <Lightbulb className="h-6 w-6 text-red-600" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">ನಮ್ಮ ನಂಬಿಕೆ</h2>
              <p className="text-gray-500 text-sm">What We Believe</p>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:border-amber-200 transition-colors">
              <div className="w-12 h-12 bg-red-600 rounded-xl flex items-center justify-center mb-4">
                <Globe className="h-6 w-6 text-white" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">ಭಾಷೆ = ಸಂಸ್ಕೃತಿ</h3>
              <p className="text-gray-600 text-sm">
                ಕನ್ನಡ ಕಲಿಯುವುದು ಕೇವಲ ಭಾಷೆ ಅಲ್ಲ, ನಮ್ಮ ಸಂಸ್ಕೃತಿ, ಇತಿಹಾಸ ಮತ್ತು ಪರಂಪರೆಯನ್ನು ತಿಳಿದುಕೊಳ್ಳುವುದು.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:border-amber-200 transition-colors">
              <div className="w-12 h-12 bg-amber-500 rounded-xl flex items-center justify-center mb-4">
                <Zap className="h-6 w-6 text-white" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">ಸಣ್ಣದು = ಶಕ್ತಿಯುತ</h3>
              <p className="text-gray-600 text-sm">
                ಸಣ್ಣ ಕಥೆಗಳು ದೊಡ್ಡ ಪರಿಣಾಮ ಬೀರುತ್ತವೆ. ದಿನಕ್ಕೆ 5 ನಿಮಿಷ ಸಾಕು ಹವ್ಯಾಸ ಬೆಳೆಸಲು.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:border-amber-200 transition-colors">
              <div className="w-12 h-12 bg-red-700 rounded-xl flex items-center justify-center mb-4">
                <Heart className="h-6 w-6 text-white" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">ಮಜಾ = ಕಲಿಕೆ</h3>
              <p className="text-gray-600 text-sm">
                ಓದುವುದು ಮಜಾ ಇದ್ದರೆ ಮಾತ್ರ ಮಕ್ಕಳು ಮತ್ತೆ ಮತ್ತೆ ಓದುತ್ತಾರೆ. ಆಟದಂತೆ ಕಲಿಕೆ!
              </p>
            </div>
          </div>
        </section>

        {/* Why Reading Section */}
        <section className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center">
              <BookOpen className="h-6 w-6 text-amber-600" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">ಓದುವಿಕೆ ಏಕೆ ಮುಖ್ಯ?</h2>
              <p className="text-gray-500 text-sm">Why Reading Matters</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-red-700 rounded-2xl p-5 text-white">
              <Brain className="h-8 w-8 mb-3 opacity-90" />
              <h3 className="font-bold text-lg mb-1">ಮೆದುಳಿನ ವಿಕಾಸ</h3>
              <p className="text-red-100 text-sm">
                ಹೊಸ ನ್ಯೂರಲ್ ಸಂಪರ್ಕಗಳನ್ನು ರಚಿಸುತ್ತದೆ
              </p>
            </div>

            <div className="bg-amber-500 rounded-2xl p-5 text-white">
              <Sparkles className="h-8 w-8 mb-3 opacity-90" />
              <h3 className="font-bold text-lg mb-1">ಕಲ್ಪನಾ ಶಕ್ತಿ</h3>
              <p className="text-amber-100 text-sm">
                ಸೃಜನಶೀಲತೆಯನ್ನು ಹೆಚ್ಚಿಸುತ್ತದೆ
              </p>
            </div>

            <div className="bg-red-600 rounded-2xl p-5 text-white">
              <Heart className="h-8 w-8 mb-3 opacity-90" />
              <h3 className="font-bold text-lg mb-1">ಭಾವನಾತ್ಮಕ ಬುದ್ಧಿ</h3>
              <p className="text-red-100 text-sm">
                ಸಹಾನುಭೂತಿಯನ್ನು ಬೆಳೆಸುತ್ತದೆ
              </p>
            </div>

            <div className="bg-amber-600 rounded-2xl p-5 text-white">
              <MessageCircle className="h-8 w-8 mb-3 opacity-90" />
              <h3 className="font-bold text-lg mb-1">ಭಾಷಾ ಕೌಶಲ</h3>
              <p className="text-amber-100 text-sm">
                ಶಬ್ದಕೋಶವನ್ನು ವಿಸ್ತರಿಸುತ್ತದೆ
              </p>
            </div>
          </div>
        </section>

        {/* Short Reads Benefits */}
        <section className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center">
              <Clock className="h-6 w-6 text-red-600" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">ಸಣ್ಣ ಕಥೆಗಳು ಏಕೆ?</h2>
              <p className="text-gray-500 text-sm">Why Short Stories Work</p>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm">
            <p className="text-gray-700 mb-5 text-center">
              ನಮ್ಮ ಎಲ್ಲಾ ಕಥೆಗಳು <span className="font-bold text-red-600 text-lg">5-10 ನಿಮಿಷಗಳಲ್ಲಿ</span> ಓದಬಹುದು
            </p>

            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-amber-50 rounded-2xl p-5 text-center border border-amber-100">
                <div className="w-14 h-14 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Eye className="h-7 w-7 text-white" />
                </div>
                <h3 className="font-bold text-gray-900 mb-1">ಗಮನ ಹಿಡಿದಿಡುತ್ತದೆ</h3>
                <p className="text-gray-500 text-sm">ಕೊನೆಯವರೆಗೂ ಆಸಕ್ತಿ</p>
              </div>

              <div className="bg-amber-50 rounded-2xl p-5 text-center border border-amber-100">
                <div className="w-14 h-14 bg-amber-500 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Star className="h-7 w-7 text-white" />
                </div>
                <h3 className="font-bold text-gray-900 mb-1">ಸಾಧನೆಯ ಭಾವನೆ</h3>
                <p className="text-gray-500 text-sm">ಪ್ರತಿ ಕಥೆ = ಒಂದು ಜಯ</p>
              </div>

              <div className="bg-amber-50 rounded-2xl p-5 text-center border border-amber-100">
                <div className="w-14 h-14 bg-red-700 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Zap className="h-7 w-7 text-white" />
                </div>
                <h3 className="font-bold text-gray-900 mb-1">ದೈನಂದಿನ ಹವ್ಯಾಸ</h3>
                <p className="text-gray-500 text-sm">ದಿನಕ್ಕೆ ಒಂದು ಕಥೆ</p>
              </div>
            </div>
          </div>
        </section>

        {/* Story Categories */}
        <section className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center">
              <span className="text-2xl">📖</span>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">ಕಥೆಗಳ ವಿಧಗಳು</h2>
              <p className="text-gray-500 text-sm">Story Categories</p>
            </div>
          </div>

          <div className="grid gap-3">
            {[
              { emoji: '🏛️', title: 'ಕರ್ನಾಟಕದ ಇತಿಹಾಸ', desc: 'ಹಂಪಿ, ಮೈಸೂರು, ವಿಜಯನಗರ ಸಾಮ್ರಾಜ್ಯ' },
              { emoji: '👑', title: 'ಐತಿಹಾಸಿಕ ವ್ಯಕ್ತಿಗಳು', desc: 'ಕಿತ್ತೂರು ಚೆನ್ನಮ್ಮ, ಕುವೆಂಪು, ವಿಶ್ವೇಶ್ವರಯ್ಯ' },
              { emoji: '🦁', title: 'ನೀತಿ ಕಥೆಗಳು', desc: 'ಪಂಚತಂತ್ರ, ಜಾತಕ ಕಥೆಗಳು, ನೀತಿ ಪಾಠಗಳು' },
              { emoji: '🌍', title: 'ಪ್ರಪಂಚದ ಕಥೆಗಳು', desc: 'ಈಸೋಪನ ನೀತಿಕಥೆಗಳು, ವಿಶ್ವ ಪ್ರಸಿದ್ಧ ಕಥೆಗಳು' },
              { emoji: '🍌', title: 'ನಾವು ತಿನ್ನುವ ಆಹಾರ', desc: 'ಆಹಾರದ ಆಸಕ್ತಿಕರ ಇತಿಹಾಸ ಮತ್ತು ವಿಜ್ಞಾನ' },
            ].map((cat, i) => (
              <div key={i} className="bg-white rounded-2xl p-4 flex items-center gap-4 border border-gray-100 hover:border-amber-200 hover:bg-amber-50/50 transition-all">
                <div className="w-14 h-14 bg-amber-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <span className="text-3xl">{cat.emoji}</span>
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">{cat.title}</h3>
                  <p className="text-gray-500 text-sm">{cat.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Reading Levels */}
        <section className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center">
              <Users className="h-6 w-6 text-red-600" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">ಓದುವ ಮಟ್ಟಗಳು</h2>
              <p className="text-gray-500 text-sm">Reading Levels</p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div className="bg-amber-500 rounded-2xl p-5 text-white text-center">
              <div className="text-3xl font-bold mb-1">ಮಟ್ಟ ೧</div>
              <div className="text-amber-100 text-sm mb-2">6-8 ವರ್ಷ</div>
              <div className="bg-white/20 rounded-lg py-1 px-2 text-xs">ಸರಳ ಪದಗಳು</div>
            </div>
            <div className="bg-red-600 rounded-2xl p-5 text-white text-center">
              <div className="text-3xl font-bold mb-1">ಮಟ್ಟ ೨</div>
              <div className="text-red-100 text-sm mb-2">9-11 ವರ್ಷ</div>
              <div className="bg-white/20 rounded-lg py-1 px-2 text-xs">ಮಧ್ಯಮ ಮಟ್ಟ</div>
            </div>
            <div className="bg-red-800 rounded-2xl p-5 text-white text-center">
              <div className="text-3xl font-bold mb-1">ಮಟ್ಟ ೩</div>
              <div className="text-red-200 text-sm mb-2">12+ ವರ್ಷ</div>
              <div className="bg-white/20 rounded-lg py-1 px-2 text-xs">ಆಳವಾದ ಕಥೆಗಳು</div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="mb-10">
          <div className="bg-gradient-to-br from-red-600 via-red-700 to-red-800 rounded-3xl p-8 text-white text-center relative overflow-hidden">
            <div className="absolute inset-0 overflow-hidden">
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-yellow-400/20 rounded-full blur-2xl" />
              <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-yellow-400/10 rounded-full blur-2xl" />
            </div>
            <div className="relative">
              <h2 className="text-2xl font-bold mb-2">ಈಗಲೇ ಓದಲು ಪ್ರಾರಂಭಿಸಿ!</h2>
              <p className="text-red-100 mb-6">Start your child&apos;s Kannada reading journey today</p>
              <Link href="/library">
                <Button className="bg-yellow-400 hover:bg-yellow-500 text-red-900 font-bold rounded-full px-8 py-6 text-lg shadow-lg">
                  ಗ್ರಂಥಾಲಯಕ್ಕೆ ಹೋಗಿ 📚
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </div>

      {/* Footer */}
      <footer className="bg-red-900 text-white py-10">
        <div className="container px-5">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="text-3xl">📚</span>
                <span className="text-2xl font-bold text-yellow-400">ಮಕ್ಕಳು</span>
              </div>
              <p className="text-red-200 text-sm leading-relaxed">
                ಮಕ್ಕಳಿಗಾಗಿ ಕನ್ನಡ ಓದುವಿಕೆಯ ವೇದಿಕೆ. ಕಥೆಗಳ ಮೂಲಕ ಭಾಷೆ ಮತ್ತು ಸಂಸ್ಕೃತಿಯನ್ನು ಕಲಿಯಿರಿ.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="font-bold text-lg mb-4 text-yellow-400">ತ್ವರಿತ ಲಿಂಕ್‌ಗಳು</h3>
              <ul className="space-y-2">
                <li>
                  <Link href="/" className="text-red-200 hover:text-yellow-400 transition-colors text-sm">
                    ಮುಖಪುಟ
                  </Link>
                </li>
                <li>
                  <Link href="/library" className="text-red-200 hover:text-yellow-400 transition-colors text-sm">
                    ಗ್ರಂಥಾಲಯ
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="text-red-200 hover:text-yellow-400 transition-colors text-sm">
                    ನಮ್ಮ ಬಗ್ಗೆ
                  </Link>
                </li>
              </ul>
            </div>

            {/* Story Categories */}
            <div>
              <h3 className="font-bold text-lg mb-4 text-yellow-400">ಕಥೆಗಳ ವಿಧಗಳು</h3>
              <ul className="space-y-2">
                <li>
                  <Link href="/library?genre=karnataka-history" className="text-red-200 hover:text-yellow-400 transition-colors text-sm">
                    🏛️ ಕರ್ನಾಟಕದ ಇತಿಹಾಸ
                  </Link>
                </li>
                <li>
                  <Link href="/library?genre=moral-stories" className="text-red-200 hover:text-yellow-400 transition-colors text-sm">
                    🦁 ನೀತಿ ಕಥೆಗಳು
                  </Link>
                </li>
                <li>
                  <Link href="/library?genre=world-stories" className="text-red-200 hover:text-yellow-400 transition-colors text-sm">
                    🌍 ಪ್ರಪಂಚದ ಕಥೆಗಳು
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-red-800 pt-6 text-center">
            <p className="text-red-300 text-sm">
              Made with ❤️ for Kannada children | © 2024 ಮಕ್ಕಳು
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
