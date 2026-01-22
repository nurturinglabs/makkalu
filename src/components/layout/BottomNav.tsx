'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Library, BarChart3, User } from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  { href: '/', label: 'ಮನೆ', labelEn: 'Home', icon: Home },
  { href: '/library', label: 'ಗ್ರಂಥಾಲಯ', labelEn: 'Library', icon: Library },
  { href: '/progress', label: 'ಪ್ರಗತಿ', labelEn: 'Progress', icon: BarChart3 },
  { href: '/profile', label: 'ಪ್ರೊಫೈಲ್', labelEn: 'Profile', icon: User },
];

export function BottomNav() {
  const pathname = usePathname();

  // Don't show bottom nav on story reading pages
  if (pathname.startsWith('/story/')) {
    return null;
  }

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white shadow-lg">
      <div className="h-1 bg-yellow-400" />
      <div className="container flex h-16 items-center justify-around px-4">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex flex-col items-center justify-center gap-1 px-4 py-2 rounded-xl transition-all',
                isActive
                  ? 'text-red-600 bg-red-50'
                  : 'text-gray-400 hover:text-red-500 hover:bg-red-50/50'
              )}
            >
              <Icon className={cn('h-5 w-5', isActive && 'text-red-600')} />
              <span className={cn('text-xs', isActive ? 'font-semibold' : 'font-medium')}>{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
