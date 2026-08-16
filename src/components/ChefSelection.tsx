import React, { useRef } from 'react';
import { MenuItem } from '../types';
import { ChevronLeft, ChevronRight, Plus, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

interface ChefSelectionProps {
  items: MenuItem[];
  onSelectItem: (item: MenuItem) => void;
  onQuickAdd: (item: MenuItem, e: React.MouseEvent) => void;
}

export const ChefSelection: React.FC<ChefSelectionProps> = ({
  items,
  onSelectItem,
  onQuickAdd,
}) => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = direction === 'left' ? -320 : 320;
      scrollContainerRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <section id="curated-section" className="py-8 sm:py-12 px-6 max-w-7xl mx-auto">
      {/* Header & Section Title */}
      <div className="flex items-end justify-between mb-6">
        <div>
          <span className="text-[#E4BF64] tracking-[0.25em] text-xs font-semibold uppercase block mb-1">
            CURATED
          </span>
          <h2 className="font-serif-cormorant text-3xl sm:text-4xl text-[#FAF8F5] font-normal tracking-tight">
            Chef’s Selection
          </h2>
        </div>

        {/* Carousel Arrow Controls */}
        <div className="hidden sm:flex items-center gap-2">
          <button
            onClick={() => scroll('left')}
            aria-label="Previous selection"
            className="p-2 rounded-full border border-[#2D2820] bg-[#14120E] text-[#B5AD9E] hover:text-[#E4BF64] hover:border-[#E4BF64]/40 transition-all cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={() => scroll('right')}
            aria-label="Next selection"
            className="p-2 rounded-full border border-[#2D2820] bg-[#14120E] text-[#B5AD9E] hover:text-[#E4BF64] hover:border-[#E4BF64]/40 transition-all cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Horizontal Scrolling Card Deck */}
      <div
        ref={scrollContainerRef}
        className="flex gap-4 sm:gap-6 overflow-x-auto pb-4 pt-1 snap-x snap-mandatory no-scrollbar -mx-6 px-6"
      >
        {items.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            onClick={() => onSelectItem(item)}
            className="group relative flex-none w-[270px] sm:w-[320px] aspect-[4/5] rounded-2xl overflow-hidden bg-[#161410] border border-[#26221B] hover:border-[#E4BF64]/50 transition-all duration-300 snap-start cursor-pointer shadow-xl"
          >
            {/* Background High Resolution Food Imagery */}
            <img
              src={item.image}
              alt={item.name}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
            />

            {/* Gradient Overlays for High Legibility */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B0A08] via-[#0B0A08]/40 to-black/20" />

            {/* Price Pill Tag (Top Right) */}
            <div className="absolute top-3.5 right-3.5">
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#0E0D0A]/85 backdrop-blur-md border border-[#383226] text-[#E4BF64] text-xs font-semibold tracking-wider font-mono shadow-sm">
                ${item.price}
              </span>
            </div>

            {/* Chef Choice Badge (Top Left if applicable) */}
            {item.dietaryTags.includes('Chef Choice') && (
              <div className="absolute top-3.5 left-3.5">
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#E4BF64]/20 backdrop-blur-md border border-[#E4BF64]/40 text-[#FAF8F5] text-[11px] font-medium tracking-wide">
                  <Sparkles className="w-3 h-3 text-[#E4BF64]" />
                  <span>Signature</span>
                </span>
              </div>
            )}

            {/* Bottom Content Area */}
            <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 flex flex-col justify-end space-y-1.5">
              <h3 className="font-serif-cormorant text-xl sm:text-2xl text-[#FAF8F5] font-medium leading-snug group-hover:text-[#F3D78A] transition-colors">
                {item.name}
              </h3>
              
              <p className="text-xs sm:text-sm text-[#C5BCAB] line-clamp-2 font-light leading-relaxed">
                {item.shortDescription}
              </p>

              {/* Quick Add and View Detail on Hover */}
              <div className="pt-2 flex items-center justify-between">
                <span className="text-[11px] uppercase tracking-wider text-[#E4BF64] font-medium">
                  View Story & Pairing →
                </span>

                <button
                  id={`btn-quick-add-${item.id}`}
                  onClick={(e) => onQuickAdd(item, e)}
                  aria-label={`Add ${item.name} to dining bag`}
                  className="p-2 rounded-full bg-[#E4BF64] text-[#0B0A08] hover:bg-[#F3D78A] active:scale-95 transition-all shadow-md"
                  title="Add to Dining Bag"
                >
                  <Plus className="w-4 h-4 stroke-[2.5]" />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
