/**
 * Marquee Component
 * Scrolling text banner with gamer-themed claims
 * Features continuous loop animation
 */

'use client';

interface MarqueeProps {
  text?: string;
}

export default function Marquee({ text }: MarqueeProps = {}) {
  const defaultClaims = [
    '🎮 NO LAG DELIVERY',
    '🍕 MAX TASTE',
    '⚡ 30 MIN OR FREE',
    '🔥 BUFF YOUR HUNGER',
    '🎯 GG GUARANTEED',
    '💪 QUEST FUEL FOR CHAMPIONS',
    '🚀 ZERO GREASE TECH',
    '🏆 BY GAMERS FOR GAMERS',
  ];

  // If custom text is provided, use it; otherwise use default claims
  const claims = text ? [text] : defaultClaims;

  // Duplicate the array for seamless loop (need more duplicates for single text)
  const duplicatedClaims = text
    ? Array(12).fill(text) // 12 repetitions for single text to fill screen
    : [...claims, ...claims];

  return (
    <section className="relative overflow-hidden bg-foreground border-y-4 border-secondary py-4">
      <div className="flex animate-marquee whitespace-nowrap">
        {duplicatedClaims.map((claim, index) => (
          <span
            key={index}
            className="mx-8 text-2xl sm:text-3xl md:text-4xl font-black uppercase text-secondary inline-flex items-center"
          >
            {claim}
            <span className="mx-8 text-primary" aria-hidden="true">
              ★
            </span>
          </span>
        ))}
      </div>

      <style jsx>{`
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        .animate-marquee {
          animation: marquee 30s linear infinite;
        }

        .animate-marquee:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
}
