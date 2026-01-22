'use client';

import Link from 'next/link';
import { BookOpen } from 'lucide-react';

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full bg-red-700 text-white shadow-md">
      <div className="container flex h-14 items-center px-4">
        <Link href="/" className="flex items-center space-x-2">
          <BookOpen className="h-6 w-6 text-yellow-400" />
          <span className="font-bold text-lg text-yellow-400">ಮಕ್ಕಳು</span>
        </Link>
      </div>
      {/* Yellow stripe */}
      <div className="h-1 bg-yellow-400" />
    </header>
  );
}
