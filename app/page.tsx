'use client';

import { useState } from 'react';
import Hero from '@/components/Hero';
import Marquee from '@/components/Marquee';
import MenuHighlights from '@/components/MenuHighlights';
import USP from '@/components/USP';
import AboutUs from '@/components/AboutUs';
import Locations from '@/components/Locations';
import OrderCTA from '@/components/OrderCTA';
import Footer from '@/components/Footer';
import CartSidebar from '@/components/CartSidebar';
import OrderModal from '@/components/OrderModal';

export default function Home() {
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);

  const handleOrderClick = () => {
    setIsOrderModalOpen(true);
  };

  return (
    <>
      <Hero onOrderClick={handleOrderClick} />
      <Marquee />
      <MenuHighlights />
      <USP onOrderClick={handleOrderClick} />
      <AboutUs />
      <Locations />
      <Marquee text="GAME TIME = DINNER TIME" />
      <OrderCTA onOrderClick={handleOrderClick} />
      <Footer />

      {/* Global Cart Sidebar */}
      <CartSidebar onCheckout={() => setIsOrderModalOpen(true)} />

      {/* Global Order Modal */}
      <OrderModal isOpen={isOrderModalOpen} onClose={() => setIsOrderModalOpen(false)} />
    </>
  );
}
