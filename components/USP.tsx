/**
 * USP (Unique Selling Points) Component
 * Highlights gamer-focused benefits with icons and copy
 * Uses Neo-Brutalism card design for visual impact
 */

'use client';

import { Timer, Droplet, Headphones, Shield } from 'lucide-react';

interface USPProps {
  onOrderClick: () => void;
}

interface USPItem {
  id: string;
  icon: React.ReactNode;
  title: string;
  description: string;
  bgColor: string;
  iconColor: string;
}

const benefits: USPItem[] = [
  {
    id: 'fast-delivery',
    icon: <Timer className="w-10 h-10" aria-hidden="true" />,
    title: 'No-Lag Delivery',
    description: 'Food arrives faster than your queue time. Track in real-time like a mini-map.',
    bgColor: 'bg-primary',
    iconColor: 'text-white',
  },
  {
    id: 'clean-hands',
    icon: <Droplet className="w-10 h-10" aria-hidden="true" />,
    title: 'Anti-Grease Tech',
    description: 'Special dough formula = zero greasy fingers. Keep your controller clean, your KDA high.',
    bgColor: 'bg-secondary',
    iconColor: 'text-black',
  },
  {
    id: 'quiet-packaging',
    icon: <Headphones className="w-10 h-10" aria-hidden="true" />,
    title: 'Stealth Mode Delivery',
    description: 'Silent packaging. No loud knocking. We know you\'re in a clutch moment.',
    bgColor: 'bg-accent',
    iconColor: 'text-black',
  },
  {
    id: 'gg-guarantee',
    icon: <Shield className="w-10 h-10" aria-hidden="true" />,
    title: 'GG Guarantee',
    description: 'Not satisfied? We\'ll remake it or refund it. No questions, no toxicity.',
    bgColor: 'bg-foreground',
    iconColor: 'text-secondary',
  },
];

export default function USP({ onOrderClick }: USPProps) {
  return (
    <section
      className="relative py-20 px-4 sm:px-6 lg:px-8 bg-background overflow-hidden"
      aria-labelledby="usp-heading"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-pattern-grid opacity-5" aria-hidden="true" />
      <div className="relative max-w-7xl mx-auto z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2
            id="usp-heading"
            className="text-4xl sm:text-5xl md:text-6xl font-black uppercase mb-4"
          >
            <span className="text-foreground">Why</span>{' '}
            <span className="text-secondary">Pixel & Pizza</span>
            <span className="text-foreground">?</span>
          </h2>
          <p className="text-xl sm:text-2xl font-bold text-foreground max-w-2xl mx-auto">
            Built by gamers, for gamers
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((benefit) => (
            <article
              key={benefit.id}
              className="bg-white border-4 border-black neo-shadow neo-hover p-6 flex flex-col items-start"
              aria-label={benefit.title}
            >
              {/* Icon */}
              <div
                className={`${benefit.bgColor} ${benefit.iconColor} p-4 border-4 ${benefit.bgColor === 'bg-foreground' ? 'border-secondary' : 'border-black'} neo-shadow-sm mb-4`}
              >
                {benefit.icon}
              </div>

              {/* Title */}
              <h3 className="text-xl font-black uppercase mb-3 text-foreground">
                {benefit.title}
              </h3>

              {/* Description */}
              <p className="text-base text-foreground leading-relaxed">
                {benefit.description}
              </p>
            </article>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <div className="bg-primary border-4 border-black neo-shadow-lg inline-block p-8 max-w-3xl">
            <p className="text-2xl sm:text-3xl font-black text-white uppercase mb-4">
              Ready to Respawn Your Hunger?
            </p>
            <p className="text-lg text-white font-bold mb-6">
              Join 10,000+ gamers who trust Pixel & Pizza for their quest fuel
            </p>
            <button
              onClick={onOrderClick}
              className="inline-block bg-secondary text-black px-8 py-4 border-4 border-black neo-shadow-sm font-black text-xl uppercase tracking-tight neo-hover focus:outline-none focus:ring-4 focus:ring-secondary focus:ring-offset-4 focus:ring-offset-primary"
              aria-label="Start your order now"
            >
              Start Your Quest
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
