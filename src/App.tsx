import React, { useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ChefSelection } from './components/ChefSelection';
import { AtmosphereSection } from './components/AtmosphereSection';
import { ReservationModal } from './components/ReservationModal';
import { MenuModal } from './components/MenuModal';
import { CartDrawer } from './components/CartDrawer';
import { DishDetailModal } from './components/DishDetailModal';
import { NavDrawer } from './components/NavDrawer';
import { Footer } from './components/Footer';
import { MENU_ITEMS } from './data/menuData';
import { MenuItem, CartItem, Reservation } from './types';
import { Sparkles, Check, Bell } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  // Initialize with the 2 items shown in the user's reference screenshot (Cart badge = 2)
  const [cart, setCart] = useState<CartItem[]>([
    {
      item: MENU_ITEMS[0], // Truffle Avocado Tartine ($24)
      quantity: 1,
      notes: 'Extra Périgord black truffle carpaccio',
    },
    {
      item: MENU_ITEMS[1], // Pistachio Joconde Opera ($22)
      quantity: 1,
    },
  ]);

  const [isNavOpen, setIsNavOpen] = useState<boolean>(false);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [isReservationOpen, setIsReservationOpen] = useState<boolean>(false);
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
  const [selectedDish, setSelectedDish] = useState<MenuItem | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleQuickAdd = (item: MenuItem, e: React.MouseEvent) => {
    e.stopPropagation();
    setCart((prev) => {
      const existing = prev.find((i) => i.item.id === item.id);
      if (existing) {
        return prev.map((i) =>
          i.item.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { item, quantity: 1 }];
    });
    showToast(`Added "${item.name}" to Dining Bag`);
  };

  const handleAddToCartWithDetails = (item: MenuItem, quantity: number, notes: string) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.item.id === item.id);
      if (existing) {
        return prev.map((i) =>
          i.item.id === item.id
            ? { ...i, quantity: i.quantity + quantity, notes: notes || i.notes }
            : i
        );
      }
      return [...prev, { item, quantity, notes }];
    });
    showToast(`Added ${quantity}x "${item.name}" to Dining Bag`);
  };

  const handleUpdateQuantity = (itemId: string, newQty: number) => {
    if (newQty <= 0) {
      handleRemoveItem(itemId);
      return;
    }
    setCart((prev) =>
      prev.map((i) => (i.item.id === itemId ? { ...i, quantity: newQty } : i))
    );
  };

  const handleRemoveItem = (itemId: string) => {
    setCart((prev) => prev.filter((i) => i.item.id !== itemId));
    showToast('Item removed from dining bag');
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const handleConfirmReservation = (res: Reservation) => {
    showToast(`Reservation Confirmed for ${res.partySize} Guests!`);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#0B0A08] text-[#E8E4DC] flex flex-col justify-between selection:bg-[#E4BF64]/30 selection:text-[#FAE5A0] relative font-sans-modern">
      {/* Toast Notification Alert */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-20 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-full bg-[#181510]/95 border border-[#E4BF64]/50 backdrop-blur-md text-[#FAF8F5] text-xs sm:text-sm font-medium shadow-2xl flex items-center gap-2.5 pointer-events-none"
          >
            <Sparkles className="w-4 h-4 text-[#E4BF64]" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main App Bar (Sticky Header matching screenshot) */}
      <Header
        cartCount={totalCartCount}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenNav={() => setIsNavOpen(true)}
        onLogoClick={scrollToTop}
      />

      {/* Main Page Body */}
      <main className="flex-1 w-full">
        {/* Hero Section */}
        <HeroSection
          onBookTable={() => setIsReservationOpen(true)}
          onExploreMenu={() => setIsMenuOpen(true)}
        />

        {/* Curated Chef's Selection Horizontal Cards Carousel */}
        <ChefSelection
          items={MENU_ITEMS.filter((item) => item.isCurated)}
          onSelectItem={(item) => setSelectedDish(item)}
          onQuickAdd={handleQuickAdd}
        />

        {/* Atmosphere & Slow Gastronomy Section */}
        <AtmosphereSection onBookTable={() => setIsReservationOpen(true)} />
      </main>

      {/* Footer (Matching Screenshot) */}
      <Footer />

      {/* Interactive Modals and Drawers */}
      <ReservationModal
        isOpen={isReservationOpen}
        onClose={() => setIsReservationOpen(false)}
        onConfirmReservation={handleConfirmReservation}
      />

      <MenuModal
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        items={MENU_ITEMS}
        onSelectItem={(item) => setSelectedDish(item)}
        onQuickAdd={handleQuickAdd}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      <DishDetailModal
        item={selectedDish}
        onClose={() => setSelectedDish(null)}
        onAddToCart={handleAddToCartWithDetails}
      />

      <NavDrawer
        isOpen={isNavOpen}
        onClose={() => setIsNavOpen(false)}
        onOpenReservations={() => setIsReservationOpen(true)}
        onOpenMenu={() => setIsMenuOpen(true)}
      />
    </div>
  );
}
