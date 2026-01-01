/**
 * Order CTA Component
 * Large, prominent call-to-action section for ordering
 * Features bold Neo-Brutalism design and urgency messaging
 */

'use client';

import { ShoppingCart, Clock, MapPin } from 'lucide-react';
import Image from 'next/image';

interface OrderCTAProps {
  onOrderClick: () => void;
}

export default function OrderCTA({ onOrderClick }: OrderCTAProps) {
  return (
    <section
      id="order"
      className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden"
      aria-labelledby="order-heading"
    >
      {/* Background */}
      <div className="absolute inset-0 z-0 bg-foreground">
        <Image
          src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=1920&h=1080&fit=crop&q=80"
          alt="Gaming setup with pizza"
          fill
          className="object-cover opacity-10"
        />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto">
        {/* Main CTA Card */}
        <div className="bg-primary border-4 border-black neo-shadow-lg p-8 sm:p-12">
          <div className="text-center">
            <h2
              id="order-heading"
              className="text-4xl sm:text-5xl md:text-6xl font-black uppercase text-white mb-6"
            >
              Game Time = Dinner Time
            </h2>
            <p className="text-xl sm:text-2xl font-bold text-white mb-8 max-w-2xl mx-auto">
              Order now and get your quest food delivered while you're still in the lobby
            </p>

            {/* Order Steps */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
              <div className="bg-white border-4 border-black neo-shadow-sm p-6">
                <div className="bg-secondary text-black w-12 h-12 rounded-full flex items-center justify-center border-4 border-black mx-auto mb-4 font-black text-xl">
                  1
                </div>
                <MapPin className="w-8 h-8 mx-auto mb-3 text-foreground" aria-hidden="true" />
                <h3 className="font-black uppercase text-sm mb-2 text-foreground">
                  Enter Location
                </h3>
                <p className="text-sm text-foreground">
                  Drop your coordinates
                </p>
              </div>

              <div className="bg-white border-4 border-black neo-shadow-sm p-6">
                <div className="bg-accent text-black w-12 h-12 rounded-full flex items-center justify-center border-4 border-black mx-auto mb-4 font-black text-xl">
                  2
                </div>
                <ShoppingCart className="w-8 h-8 mx-auto mb-3 text-foreground" aria-hidden="true" />
                <h3 className="font-black uppercase text-sm mb-2 text-foreground">
                  Pick Your Loot
                </h3>
                <p className="text-sm text-foreground">
                  Choose your loadout
                </p>
              </div>

              <div className="bg-white border-4 border-black neo-shadow-sm p-6">
                <div className="bg-primary text-white w-12 h-12 rounded-full flex items-center justify-center border-4 border-black mx-auto mb-4 font-black text-xl">
                  3
                </div>
                <Clock className="w-8 h-8 mx-auto mb-3 text-foreground" aria-hidden="true" />
                <h3 className="font-black uppercase text-sm mb-2 text-foreground">
                  Quick Delivery
                </h3>
                <p className="text-sm text-foreground">
                  30 min or it's free
                </p>
              </div>
            </div>

            {/* Main Order Button */}
            <button
              onClick={onOrderClick}
              className="inline-flex items-center gap-4 bg-secondary text-black px-10 py-6 border-4 border-black neo-shadow-lg font-black text-2xl uppercase tracking-tight neo-hover mb-6 focus:outline-none focus:ring-4 focus:ring-secondary focus:ring-offset-4 focus:ring-offset-primary"
              aria-label="Start your order now"
            >
              <ShoppingCart className="w-8 h-8" aria-hidden="true" />
              Order Now
            </button>

            <p className="text-white font-bold text-lg">
              Quick 3-step order process - No payment required
            </p>

            {/* Delivery Info */}
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center items-center text-white">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-secondary rounded-full animate-pulse" aria-hidden="true" />
                <span className="font-bold">
                  Open 24/7 - Always online
                </span>
              </div>
              <div className="hidden sm:block text-white">|</div>
              <div className="font-bold">
                Free delivery on orders over €15
              </div>
            </div>
          </div>
        </div>

        {/* Trust Badges */}
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <div className="bg-background border-4 border-black neo-shadow-sm px-6 py-3 font-black uppercase text-sm">
            🔒 Secure Payment
          </div>
          <div className="bg-background border-4 border-black neo-shadow-sm px-6 py-3 font-black uppercase text-sm">
            ⚡ Instant Confirmation
          </div>
          <div className="bg-background border-4 border-black neo-shadow-sm px-6 py-3 font-black uppercase text-sm">
            ✅ Satisfaction Guaranteed
          </div>
        </div>
      </div>
    </section>
  );
}
