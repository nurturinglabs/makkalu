import type { Metadata } from 'next';
import { Noto_Sans_Kannada } from 'next/font/google';
import './globals.css';

const notoSansKannada = Noto_Sans_Kannada({
  variable: '--font-kannada',
  subsets: ['kannada'],
  weight: ['400', '500', '600', '700'],
});

export const metadata: Metadata = {
  title: 'ಮಕ್ಕಳು | Makkalu - Kannada Reading for Kids',
  description:
    'A Kannada reading platform for children. Learn to read Kannada through engaging stories and facts.',
  keywords: ['Kannada', 'stories', 'children', 'reading', 'learning', 'ಕನ್ನಡ', 'ಮಕ್ಕಳು', 'makkalu'],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="kn">
      <body className={`${notoSansKannada.variable} font-sans antialiased bg-gray-50`}>
        <main className="min-h-screen">{children}</main>
      </body>
    </html>
  );
}
