/**
 * Hero Section Component
 * Features a bold headline with gamer-themed copy and CTA
 * Implements Neo-Brutalism design with high contrast and hard shadows
 */

'use client';

import { Gamepad2, Zap } from 'lucide-react';
import Image from 'next/image';

interface HeroProps {
  onOrderClick: () => void;
}

export default function Hero({ onOrderClick }: HeroProps) {
  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background"
      aria-label="Hero section"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1513104890138-7c749659a591?w=1920&h=1080&fit=crop&q=80"
          alt="Delicious pizza background"
          fill
          className="object-cover opacity-20"
          priority
        />
      </div>

      {/* Background Pattern Overlay */}
      <div className="absolute inset-0 z-0 bg-pattern-dots opacity-10" aria-hidden="true" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center">
          {/* Icon Badge */}
          <div className="inline-flex items-center gap-2 bg-secondary text-black px-6 py-3 border-4 border-black neo-shadow-sm mb-8 animate-pulse-glow">
            <Gamepad2 className="w-6 h-6" aria-hidden="true" />
            <span className="font-bold text-lg uppercase tracking-tight">
              Gamer Fuel HQ
            </span>
          </div>

          {/* Main Headline */}
          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black uppercase mb-6 leading-none">
            <span className="block text-foreground">Level Up Your</span>
            <span className="block text-primary mt-2">Dinner</span>
            <span className="block text-foreground mt-2 text-4xl sm:text-5xl md:text-6xl">
              Zero Lag, Max Taste
            </span>
          </h1>

          {/* Subheadline */}
          <p className="text-xl sm:text-2xl md:text-3xl font-bold text-foreground max-w-3xl mx-auto mb-12">
            Buff your hunger with <span className="text-foreground">quest-worthy pizza</span>
            {' '}delivered faster than your respawn timer
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button
              onClick={onOrderClick}
              className="group inline-flex items-center gap-3 bg-primary text-white px-8 py-5 border-4 border-black neo-shadow font-black text-xl uppercase tracking-tight neo-hover focus:outline-none focus:ring-4 focus:ring-primary focus:ring-offset-4 focus:ring-offset-background"
              aria-label="Order now and start your quest"
            >
              <Zap className="w-6 h-6 group-hover:rotate-12 transition-transform" aria-hidden="true" />
              Order Now
            </button>

            <a
              href="#menu"
              className="inline-flex items-center gap-3 bg-background text-foreground px-8 py-5 border-4 border-black neo-shadow font-black text-xl uppercase tracking-tight neo-hover focus:outline-none focus:ring-4 focus:ring-foreground focus:ring-offset-4 focus:ring-offset-background"
              aria-label="View our menu"
            >
              View Loot
            </a>
          </div>

          {/* Quick Stats */}
          <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <div className="bg-accent border-4 border-black neo-shadow-sm p-6 animate-float">
              <div className="text-4xl font-black text-foreground">30min</div>
              <div className="text-sm font-bold uppercase text-foreground mt-2">
                Max Delivery Time
              </div>
            </div>
            <div className="bg-secondary border-4 border-black neo-shadow-sm p-6 animate-float-delayed">
              <div className="text-4xl font-black text-foreground">24/7</div>
              <div className="text-sm font-bold uppercase text-foreground mt-2">
                Gaming Hours
              </div>
            </div>
            <div className="bg-primary border-4 border-black neo-shadow-sm p-6 animate-float-delayed-2">
              <div className="text-4xl font-black text-white">GG</div>
              <div className="text-sm font-bold uppercase text-white mt-2">
                Taste Guarantee
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
