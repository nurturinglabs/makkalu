'use client';

import { useEffect, useState } from 'react';

// Swaras (Vowels) - Left side - arranged in 4 rows
const swaras = [
  ['ಅ', 'ಆ', 'ಇ', 'ಈ'],
  ['ಉ', 'ಊ', 'ಋ', 'ಎ'],
  ['ಏ', 'ಐ', 'ಒ', 'ಓ'],
  ['ಔ', 'ಅಂ', 'ಅಃ'],
];

// Vyanjanas (Consonants) - Right side
const vyanjanas = [
  ['ಕ', 'ಖ', 'ಗ', 'ಘ', 'ಙ'],
  ['ಚ', 'ಛ', 'ಜ', 'ಝ', 'ಞ'],
  ['ಟ', 'ಠ', 'ಡ', 'ಢ', 'ಣ'],
  ['ತ', 'ಥ', 'ದ', 'ಧ', 'ನ'],
  ['ಪ', 'ಫ', 'ಬ', 'ಭ', 'ಮ'],
];

export function KannadaLettersBlast() {
  const [isBlasting, setIsBlasting] = useState(false);

  useEffect(() => {
    const blastTimer = setTimeout(() => {
      setIsBlasting(true);
    }, 2000);

    const resetTimer = setInterval(() => {
      setIsBlasting(false);
      setTimeout(() => setIsBlasting(true), 2000);
    }, 6000);

    return () => {
      clearTimeout(blastTimer);
      clearInterval(resetTimer);
    };
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Swaras (Vowels) - Left Side in 4 rows */}
      <div className="absolute left-4 top-1/2 -translate-y-1/2 flex flex-col gap-3 opacity-50">
        {swaras.map((row, rowIndex) => (
          <div key={rowIndex} className="flex gap-4">
            {row.map((letter, colIndex) => {
              const blastX = -200 - Math.random() * 200;
              const blastY = (rowIndex - swaras.length / 2) * 80;

              return (
                <span
                  key={`swara-${rowIndex}-${colIndex}`}
                  className={`text-yellow-300 font-bold transition-all duration-100 ${
                    isBlasting ? 'animate-blast-continuous' : 'animate-dance'
                  }`}
                  style={{
                    fontSize: '72px',
                    '--blast-x': `${blastX}px`,
                    '--blast-y': `${blastY}px`,
                    animationDelay: `${(rowIndex * 0.15) + (colIndex * 0.1)}s`,
                    textShadow: '0 0 40px rgba(250, 204, 21, 0.9)',
                  } as React.CSSProperties}
                >
                  {letter}
                </span>
              );
            })}
          </div>
        ))}
      </div>

      {/* Vyanjanas (Consonants) - Right Side */}
      <div className="absolute right-4 top-1/2 -translate-y-1/2 flex flex-col items-end gap-2 opacity-50">
        {vyanjanas.map((row, rowIndex) => (
          <div key={rowIndex} className="flex gap-3 justify-end">
            {row.map((letter, letterIndex) => {
              const blastX = 200 + Math.random() * 250;
              const blastY = (rowIndex - vyanjanas.length / 2) * 80;

              return (
                <span
                  key={`vyanjana-${rowIndex}-${letterIndex}`}
                  className={`text-yellow-300 font-bold transition-all duration-100 ${
                    isBlasting ? 'animate-blast-continuous' : 'animate-dance'
                  }`}
                  style={{
                    fontSize: '56px',
                    '--blast-x': `${blastX}px`,
                    '--blast-y': `${blastY}px`,
                    animationDelay: `${(rowIndex * 0.12) + (letterIndex * 0.08)}s`,
                    textShadow: '0 0 40px rgba(250, 204, 21, 0.9)',
                  } as React.CSSProperties}
                >
                  {letter}
                </span>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
