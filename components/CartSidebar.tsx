/**
 * Cart Sidebar Component
 * Displays shopping cart items with quantity controls
 * Slides in from the right side when opened
 */

'use client';

import { X, Minus, Plus, ShoppingCart, Trash2 } from 'lucide-react';
import { useCart } from '@/contexts/CartContext';

interface CartSidebarProps {
  onCheckout: () => void;
}

export default function CartSidebar({ onCheckout }: CartSidebarProps) {
  const {
    items,
    isCartOpen,
    closeCart,
    updateQuantity,
    removeItem,
    getTotalPrice,
    getTotalItems,
  } = useCart();

  if (!isCartOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 z-40 transition-opacity"
        style={{
          backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)), url(https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=1920&h=1080&fit=crop&q=80)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
        onClick={closeCart}
        aria-hidden="true"
      />

      {/* Sidebar */}
      <div className="fixed right-0 top-0 h-full w-full sm:w-96 bg-background border-l-4 border-black z-50 flex flex-col shadow-2xl">
        {/* Header */}
        <div className="bg-primary border-b-4 border-black p-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <ShoppingCart className="w-6 h-6 text-white" aria-hidden="true" />
            <h2 className="text-2xl font-black uppercase text-white">
              Your Cart
            </h2>
            {getTotalItems() > 0 && (
              <span className="bg-secondary text-black px-3 py-1 rounded-full font-black text-sm border-2 border-black">
                {getTotalItems()}
              </span>
            )}
          </div>
          <button
            onClick={closeCart}
            className="bg-black text-white p-2 border-4 border-secondary neo-shadow-sm hover:bg-foreground transition-colors focus:outline-none focus:ring-4 focus:ring-secondary"
            aria-label="Close cart"
          >
            <X className="w-6 h-6" aria-hidden="true" />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-6">
          {items.length === 0 ? (
            <div className="text-center py-12">
              <ShoppingCart className="w-16 h-16 mx-auto mb-4 text-gray-400" aria-hidden="true" />
              <p className="text-xl font-black uppercase text-foreground mb-2">
                Cart is Empty
              </p>
              <p className="text-foreground font-bold">
                Add some legendary pizzas to get started!
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="border-4 border-black neo-shadow-sm bg-white p-4"
                >
                  <div className="flex justify-between items-start mb-3">
                    <div className="flex-1">
                      <h3 className="font-black text-lg text-foreground">
                        {item.name}
                      </h3>
                      <p className="text-sm text-primary font-bold">
                        {item.tagline}
                      </p>
                    </div>
                    <button
                      onClick={() => removeItem(item.id)}
                      className="bg-primary text-white p-2 border-2 border-black hover:bg-foreground transition-colors focus:outline-none focus:ring-2 focus:ring-primary"
                      aria-label={`Remove ${item.name} from cart`}
                    >
                      <Trash2 className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>

                  <div className="flex items-center justify-between">
                    {/* Quantity Controls */}
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="bg-foreground text-white w-8 h-8 border-2 border-secondary font-black text-lg hover:bg-primary transition-colors focus:outline-none focus:ring-2 focus:ring-secondary"
                        aria-label={`Decrease ${item.name} quantity`}
                      >
                        <Minus className="w-4 h-4 mx-auto" aria-hidden="true" />
                      </button>
                      <span className="font-black text-xl w-8 text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="bg-secondary text-black w-8 h-8 border-2 border-black font-black text-lg hover:bg-primary hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-secondary"
                        aria-label={`Increase ${item.name} quantity`}
                      >
                        <Plus className="w-4 h-4 mx-auto" aria-hidden="true" />
                      </button>
                    </div>

                    {/* Item Total */}
                    <div className="text-right">
                      <p className="text-sm text-foreground font-bold">
                        €{item.price.toFixed(2)} each
                      </p>
                      <p className="text-xl font-black text-primary">
                        €{(item.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t-4 border-black p-6 bg-background">
            {/* Total */}
            <div className="flex justify-between items-center mb-6">
              <span className="text-2xl font-black uppercase text-foreground">
                Total:
              </span>
              <span className="text-3xl font-black text-primary">
                €{getTotalPrice().toFixed(2)}
              </span>
            </div>

            {/* Checkout Button */}
            <button
              onClick={() => {
                closeCart();
                onCheckout();
              }}
              className="w-full bg-primary text-white px-8 py-4 border-4 border-black neo-shadow font-black text-xl uppercase tracking-tight neo-hover focus:outline-none focus:ring-4 focus:ring-primary flex items-center justify-center gap-3"
            >
              <ShoppingCart className="w-6 h-6" aria-hidden="true" />
              Proceed to Checkout
            </button>

            <p className="text-center text-sm text-foreground font-bold mt-4">
              🔒 Simulation only - No payment required
            </p>
          </div>
        )}
      </div>
    </>
  );
}
