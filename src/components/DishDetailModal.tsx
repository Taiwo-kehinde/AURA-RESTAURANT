import React, { useState, useEffect } from 'react';
import { X, Sparkles, Wine, Flame, Clock, Plus, Check } from 'lucide-react';
import { MenuItem } from '../types';

interface DishDetailModalProps {
  item: MenuItem | null;
  onClose: () => void;
  onAddToCart: (item: MenuItem, quantity: number, notes: string) => void;
}

export const DishDetailModal: React.FC<DishDetailModalProps> = ({
  item,
  onClose,
  onAddToCart,
}) => {
  const [quantity, setQuantity] = useState<number>(1);
  const [chefNotes, setChefNotes] = useState<string>('');
  const [isAdded, setIsAdded] = useState<boolean>(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && item) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [item, onClose]);

  if (!item) return null;

  const handleAdd = () => {
    onAddToCart(item, quantity, chefNotes);
    setIsAdded(true);
    setTimeout(() => {
      setIsAdded(false);
      onClose();
    }, 900);
  };

  return (
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/85 backdrop-blur-md overflow-y-auto"
    >
      <div className="relative w-full max-w-2xl bg-[#110F0C] border border-[#2B251B] rounded-3xl overflow-hidden shadow-2xl text-left my-6 flex flex-col">
        {/* Close Button */}
        <button
          onClick={onClose}
          aria-label="Close dish details"
          className="absolute top-4 right-4 z-20 p-2 rounded-full text-[#E8E4DC] hover:text-white bg-black/60 backdrop-blur-md border border-white/20 transition-all cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Hero Image */}
        <div className="relative w-full h-64 sm:h-72 bg-[#1C1813]">
          <img
            src={item.image}
            alt={item.name}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#110F0C] via-[#110F0C]/30 to-black/20" />

          {/* Badges in Image */}
          <div className="absolute top-4 left-4 flex gap-2">
            {item.dietaryTags.map((tag, idx) => (
              <span
                key={idx}
                className="px-2.5 py-1 rounded-full bg-[#110F0C]/85 backdrop-blur-md border border-[#3E3424] text-[#E4BF64] text-xs font-medium"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="absolute bottom-4 right-4">
            <span className="font-mono text-lg font-bold px-3.5 py-1 rounded-full bg-[#0E0D0A]/90 text-[#E4BF64] border border-[#3E3424] shadow-md">
              ${item.price}
            </span>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 sm:p-8 space-y-6 flex-1">
          <div>
            <span className="text-xs uppercase tracking-[0.25em] text-[#E4BF64] font-semibold block mb-1">
              ARTISANAL CREATION
            </span>
            <h3 className="font-serif-cormorant text-2xl sm:text-3xl text-[#FAF8F5] font-normal">
              {item.name}
            </h3>
            <p className="text-sm sm:text-base text-[#C5BCAB] leading-relaxed mt-2 font-light">
              {item.description}
            </p>
          </div>

          {/* Sourced Ingredients */}
          <div className="space-y-2">
            <span className="text-xs uppercase tracking-wider text-[#8E8678] block">
              Hand-Selected Provenance & Ingredients
            </span>
            <div className="flex flex-wrap gap-2">
              {item.ingredients.map((ing, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1 rounded-lg bg-[#181510] border border-[#292218] text-xs text-[#E8E4DC]"
                >
                  {ing}
                </span>
              ))}
            </div>
          </div>

          {/* Sommelier Pairing Suggestion */}
          {item.pairingSuggestion && (
            <div className="p-4 rounded-2xl bg-[#18140E] border border-[#382E1E] space-y-2">
              <div className="flex items-center gap-2 text-[#E4BF64]">
                <Wine className="w-4 h-4" />
                <span className="text-xs uppercase tracking-[0.2em] font-semibold">
                  Master Sommelier Recommended Pairing
                </span>
              </div>
              <div className="text-sm font-serif-cormorant text-[#FAF8F5] font-medium">
                {item.pairingSuggestion.wine}{' '}
                {item.pairingSuggestion.vintage && (
                  <span className="text-xs font-sans text-[#E4BF64] font-normal ml-1">
                    ({item.pairingSuggestion.vintage})
                  </span>
                )}
              </div>
              <p className="text-xs text-[#C5BCAB] font-light leading-relaxed">
                "{item.pairingSuggestion.notes}"
              </p>
            </div>
          )}

          {/* Special Preparation Instructions */}
          <div>
            <label className="text-xs uppercase tracking-wider text-[#8E8678] block mb-1.5">
              Custom Chef Notes / Preferences
            </label>
            <input
              type="text"
              placeholder="E.g., extra truffle shaved, dressing on side..."
              value={chefNotes}
              onChange={(e) => setChefNotes(e.target.value)}
              className="w-full bg-[#181510] border border-[#2D271E] rounded-xl px-4 py-2.5 text-sm text-[#FAF8F5] focus:outline-none focus:border-[#E4BF64]"
            />
          </div>

          {/* Quantity & Action Button */}
          <div className="pt-2 flex items-center gap-4">
            <div className="flex items-center gap-3 bg-[#181510] border border-[#2E261A] rounded-full px-3.5 py-2">
              <button
                type="button"
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="text-[#B5AD9E] hover:text-[#FAF8F5] text-sm px-1"
              >
                -
              </button>
              <span className="font-mono text-sm font-semibold text-[#FAF8F5] w-5 text-center">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity(quantity + 1)}
                className="text-[#B5AD9E] hover:text-[#FAF8F5] text-sm px-1"
              >
                +
              </button>
            </div>

            <button
              onClick={handleAdd}
              disabled={isAdded}
              className={`flex-1 py-3.5 rounded-full font-bold text-sm tracking-[0.14em] uppercase transition-all duration-200 shadow-lg flex items-center justify-center gap-2 cursor-pointer ${
                isAdded
                  ? 'bg-emerald-500 text-white'
                  : 'bg-[#E4BF64] hover:bg-[#F3D78A] text-[#0B0A08] hover:shadow-[#E4BF64]/20'
              }`}
            >
              {isAdded ? (
                <>
                  <Check className="w-4 h-4 stroke-[2.5]" />
                  <span>Added to Selections</span>
                </>
              ) : (
                <>
                  <Plus className="w-4 h-4 stroke-[2.5]" />
                  <span>Add to Bag • ${(item.price * quantity).toFixed(2)}</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

