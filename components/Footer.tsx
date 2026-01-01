/**
 * Footer Component
 * Site footer with navigation, social links, and legal info
 * Maintains Neo-Brutalism aesthetic
 */

import { Instagram, Twitter, Twitch, Youtube, Gamepad2 } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-foreground text-background py-12 px-4 sm:px-6 lg:px-8 border-t-4 border-black">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Gamepad2 className="w-8 h-8 text-secondary" aria-hidden="true" />
              <span className="text-2xl font-black uppercase text-background">
                Pixel & Pizza
              </span>
            </div>
            <p className="text-background font-bold mb-4">
              Quest food for champions.<br />
              Made by gamers, for gamers.
            </p>
            <div className="flex gap-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-primary p-3 border-4 border-black neo-shadow-sm neo-hover focus:outline-none focus:ring-4 focus:ring-primary"
                aria-label="Follow us on Instagram"
              >
                <Instagram className="w-5 h-5 text-white" aria-hidden="true" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-secondary p-3 border-4 border-black neo-shadow-sm neo-hover focus:outline-none focus:ring-4 focus:ring-secondary"
                aria-label="Follow us on Twitter"
              >
                <Twitter className="w-5 h-5 text-black" aria-hidden="true" />
              </a>
              <a
                href="https://twitch.tv"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-accent p-3 border-4 border-black neo-shadow-sm neo-hover focus:outline-none focus:ring-4 focus:ring-accent"
                aria-label="Watch us on Twitch"
              >
                <Twitch className="w-5 h-5 text-black" aria-hidden="true" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-background p-3 border-4 border-black neo-shadow-sm neo-hover focus:outline-none focus:ring-4 focus:ring-background"
                aria-label="Subscribe on YouTube"
              >
                <Youtube className="w-5 h-5 text-black" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-black uppercase mb-4 text-background">
              Quick Links
            </h3>
            <nav aria-label="Footer navigation">
              <ul className="space-y-2">
                <li>
                  <a
                    href="#menu"
                    className="text-background font-bold hover:text-secondary transition-colors focus:outline-none focus:underline"
                  >
                    Menu
                  </a>
                </li>
                <li>
                  <a
                    href="#order"
                    className="text-background font-bold hover:text-secondary transition-colors focus:outline-none focus:underline"
                  >
                    Order Now
                  </a>
                </li>
                <li>
                  <a
                    href="#locations"
                    className="text-background font-bold hover:text-secondary transition-colors focus:outline-none focus:underline"
                  >
                    Locations
                  </a>
                </li>
                <li>
                  <a
                    href="#about"
                    className="text-background font-bold hover:text-secondary transition-colors focus:outline-none focus:underline"
                  >
                    About Us
                  </a>
                </li>
              </ul>
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xl font-black uppercase mb-4 text-background">
              Contact
            </h3>
            <address className="not-italic text-background font-bold space-y-2">
              <p>Gamer Street 42</p>
              <p>10115 Berlin, Germany</p>
              <p className="mt-4">
                Phone:{' '}
                <a
                  href="tel:+491234567890"
                  className="hover:text-secondary transition-colors focus:outline-none focus:underline"
                >
                  +49 123 456 7890
                </a>
              </p>
              <p>
                Email:{' '}
                <a
                  href="mailto:support@pixelandpizza.com"
                  className="hover:text-secondary transition-colors focus:outline-none focus:underline"
                >
                  support@pixelandpizza.com
                </a>
              </p>
            </address>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t-4 border-background pt-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-background font-bold text-sm">
            © {currentYear} Pixel & Pizza. All rights reserved. GG WP.
          </p>
          <div className="flex gap-4 text-sm font-bold">
            <a
              href="#privacy"
              className="text-background hover:text-secondary transition-colors focus:outline-none focus:underline"
            >
              Privacy Policy
            </a>
            <span className="text-background">|</span>
            <a
              href="#terms"
              className="text-background hover:text-secondary transition-colors focus:outline-none focus:underline"
            >
              Terms of Service
            </a>
            <span className="text-background">|</span>
            <a
              href="#imprint"
              className="text-background hover:text-secondary transition-colors focus:outline-none focus:underline"
            >
              Imprint
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
