import React from 'react';
import { Sparkles, Wine, Flame, Clock, MapPin, Award } from 'lucide-react';
import { RESTAURANT_DETAILS } from '../data/menuData';

interface AtmosphereSectionProps {
  onBookTable: () => void;
}

export const AtmosphereSection: React.FC<AtmosphereSectionProps> = ({ onBookTable }) => {
  return (
    <section id="philosophy-section" className="py-12 sm:py-20 px-6 max-w-7xl mx-auto space-y-12 sm:space-y-16">
      {/* Decorative Divider */}
      <div className="flex items-center justify-center gap-4 text-[#dfb743]/50">
        <div className="h-[1px] w-12 bg-gradient-to-r from-transparent to-[#dfb743]/40" />
        <span className="font-cinzel text-xs tracking-[0.3em] uppercase text-[#E4BF64]">Artisanal Heritage</span>
        <div className="h-[1px] w-12 bg-gradient-to-l from-transparent to-[#dfb743]/40" />
      </div>

      {/* Main Philosophy Bento */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Card 1: Slow Living */}
        <div className="p-6 sm:p-8 rounded-2xl bg-[#14120E] border border-[#26221B] space-y-4 relative overflow-hidden group">
          <div className="w-12 h-12 rounded-xl bg-[#231F17] border border-[#3A3326] flex items-center justify-center text-[#E4BF64]">
            <Flame className="w-6 h-6 stroke-[1.5]" />
          </div>
          <h3 className="font-serif-cormorant text-2xl text-[#FAF8F5] font-medium">Slow Living Gastronomy</h3>
          <p className="text-sm text-[#C5BCAB] leading-relaxed font-light">
            Every dish is cooked over natural oak embers and simmered through ancient culinary reduction techniques. We honor patience as an essential ingredient.
          </p>
        </div>

        {/* Card 2: Sommelier's Reserve */}
        <div className="p-6 sm:p-8 rounded-2xl bg-[#14120E] border border-[#26221B] space-y-4 relative overflow-hidden group">
          <div className="w-12 h-12 rounded-xl bg-[#231F17] border border-[#3A3326] flex items-center justify-center text-[#E4BF64]">
            <Wine className="w-6 h-6 stroke-[1.5]" />
          </div>
          <h3 className="font-serif-cormorant text-2xl text-[#FAF8F5] font-medium">Rare Cellar & Botanical Bar</h3>
          <p className="text-sm text-[#C5BCAB] leading-relaxed font-light">
            Over 450 natural, biodynamic, and Grand Cru vintages curated by our Master Sommelier, paired with smoked botanical aperitifs.
          </p>
        </div>

        {/* Card 3: Intimate Sanctuary */}
        <div className="p-6 sm:p-8 rounded-2xl bg-[#14120E] border border-[#26221B] space-y-4 relative overflow-hidden group">
          <div className="w-12 h-12 rounded-xl bg-[#231F17] border border-[#3A3326] flex items-center justify-center text-[#E4BF64]">
            <Sparkles className="w-6 h-6 stroke-[1.5]" />
          </div>
          <h3 className="font-serif-cormorant text-2xl text-[#FAF8F5] font-medium">Sensory Atmosphere</h3>
          <p className="text-sm text-[#C5BCAB] leading-relaxed font-light">
            Dim amber lighting, raw hand-hewn walnut tables, ambient acoustic jazz, and handcrafted Japanese stoneware for every course.
          </p>
        </div>
      </div>

      {/* Accolades & Reservation Teaser Card */}
      <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-b from-[#181510] to-[#100E0B] border border-[#332D22] text-center space-y-6 relative overflow-hidden">
        <div className="flex flex-wrap items-center justify-center gap-3">
          {RESTAURANT_DETAILS.accolades.map((accolade, idx) => (
            <span
              key={idx}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#242018] border border-[#423929] text-[#E4BF64] text-xs font-medium"
            >
              <Award className="w-3.5 h-3.5" />
              {accolade}
            </span>
          ))}
        </div>

        <h3 className="font-serif-cormorant text-3xl sm:text-4xl text-[#FAF8F5] max-w-2xl mx-auto leading-snug">
          An Evening Designed for Unforgettable Memories
        </h3>

        <p className="text-sm sm:text-base text-[#C5BCAB] max-w-xl mx-auto font-light leading-relaxed">
          Limited to 36 guests per seating to ensure personalized craftsmanship. We invite you to reserve your dining experience in advance.
        </p>

        <div className="pt-2">
          <button
            id="btn-atmosphere-reserve"
            onClick={onBookTable}
            className="px-8 py-3.5 rounded-full bg-[#E4BF64] hover:bg-[#F3D78A] text-[#0B0A08] font-bold text-sm tracking-[0.14em] uppercase transition-all shadow-lg hover:shadow-[#E4BF64]/20 cursor-pointer"
          >
            Reserve Your Experience
          </button>
        </div>
      </div>
    </section>
  );
};
