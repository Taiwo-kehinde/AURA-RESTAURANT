import React from 'react';
import { Menu, ShoppingBag } from 'lucide-react';
import { motion } from 'motion/react';

interface HeaderProps {
  cartCount: number;
  onOpenCart: () => void;
  onOpenNav: () => void;
  onLogoClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  cartCount,
  onOpenCart,
  onOpenNav,
  onLogoClick,
}) => {
  return (
    <header
      id="main-header"
      className="sticky top-0 z-40 w-full bg-[#0b0a08]/95 backdrop-blur-md border-b border-[#211e18] transition-all duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between">
        {/* Left: Navigation Menu Hamburger */}
        <button
          id="btn-open-nav"
          onClick={onOpenNav}
          aria-label="Open Navigation Menu"
          className="p-2 -ml-2 text-[#E8E4DC] hover:text-[#E4BF64] transition-colors rounded-lg focus:outline-none focus:ring-1 focus:ring-[#E4BF64]/40"
        >
          <Menu className="w-6 h-6 stroke-[1.75]" />
        </button>

        {/* Center: AURA Brand Logo */}
        <button
          id="btn-brand-logo"
          onClick={onLogoClick}
          className="group flex flex-col items-center justify-center focus:outline-none cursor-pointer"
        >
          <span className="font-cinzel text-2xl sm:text-3xl tracking-[0.35em] text-[#E4BF64] font-medium group-hover:text-[#F3D78A] transition-colors pl-[0.35em]">
            AURA
          </span>
        </button>

        {/* Right: Cart / Order Bag */}
        <button
          id="btn-open-cart"
          onClick={onOpenCart}
          aria-label={`Open Dining Bag with ${cartCount} items`}
          className="relative p-2 -mr-2 text-[#E8E4DC] hover:text-[#E4BF64] transition-colors rounded-lg focus:outline-none focus:ring-1 focus:ring-[#E4BF64]/40"
        >
          <ShoppingBag className="w-6 h-6 stroke-[1.75]" />
          {cartCount > 0 && (
            <motion.span
              initial={{ scale: 0.6, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              key={cartCount}
              className="absolute top-1 right-0 w-4 h-4 rounded-full bg-[#E4BF64] text-[#0B0A08] text-[10px] font-bold flex items-center justify-center shadow-md font-sans"
            >
              {cartCount}
            </motion.span>
          )}
        </button>
      </div>
    </header>
  );
};
