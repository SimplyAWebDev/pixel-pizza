/**
 * Menu Highlights Component
 * Showcases all 6 signature pizzas with gamer-themed names and descriptions
 * Features Neo-Brutalism card design with hover effects
 */

'use client';

import { Flame, Trophy, Star, Zap, Target, Pizza } from 'lucide-react';
import Image from 'next/image';
import { useCart } from '@/contexts/CartContext';

interface PizzaItem {
  id: string;
  name: string;
  tagline: string;
  description: string;
  price: string;
  image: string;
  icon: React.ReactNode;
  bgColor: string;
  textColor: string;
}

const pizzas: PizzaItem[] = [
  {
    id: 'overclocker',
    name: 'The Overclocker',
    tagline: 'Max Performance Build',
    description: 'Triple pepperoni, jalapeños, hot sauce drizzle. For those who play on max settings.',
    price: '€14.99',
    image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=800&h=600&fit=crop&q=80',
    icon: <Flame className="w-8 h-8" aria-hidden="true" />,
    bgColor: 'bg-primary',
    textColor: 'text-white',
  },
  {
    id: 'lootbox',
    name: 'Lootbox Special',
    tagline: 'Random Drop, Always Legendary',
    description: 'Chef\'s choice toppings. Every slice is a surprise. Never disappoints.',
    price: '€12.99',
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=800&h=600&fit=crop&q=80',
    icon: <Trophy className="w-8 h-8" aria-hidden="true" />,
    bgColor: 'bg-accent',
    textColor: 'text-black',
  },
  {
    id: 'hp-refill',
    name: 'HP-Refill Veggie',
    tagline: 'Health Boost +50',
    description: 'Fresh veggies, pesto, mozzarella. Restore your health bar the tasty way.',
    price: '€13.49',
    image: 'https://images.unsplash.com/photo-1511689660979-10d2b1aada49?w=800&h=600&fit=crop&q=80',
    icon: <Star className="w-8 h-8" aria-hidden="true" />,
    bgColor: 'bg-secondary',
    textColor: 'text-black',
  },
  {
    id: 'margherita',
    name: 'Classic Margherita',
    tagline: 'The OG',
    description: 'Simple, clean, effective. Like a well-optimized build. Tomato, mozzarella, basil.',
    price: '€9.99',
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=800&h=600&fit=crop&q=80',
    icon: <Pizza className="w-8 h-8" aria-hidden="true" />,
    bgColor: 'bg-foreground',
    textColor: 'text-secondary',
  },
  {
    id: 'pepperoni',
    name: 'Pepperoni Power',
    tagline: 'Classic DPS',
    description: 'Maximum damage output. Loaded with premium pepperoni. The main carry.',
    price: '€11.99',
    image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=800&h=600&fit=crop&q=80',
    icon: <Zap className="w-8 h-8" aria-hidden="true" />,
    bgColor: 'bg-accent',
    textColor: 'text-black',
  },
  {
    id: 'quattro',
    name: 'Quattro Formaggi',
    tagline: '4x Cheese Stack',
    description: 'Four legendary cheeses. Like stacking buffs. Gorgonzola, mozzarella, parmesan, fontina.',
    price: '€13.99',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800&h=600&fit=crop&q=80',
    icon: <Target className="w-8 h-8" aria-hidden="true" />,
    bgColor: 'bg-primary',
    textColor: 'text-white',
  },
];

export default function MenuHighlights() {
  const { addItem } = useCart();

  const handleAddToCart = (pizza: PizzaItem) => {
    addItem({
      id: pizza.id,
      name: pizza.name,
      price: parseFloat(pizza.price.replace('€', '')),
      tagline: pizza.tagline,
    });
  };

  return (
    <section
      id="menu"
      className="relative py-20 px-4 sm:px-6 lg:px-8 bg-background overflow-hidden"
      aria-labelledby="menu-heading"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-pattern-dots opacity-3" aria-hidden="true" />
      <div className="relative max-w-7xl mx-auto z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2
            id="menu-heading"
            className="text-4xl sm:text-5xl md:text-6xl font-black uppercase mb-4"
          >
            <span className="text-foreground">Epic</span>{' '}
            <span className="text-primary">Loot</span>
          </h2>
          <p className="text-xl sm:text-2xl font-bold text-foreground max-w-2xl mx-auto">
            Legendary pizzas forged for champions
          </p>
        </div>

        {/* Pizza Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {pizzas.map((pizza) => (
            <article
              key={pizza.id}
              className="border-4 border-black neo-shadow neo-hover bg-white overflow-hidden flex flex-col"
              aria-label={`${pizza.name} pizza`}
            >
              {/* Image */}
              <div className="relative h-64 w-full overflow-hidden border-b-4 border-black">
                <Image
                  src={pizza.image}
                  alt={`${pizza.name} pizza`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              </div>

              {/* Content */}
              <div className="p-6 flex-1 flex flex-col">
                {/* Icon Badge */}
                <div
                  className={`inline-flex items-center justify-center w-16 h-16 ${pizza.bgColor} ${pizza.textColor} border-4 ${pizza.bgColor === 'bg-foreground' ? 'border-secondary' : 'border-black'} neo-shadow-sm mb-4`}
                  aria-hidden="true"
                >
                  {pizza.icon}
                </div>

                {/* Title */}
                <h3 className="text-2xl sm:text-3xl font-black uppercase mb-2 text-foreground">
                  {pizza.name}
                </h3>

                {/* Tagline */}
                <p className="text-sm font-bold uppercase text-primary mb-3 tracking-wide">
                  {pizza.tagline}
                </p>

                {/* Description */}
                <p className="text-base text-foreground mb-6 flex-1">
                  {pizza.description}
                </p>

                {/* Price & CTA */}
                <div className="flex items-center justify-between mt-auto">
                  <span className="text-3xl font-black text-foreground">
                    {pizza.price}
                  </span>
                  <button
                    onClick={() => handleAddToCart(pizza)}
                    className={`${pizza.bgColor} ${pizza.textColor} px-6 py-3 border-4 ${pizza.bgColor === 'bg-foreground' ? 'border-secondary' : 'border-black'} neo-shadow-sm font-black uppercase text-sm neo-hover focus:outline-none focus:ring-4 focus:ring-offset-2`}
                    aria-label={`Add ${pizza.name} to cart`}
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
