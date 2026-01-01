/**
 * About Us Component
 * Tells the story and mission of Pixel & Pizza
 * Features Neo-Brutalism design with gamer culture references
 */

'use client';

import { Gamepad2, Heart, Users, Zap } from 'lucide-react';
import Image from 'next/image';

export default function AboutUs() {
  return (
    <section
      id="about"
      className="relative py-20 px-4 sm:px-6 lg:px-8 bg-background overflow-hidden"
      aria-labelledby="about-heading"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-pattern-dots opacity-5" aria-hidden="true" />
      <div className="relative max-w-7xl mx-auto z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2
            id="about-heading"
            className="text-4xl sm:text-5xl md:text-6xl font-black uppercase mb-4"
          >
            <span className="text-foreground">Our</span>{' '}
            <span className="text-secondary">Origin Story</span>
          </h2>
          <p className="text-xl sm:text-2xl font-bold text-foreground max-w-2xl mx-auto">
            From gamers, for gamers - Since 2020
          </p>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Story */}
          <div className="space-y-6">
            <div className="bg-primary border-4 border-black neo-shadow p-8">
              <div className="flex items-center gap-3 mb-4">
                <Gamepad2 className="w-8 h-8 text-white" aria-hidden="true" />
                <h3 className="text-3xl font-black uppercase text-white">
                  The Quest Begins
                </h3>
              </div>
              <p className="text-white font-bold text-lg leading-relaxed">
                It started in a Berlin gaming cafe in 2020. Three friends, mid-ranked match,
                hungry AF. Every delivery place either took forever or made our controllers
                greasy. We said: "GG, we'll do it ourselves."
              </p>
            </div>

            <div className="bg-white border-4 border-black neo-shadow p-8">
              <div className="flex items-center gap-3 mb-4">
                <Heart className="w-8 h-8 text-primary" aria-hidden="true" />
                <h3 className="text-3xl font-black uppercase text-foreground">
                  The Mission
                </h3>
              </div>
              <p className="text-foreground font-bold text-lg leading-relaxed">
                Create the ultimate gamer fuel. Pizza that arrives faster than queue times,
                doesn't mess up your setup, and actually tastes legendary. No compromises.
                No corporate BS. Just good food for good people.
              </p>
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="relative h-full min-h-[400px] border-4 border-black neo-shadow overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800&h=800&fit=crop&q=80"
                alt="Pixel & Pizza team preparing fresh pizzas"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>

        {/* Values Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-accent border-4 border-black neo-shadow p-6 text-center">
            <Zap className="w-12 h-12 mx-auto mb-4 text-black" aria-hidden="true" />
            <h4 className="font-black text-xl uppercase text-foreground mb-2">
              Speed
            </h4>
            <p className="text-foreground font-bold">
              30 min max. We respect your time like we respect a good KDA.
            </p>
          </div>

          <div className="bg-secondary border-4 border-black neo-shadow p-6 text-center">
            <Heart className="w-12 h-12 mx-auto mb-4 text-black" aria-hidden="true" />
            <h4 className="font-black text-xl uppercase text-foreground mb-2">
              Quality
            </h4>
            <p className="text-foreground font-bold">
              Fresh ingredients, handmade dough. No shortcuts. No pay-to-win.
            </p>
          </div>

          <div className="bg-primary border-4 border-black neo-shadow p-6 text-center">
            <Users className="w-12 h-12 mx-auto mb-4 text-white" aria-hidden="true" />
            <h4 className="font-black text-xl uppercase text-white mb-2">
              Community
            </h4>
            <p className="text-white font-bold">
              We sponsor local esports teams and host LAN parties.
            </p>
          </div>

          <div className="bg-foreground border-4 border-secondary neo-shadow p-6 text-center">
            <Gamepad2 className="w-12 h-12 mx-auto mb-4 text-secondary" aria-hidden="true" />
            <h4 className="font-black text-xl uppercase text-secondary mb-2">
              Culture
            </h4>
            <p className="text-secondary font-bold">
              Made by gamers who actually understand the grind.
            </p>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <div className="bg-white border-4 border-black neo-shadow-lg inline-block p-8 max-w-3xl">
            <p className="text-3xl sm:text-4xl font-black text-foreground uppercase mb-4">
              Join the Guild
            </p>
            <p className="text-lg text-foreground font-bold mb-6">
              Follow us on social media for exclusive drops, tournament sponsorships, and
              behind-the-scenes content.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="https://twitch.tv"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-primary text-white px-6 py-3 border-4 border-black neo-shadow-sm font-black uppercase hover:translate-x-[-2px] hover:translate-y-[-2px] transition-transform focus:outline-none focus:ring-4 focus:ring-primary"
              >
                Twitch
              </a>
              <a
                href="https://discord.com"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-secondary text-black px-6 py-3 border-4 border-black neo-shadow-sm font-black uppercase hover:translate-x-[-2px] hover:translate-y-[-2px] transition-transform focus:outline-none focus:ring-4 focus:ring-secondary"
              >
                Discord
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-accent text-black px-6 py-3 border-4 border-black neo-shadow-sm font-black uppercase hover:translate-x-[-2px] hover:translate-y-[-2px] transition-transform focus:outline-none focus:ring-4 focus:ring-accent"
              >
                Instagram
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
