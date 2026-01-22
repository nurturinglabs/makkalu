import Link from 'next/link';
import { Heart, BookOpen } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white mt-auto">
      {/* Main Footer */}
      <div className="max-w-4xl mx-auto px-6 py-10">
        {/* Top Section - Logo & Links */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Logo & Description */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-10 h-10 bg-yellow-400 rounded-xl flex items-center justify-center text-xl">
                📚
              </div>
              <h3 className="text-xl font-bold">ಮಕ್ಕಳು</h3>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              ಮಕ್ಕಳಿಗಾಗಿ ಕನ್ನಡ ಓದುವಿಕೆ ವೇದಿಕೆ. ಕಥೆಗಳು ಮತ್ತು ಸತ್ಯಗಳ ಮೂಲಕ ಕಲಿಯಿರಿ.
            </p>
            <p className="text-gray-500 text-xs mt-2">
              A Kannada reading platform for children.
            </p>
          </div>

          {/* Genres */}
          <div>
            <h4 className="font-semibold text-yellow-400 mb-4 text-sm">ವಿಭಾಗಗಳು</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/library" className="text-gray-400 hover:text-white text-sm transition-colors">
                  ಗ್ರಂಥಾಲಯ
                </Link>
              </li>
              <li>
                <Link href="/library?genre=karnataka-history" className="text-gray-400 hover:text-white text-sm transition-colors">
                  ಕರ್ನಾಟಕದ ಇತಿಹಾಸ
                </Link>
              </li>
              <li>
                <Link href="/library?genre=moral-stories" className="text-gray-400 hover:text-white text-sm transition-colors">
                  ನೀತಿ ಕಥೆಗಳು
                </Link>
              </li>
              <li>
                <Link href="/library?genre=food-we-eat" className="text-gray-400 hover:text-white text-sm transition-colors">
                  ಆಹಾರದ ಕಥೆಗಳು
                </Link>
              </li>
            </ul>
          </div>

          {/* Levels */}
          <div>
            <h4 className="font-semibold text-yellow-400 mb-4 text-sm">ಮಟ್ಟಗಳು</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/library?level=1" className="text-gray-400 hover:text-white text-sm transition-colors">
                  ಮಟ್ಟ ೧ (ಆರಂಭಿಕ)
                </Link>
              </li>
              <li>
                <Link href="/library?level=2" className="text-gray-400 hover:text-white text-sm transition-colors">
                  ಮಟ್ಟ ೨ (ಮಧ್ಯಮ)
                </Link>
              </li>
              <li>
                <Link href="/library?level=3" className="text-gray-400 hover:text-white text-sm transition-colors">
                  ಮಟ್ಟ ೩ (ಮುಂದುವರಿದ)
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Feature Badge */}
        <div className="flex justify-center mb-8">
          <div className="flex items-center gap-2 bg-gray-800 rounded-full px-5 py-2.5">
            <BookOpen className="h-4 w-4 text-yellow-400" />
            <span className="text-sm text-gray-300">ಉಚಿತ ಓದುವಿಕೆ</span>
            <span className="text-gray-500 text-sm">|</span>
            <span className="text-sm text-gray-400">Free Reading</span>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-gray-800 mb-6" />

        {/* Bottom Footer */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-xs text-center sm:text-left">
            © {new Date().getFullYear()} ಮಕ್ಕಳು. ಎಲ್ಲಾ ಹಕ್ಕುಗಳನ್ನು ಕಾಯ್ದಿರಿಸಲಾಗಿದೆ.
          </p>
          <div className="flex items-center gap-1 text-gray-500 text-xs">
            <span>Made with</span>
            <Heart className="h-3 w-3 text-red-500 fill-red-500" />
            <span>for Kannada learning</span>
          </div>
        </div>
      </div>

      {/* Karnataka Flag Colors Bar */}
      <div className="flex h-1.5">
        <div className="flex-1 bg-red-600" />
        <div className="flex-1 bg-yellow-400" />
      </div>
    </footer>
  );
}
