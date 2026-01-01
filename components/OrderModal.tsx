/**
 * OrderModal Component
 * Multi-step order simulation with 3 steps:
 * 1. Enter Location (Address)
 * 2. Pick Your Loot (Pizza Selection)
 * 3. Quick Delivery (Order Confirmation)
 *
 * NOTE: This is a simulation only - no data is stored or transmitted
 */

'use client';

import { useState, useEffect } from 'react';
import { X, MapPin, ShoppingCart, Clock, CheckCircle } from 'lucide-react';
import { useCart } from '@/contexts/CartContext';
import confetti from 'canvas-confetti';

interface OrderModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface OrderData {
  // Step 1: Location
  street: string;
  houseNumber: string;
  zipCode: string;
  city: string;
  // Step 2: Pizza Selection
  selectedPizzas: Array<{
    id: string;
    name: string;
    price: number;
    quantity: number;
  }>;
  // Step 3: Confirmation
  deliveryNotes: string;
}

const pizzaMenu = [
  { id: 'overclocker', name: 'The Overclocker', price: 14.99, tagline: 'Max Performance Build' },
  { id: 'lootbox', name: 'Lootbox Special', price: 12.99, tagline: 'Random Drop' },
  { id: 'hp-refill', name: 'HP-Refill Veggie', price: 13.49, tagline: 'Health Boost +50' },
  { id: 'margherita', name: 'Classic Margherita', price: 9.99, tagline: 'The OG' },
  { id: 'pepperoni', name: 'Pepperoni Power', price: 11.99, tagline: 'Classic DPS' },
  { id: 'quattro', name: 'Quattro Formaggi', price: 13.99, tagline: '4x Cheese Stack' },
];

export default function OrderModal({ isOpen, onClose }: OrderModalProps) {
  const { items: cartItems, clearCart } = useCart();
  const [currentStep, setCurrentStep] = useState(1);
  const [orderData, setOrderData] = useState<OrderData>({
    street: '',
    houseNumber: '',
    zipCode: '',
    city: '',
    selectedPizzas: [],
    deliveryNotes: '',
  });

  // Load cart items when modal opens
  useEffect(() => {
    if (isOpen && cartItems.length > 0) {
      setOrderData(prev => ({
        ...prev,
        selectedPizzas: cartItems.map(item => ({
          id: item.id,
          name: item.name,
          price: item.price,
          quantity: item.quantity,
        })),
      }));
    }
  }, [isOpen, cartItems]);

  if (!isOpen) return null;

  const handleClose = () => {
    setCurrentStep(1);
    setOrderData({
      street: '',
      houseNumber: '',
      zipCode: '',
      city: '',
      selectedPizzas: [],
      deliveryNotes: '',
    });
    onClose();
  };

  const handleNextStep = () => {
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const addPizza = (pizza: typeof pizzaMenu[0]) => {
    const existingPizza = orderData.selectedPizzas.find(p => p.id === pizza.id);
    if (existingPizza) {
      setOrderData({
        ...orderData,
        selectedPizzas: orderData.selectedPizzas.map(p =>
          p.id === pizza.id ? { ...p, quantity: p.quantity + 1 } : p
        ),
      });
    } else {
      setOrderData({
        ...orderData,
        selectedPizzas: [...orderData.selectedPizzas, { ...pizza, quantity: 1 }],
      });
    }
  };

  const removePizza = (pizzaId: string) => {
    const existingPizza = orderData.selectedPizzas.find(p => p.id === pizzaId);
    if (existingPizza && existingPizza.quantity > 1) {
      setOrderData({
        ...orderData,
        selectedPizzas: orderData.selectedPizzas.map(p =>
          p.id === pizzaId ? { ...p, quantity: p.quantity - 1 } : p
        ),
      });
    } else {
      setOrderData({
        ...orderData,
        selectedPizzas: orderData.selectedPizzas.filter(p => p.id !== pizzaId),
      });
    }
  };

  const calculateTotal = () => {
    return orderData.selectedPizzas.reduce((total, pizza) => total + pizza.price * pizza.quantity, 0);
  };

  const triggerConfetti = () => {
    const duration = 3000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 9999 };

    function randomInRange(min: number, max: number) {
      return Math.random() * (max - min) + min;
    }

    const interval: NodeJS.Timeout = setInterval(function() {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);

      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 }
      });
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 }
      });
    }, 250);
  };

  const handleConfirmOrder = () => {
    triggerConfetti();
    clearCart();

    setTimeout(() => {
      alert('🎮 Order Simulation Complete!\n\nIn a real system, your order would now be processed.\n\nRemember: This was just a simulation - no data was stored!');
      handleClose();
    }, 500);
  };

  const canProceedStep1 = orderData.street && orderData.houseNumber && orderData.zipCode && orderData.city;
  const canProceedStep2 = orderData.selectedPizzas.length > 0;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-75">
      <div className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-background border-4 border-black neo-shadow-lg">
        {/* Header */}
        <div className="sticky top-0 bg-primary border-b-4 border-black p-6 flex items-center justify-between z-10">
          <h2 className="text-2xl sm:text-3xl font-black uppercase text-white">
            Quest Order - Step {currentStep}/3
          </h2>
          <button
            onClick={handleClose}
            className="bg-black text-white p-2 border-4 border-secondary neo-shadow-sm hover:bg-foreground transition-colors focus:outline-none focus:ring-4 focus:ring-secondary"
            aria-label="Close order modal"
          >
            <X className="w-6 h-6" aria-hidden="true" />
          </button>
        </div>

        {/* Progress Bar */}
        <div className="bg-background border-b-4 border-black p-4">
          <div className="flex justify-between mb-2">
            {[1, 2, 3].map((step) => (
              <div
                key={step}
                className={`flex items-center gap-2 ${
                  step === currentStep ? 'text-primary' : step < currentStep ? 'text-secondary' : 'text-gray-400'
                }`}
              >
                <div
                  className={`w-10 h-10 rounded-full border-4 border-black flex items-center justify-center font-black ${
                    step === currentStep
                      ? 'bg-primary text-white'
                      : step < currentStep
                      ? 'bg-secondary text-black'
                      : 'bg-gray-200 text-gray-600'
                  }`}
                >
                  {step}
                </div>
                <span className="hidden sm:inline font-bold text-sm">
                  {step === 1 ? 'Location' : step === 2 ? 'Loot' : 'Confirm'}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="p-6 sm:p-8">
          {/* Step 1: Enter Location */}
          {currentStep === 1 && (
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-secondary p-3 border-4 border-black neo-shadow-sm">
                  <MapPin className="w-8 h-8 text-black" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-2xl font-black uppercase text-foreground">Enter Your Location</h3>
                  <p className="text-foreground font-bold">Drop your coordinates for delivery</p>
                </div>
              </div>

              <form className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="sm:col-span-2">
                    <label htmlFor="street" className="block font-black uppercase text-sm mb-2 text-foreground">
                      Street Name *
                    </label>
                    <input
                      type="text"
                      id="street"
                      value={orderData.street}
                      onChange={(e) => setOrderData({ ...orderData, street: e.target.value })}
                      className="w-full px-4 py-3 border-4 border-black neo-shadow-sm focus:outline-none focus:ring-4 focus:ring-primary font-bold"
                      placeholder="Gamer Street"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="houseNumber" className="block font-black uppercase text-sm mb-2 text-foreground">
                      Nr. *
                    </label>
                    <input
                      type="text"
                      id="houseNumber"
                      value={orderData.houseNumber}
                      onChange={(e) => setOrderData({ ...orderData, houseNumber: e.target.value })}
                      className="w-full px-4 py-3 border-4 border-black neo-shadow-sm focus:outline-none focus:ring-4 focus:ring-primary font-bold"
                      placeholder="42"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label htmlFor="zipCode" className="block font-black uppercase text-sm mb-2 text-foreground">
                      ZIP Code *
                    </label>
                    <input
                      type="text"
                      id="zipCode"
                      value={orderData.zipCode}
                      onChange={(e) => setOrderData({ ...orderData, zipCode: e.target.value })}
                      className="w-full px-4 py-3 border-4 border-black neo-shadow-sm focus:outline-none focus:ring-4 focus:ring-primary font-bold"
                      placeholder="10115"
                      required
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="city" className="block font-black uppercase text-sm mb-2 text-foreground">
                      City *
                    </label>
                    <input
                      type="text"
                      id="city"
                      value={orderData.city}
                      onChange={(e) => setOrderData({ ...orderData, city: e.target.value })}
                      className="w-full px-4 py-3 border-4 border-black neo-shadow-sm focus:outline-none focus:ring-4 focus:ring-primary font-bold"
                      placeholder="Berlin"
                      required
                    />
                  </div>
                </div>

                <div className="bg-accent border-4 border-black neo-shadow-sm p-4 mt-6">
                  <p className="text-sm font-bold text-foreground">
                    🔒 Your data is only used for this simulation and will NOT be stored anywhere.
                  </p>
                </div>
              </form>
            </div>
          )}

          {/* Step 2: Pick Your Loot */}
          {currentStep === 2 && (
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-accent p-3 border-4 border-black neo-shadow-sm">
                  <ShoppingCart className="w-8 h-8 text-black" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-2xl font-black uppercase text-foreground">Pick Your Loot</h3>
                  <p className="text-foreground font-bold">Choose your legendary loadout</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                {pizzaMenu.map((pizza) => {
                  const selectedPizza = orderData.selectedPizzas.find(p => p.id === pizza.id);
                  const quantity = selectedPizza?.quantity || 0;

                  return (
                    <div
                      key={pizza.id}
                      className="border-4 border-black neo-shadow-sm bg-white p-4 flex items-center justify-between"
                    >
                      <div className="flex-1">
                        <h4 className="font-black text-lg text-foreground">{pizza.name}</h4>
                        <p className="text-sm text-primary font-bold">{pizza.tagline}</p>
                        <p className="text-xl font-black text-foreground mt-2">€{pizza.price.toFixed(2)}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        {quantity > 0 && (
                          <>
                            <button
                              onClick={() => removePizza(pizza.id)}
                              className="bg-foreground text-white w-10 h-10 border-4 border-secondary neo-shadow-sm font-black text-xl hover:bg-primary transition-colors focus:outline-none focus:ring-4 focus:ring-secondary"
                              aria-label={`Remove one ${pizza.name}`}
                            >
                              -
                            </button>
                            <span className="font-black text-xl w-8 text-center">{quantity}</span>
                          </>
                        )}
                        <button
                          onClick={() => addPizza(pizza)}
                          className="bg-secondary text-black w-10 h-10 border-4 border-black neo-shadow-sm font-black text-xl hover:bg-primary hover:text-white transition-colors focus:outline-none focus:ring-4 focus:ring-secondary"
                          aria-label={`Add ${pizza.name}`}
                        >
                          +
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Cart Summary */}
              {orderData.selectedPizzas.length > 0 && (
                <div className="bg-primary border-4 border-black neo-shadow p-6">
                  <h4 className="font-black text-xl text-white mb-4 uppercase">Your Cart</h4>
                  <div className="space-y-2 mb-4">
                    {orderData.selectedPizzas.map((pizza) => (
                      <div key={pizza.id} className="flex justify-between text-white font-bold">
                        <span>
                          {pizza.quantity}x {pizza.name}
                        </span>
                        <span>€{(pizza.price * pizza.quantity).toFixed(2)}</span>
                      </div>
                    ))}
                  </div>
                  <div className="border-t-4 border-white pt-4 flex justify-between items-center">
                    <span className="font-black text-2xl text-white uppercase">Total:</span>
                    <span className="font-black text-3xl text-secondary">€{calculateTotal().toFixed(2)}</span>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Step 3: Order Confirmation */}
          {currentStep === 3 && (
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-primary p-3 border-4 border-black neo-shadow-sm">
                  <Clock className="w-8 h-8 text-white" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-2xl font-black uppercase text-foreground">Quick Delivery</h3>
                  <p className="text-foreground font-bold">30 minutes or it's free!</p>
                </div>
              </div>

              {/* Order Summary */}
              <div className="space-y-6">
                {/* Delivery Address */}
                <div className="bg-background border-4 border-black neo-shadow-sm p-6">
                  <h4 className="font-black text-lg uppercase mb-3 text-foreground flex items-center gap-2">
                    <MapPin className="w-5 h-5" aria-hidden="true" />
                    Delivery Address
                  </h4>
                  <p className="font-bold text-foreground">
                    {orderData.street} {orderData.houseNumber}<br />
                    {orderData.zipCode} {orderData.city}
                  </p>
                </div>

                {/* Order Items */}
                <div className="bg-background border-4 border-black neo-shadow-sm p-6">
                  <h4 className="font-black text-lg uppercase mb-3 text-foreground flex items-center gap-2">
                    <ShoppingCart className="w-5 h-5" aria-hidden="true" />
                    Your Order
                  </h4>
                  <div className="space-y-2">
                    {orderData.selectedPizzas.map((pizza) => (
                      <div key={pizza.id} className="flex justify-between font-bold text-foreground">
                        <span>
                          {pizza.quantity}x {pizza.name}
                        </span>
                        <span>€{(pizza.price * pizza.quantity).toFixed(2)}</span>
                      </div>
                    ))}
                    <div className="border-t-4 border-black pt-2 mt-2 flex justify-between items-center">
                      <span className="font-black text-xl uppercase">Total:</span>
                      <span className="font-black text-2xl text-primary">€{calculateTotal().toFixed(2)}</span>
                    </div>
                  </div>
                </div>

                {/* Delivery Notes */}
                <div>
                  <label htmlFor="deliveryNotes" className="block font-black uppercase text-sm mb-2 text-foreground">
                    Delivery Notes (Optional)
                  </label>
                  <textarea
                    id="deliveryNotes"
                    value={orderData.deliveryNotes}
                    onChange={(e) => setOrderData({ ...orderData, deliveryNotes: e.target.value })}
                    className="w-full px-4 py-3 border-4 border-black neo-shadow-sm focus:outline-none focus:ring-4 focus:ring-primary font-bold h-24 resize-none"
                    placeholder="e.g., Ring doorbell, I'm in a ranked match"
                  />
                </div>

                {/* Estimated Time */}
                <div className="bg-secondary border-4 border-black neo-shadow p-6 text-center">
                  <Clock className="w-12 h-12 mx-auto mb-3 text-black" aria-hidden="true" />
                  <p className="font-black text-2xl text-black uppercase mb-2">Estimated Delivery</p>
                  <p className="font-black text-4xl text-black">25-30 Minutes</p>
                </div>

                {/* Confirm Button */}
                <button
                  onClick={handleConfirmOrder}
                  className="w-full bg-primary text-white px-8 py-6 border-4 border-black neo-shadow-lg font-black text-2xl uppercase tracking-tight neo-hover focus:outline-none focus:ring-4 focus:ring-primary flex items-center justify-center gap-3"
                >
                  <CheckCircle className="w-8 h-8" aria-hidden="true" />
                  Confirm Order (Simulation)
                </button>

                <p className="text-center text-sm font-bold text-foreground">
                  🔒 This is a simulation. No payment required. No data stored.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Footer Navigation */}
        <div className="sticky bottom-0 bg-background border-t-4 border-black p-6 flex justify-between">
          {currentStep > 1 ? (
            <button
              onClick={handlePrevStep}
              className="bg-foreground text-white px-6 py-3 border-4 border-secondary neo-shadow-sm font-black uppercase hover:bg-primary transition-colors focus:outline-none focus:ring-4 focus:ring-secondary"
            >
              ← Previous
            </button>
          ) : (
            <div />
          )}

          {currentStep < 3 && (
            <button
              onClick={handleNextStep}
              disabled={
                (currentStep === 1 && !canProceedStep1) ||
                (currentStep === 2 && !canProceedStep2)
              }
              className={`px-6 py-3 border-4 border-black neo-shadow-sm font-black uppercase transition-colors focus:outline-none focus:ring-4 ${
                ((currentStep === 1 && !canProceedStep1) || (currentStep === 2 && !canProceedStep2))
                  ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  : 'bg-secondary text-black hover:bg-primary hover:text-white focus:ring-secondary'
              }`}
            >
              Next Step →
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
