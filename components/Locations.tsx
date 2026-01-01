/**
 * Locations Component
 * Shows available pickup/delivery locations
 * Features Neo-Brutalism card design with gamer-themed copy
 */

'use client';

import { MapPin, Clock, Phone } from 'lucide-react';

interface Location {
  id: string;
  name: string;
  address: string;
  city: string;
  phone: string;
  hours: string;
  deliveryZone: string;
}

const locations: Location[] = [
  {
    id: 'berlin-mitte',
    name: 'Pixel & Pizza HQ',
    address: 'Gamer Street 42',
    city: '10115 Berlin Mitte',
    phone: '+49 123 456 7890',
    hours: '24/7 - Always Online',
    deliveryZone: 'Mitte, Prenzlauer Berg, Kreuzberg',
  },
  {
    id: 'berlin-neukolln',
    name: 'Pixel & Pizza South',
    address: 'Respawn Avenue 88',
    city: '12051 Berlin Neukölln',
    phone: '+49 123 456 7891',
    hours: '24/7 - Always Online',
    deliveryZone: 'Neukölln, Tempelhof, Treptow',
  },
  {
    id: 'berlin-charlottenburg',
    name: 'Pixel & Pizza West',
    address: 'Checkpoint Charlie Str. 13',
    city: '10625 Berlin Charlottenburg',
    phone: '+49 123 456 7892',
    hours: '24/7 - Always Online',
    deliveryZone: 'Charlottenburg, Wilmersdorf, Schöneberg',
  },
];

export default function Locations() {
  return (
    <section
      id="locations"
      className="relative py-20 px-4 sm:px-6 lg:px-8 bg-background overflow-hidden"
      aria-labelledby="locations-heading"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-pattern-diagonal opacity-3" aria-hidden="true" />
      <div className="relative max-w-7xl mx-auto z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2
            id="locations-heading"
            className="text-4xl sm:text-5xl md:text-6xl font-black uppercase mb-4"
          >
            <span className="text-foreground">Our</span>{' '}
            <span className="text-primary">Spawn Points</span>
          </h2>
          <p className="text-xl sm:text-2xl font-bold text-foreground max-w-2xl mx-auto">
            Three locations across Berlin - Find your nearest base
          </p>
        </div>

        {/* Locations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {locations.map((location) => (
            <article
              key={location.id}
              className="bg-white border-4 border-black neo-shadow neo-hover p-6 flex flex-col"
              aria-label={`${location.name} location`}
            >
              {/* Location Name */}
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-primary p-3 border-4 border-black neo-shadow-sm">
                  <MapPin className="w-6 h-6 text-white" aria-hidden="true" />
                </div>
                <h3 className="text-2xl font-black uppercase text-foreground">
                  {location.name}
                </h3>
              </div>

              {/* Address */}
              <div className="mb-4">
                <p className="font-bold text-foreground">{location.address}</p>
                <p className="font-bold text-foreground">{location.city}</p>
              </div>

              {/* Hours */}
              <div className="flex items-start gap-2 mb-3">
                <Clock className="w-5 h-5 text-primary mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-black text-sm uppercase text-foreground">Hours</p>
                  <p className="text-secondary font-bold">{location.hours}</p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-2 mb-4">
                <Phone className="w-5 h-5 text-primary mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-black text-sm uppercase text-foreground">Phone</p>
                  <a
                    href={`tel:${location.phone}`}
                    className="text-foreground font-bold hover:text-primary transition-colors focus:outline-none focus:underline"
                  >
                    {location.phone}
                  </a>
                </div>
              </div>

              {/* Delivery Zone */}
              <div className="mt-auto pt-4 border-t-4 border-black">
                <p className="font-black text-sm uppercase text-foreground mb-2">
                  Delivery Zone
                </p>
                <p className="text-sm text-foreground font-bold">
                  {location.deliveryZone}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom Note */}
        <div className="mt-12 text-center">
          <div className="bg-secondary border-4 border-black neo-shadow inline-block px-8 py-4">
            <p className="font-black text-lg text-foreground">
              🚀 Free delivery on orders over €15 | 30 min or it's free!
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
