import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, ArrowRight } from 'lucide-react';

interface HeroSectionProps {
  onBookTable: () => void;
  onExploreMenu: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onBookTable,
  onExploreMenu,
}) => {
  return (
    <section id="hero-section" className="relative pt-12 pb-16 px-6 max-w-4xl mx-auto text-left sm:pt-16 sm:pb-20">
      {/* Background ambient lighting */}
      <div 
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 left-1/2 -translate-x-1/2 w-[340px] h-[340px] sm:w-[500px] sm:h-[500px] bg-[#dfb743]/10 rounded-full blur-[110px]" 
      />

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 space-y-6"
      >
        {/* Main Headline */}
        <h1 className="font-serif-cormorant text-[42px] leading-[1.12] sm:text-6xl md:text-7xl text-[#FAF8F5] font-normal tracking-tight">
          Where Taste <br />
          <span className="italic text-[#E4BF64] font-serif-cormorant font-normal">
            Meets Elegance
          </span>
        </h1>

        {/* Narrative Subtitle */}
        <p className="text-[#C5BCAB] text-base sm:text-lg md:text-xl leading-relaxed font-light max-w-xl">
          Experience artisanal dining in an atmosphere crafted for the senses. Slow living, premium quality, and culinary artistry.
        </p>

        {/* Dual Pill CTA Buttons */}
        <div className="pt-3 flex flex-col sm:flex-row gap-3.5 sm:gap-4 max-w-md">
          <button
            id="btn-hero-book-table"
            onClick={onBookTable}
            className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-[#E4BF64] hover:bg-[#F0D07C] active:scale-[0.98] text-[#0B0A08] font-bold text-sm tracking-[0.14em] uppercase transition-all duration-200 shadow-md hover:shadow-lg hover:shadow-[#E4BF64]/20 flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>Book Table</span>
          </button>

          <button
            id="btn-hero-explore-menu"
            onClick={onExploreMenu}
            className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-[#161410] hover:bg-[#201D17] active:scale-[0.98] text-[#FAF8F5] border border-[#332E25] hover:border-[#524939] font-semibold text-sm tracking-[0.14em] uppercase transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>Explore Menu</span>
          </button>
        </div>
      </motion.div>
    </section>
  );
};
