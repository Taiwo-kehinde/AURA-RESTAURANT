import React, { useState, useEffect } from 'react';
import { X, Search, Plus, Sparkles, Filter, Wine, ArrowLeft } from 'lucide-react';
import { MenuItem } from '../types';

interface MenuModalProps {
  isOpen: boolean;
  onClose: () => void;
  items: MenuItem[];
  onSelectItem: (item: MenuItem) => void;
  onQuickAdd: (item: MenuItem, e: React.MouseEvent) => void;
}

export const MenuModal: React.FC<MenuModalProps> = ({
  isOpen,
  onClose,
  items,
  onSelectItem,
  onQuickAdd,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedTag, setSelectedTag] = useState<string>('all');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const categories = [
    { id: 'all', label: 'Complete Menu' },
    { id: 'signatures', label: 'Chef’s Signatures' },
    { id: 'starters', label: 'Artisanal Starters' },
    { id: 'mains', label: 'Ember Mains' },
    { id: 'desserts', label: 'Sweet Artistry' },
    { id: 'cocktails', label: 'Botanical & Cellar' },
  ];

  const dietaryTags = ['all', 'Chef Choice', 'Vegetarian', 'Vegan', 'Gluten-Free', 'Organic'];

  const filteredItems = items.filter((item) => {
    const matchesCategory =
      selectedCategory === 'all'
        ? true
        : selectedCategory === 'signatures'
        ? item.isCurated || item.category === 'signatures'
        : item.category === selectedCategory;

    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.ingredients.some((ing) => ing.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesTag =
      selectedTag === 'all' ? true : item.dietaryTags.includes(selectedTag as any);

    return matchesCategory && matchesSearch && matchesTag;
  });

  return (
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/85 backdrop-blur-md overflow-hidden"
    >
      <div className="relative w-full max-w-5xl h-[92vh] bg-[#0E0D0A] border border-[#26221B] rounded-3xl shadow-2xl flex flex-col overflow-hidden text-left">
        {/* Top Header */}
        <div className="p-4 sm:p-6 border-b border-[#211E18] flex items-center justify-between bg-[#13110D]">
          <div className="flex items-center gap-3">
            <button
              onClick={onClose}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#1C1812] hover:bg-[#282219] border border-[#352B1E] text-[#E4BF64] text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="hidden sm:inline">Return to Main Page</span>
              <span className="sm:hidden">Back</span>
            </button>
            <div>
              <span className="text-[#E4BF64] tracking-[0.25em] text-[10px] font-semibold uppercase block">
                AURA GASTRONOMY
              </span>
              <h2 className="font-serif-cormorant text-xl sm:text-2xl text-[#FAF8F5]">
                Artisanal Culinary Menu
              </h2>
            </div>
          </div>

          <button
            onClick={onClose}
            aria-label="Close Menu"
            className="p-2 rounded-full text-[#B5AD9E] hover:text-[#FAF8F5] bg-[#1E1B15] border border-[#332D22] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Filter Controls Bar */}
        <div className="p-4 sm:p-5 border-b border-[#1C1A14] bg-[#110F0C] space-y-3">
          {/* Search and Category Badges */}
          <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
            {/* Search Input */}
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-[#8E8678] absolute left-3.5 top-3" />
              <input
                type="text"
                placeholder="Search ingredients, truffle, wagyu, pistachio..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#1A1713] border border-[#2E281F] rounded-full pl-10 pr-4 py-2 text-sm text-[#FAF8F5] focus:outline-none focus:border-[#E4BF64]"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-2.5 text-xs text-[#8E8678] hover:text-[#FAF8F5]"
                >
                  Clear
                </button>
              )}
            </div>

            {/* Dietary Tags Quick Filter */}
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
              <span className="text-xs text-[#8E8678] mr-1 flex items-center gap-1">
                <Filter className="w-3.5 h-3.5" />
              </span>
              {dietaryTags.map((tag) => (
                <button
                  key={tag}
                  onClick={() => setSelectedTag(tag)}
                  className={`px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap transition-all cursor-pointer ${
                    selectedTag === tag
                      ? 'bg-[#E4BF64] text-[#0B0A08] font-semibold'
                      : 'bg-[#181510] text-[#B5AD9E] border border-[#292319] hover:border-[#483E2D]'
                  }`}
                >
                  {tag === 'all' ? 'All Diets' : tag}
                </button>
              ))}
            </div>
          </div>

          {/* Category Tabs */}
          <div className="flex gap-2 overflow-x-auto no-scrollbar pt-1">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium whitespace-nowrap transition-all cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-[#262016] text-[#E4BF64] border border-[#E4BF64]/40 font-semibold shadow-sm'
                    : 'bg-[#14120E] text-[#B5AD9E] border border-[#221E18] hover:text-[#FAF8F5]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Menu Items Grid (Scrollable) */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
          {filteredItems.length === 0 ? (
            <div className="text-center py-16 text-[#8E8678]">
              <p className="text-lg">No dishes found matching your taste criteria.</p>
              <button
                onClick={() => {
                  setSelectedCategory('all');
                  setSearchQuery('');
                  setSelectedTag('all');
                }}
                className="mt-3 text-xs uppercase tracking-wider text-[#E4BF64] hover:underline cursor-pointer"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredItems.map((item) => (
                <div
                  key={item.id}
                  onClick={() => onSelectItem(item)}
                  className="group flex gap-4 p-4 rounded-2xl bg-[#14120E] border border-[#242019] hover:border-[#E4BF64]/40 transition-all cursor-pointer shadow-md"
                >
                  {/* Dish Thumbnail */}
                  <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-xl overflow-hidden flex-none bg-[#1C1914]">
                    <img
                      src={item.image}
                      alt={item.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute bottom-1 right-1 font-mono text-[11px] font-bold px-1.5 py-0.5 rounded bg-black/80 text-[#E4BF64]">
                      ${item.price}
                    </span>
                  </div>

                  {/* Dish Details */}
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="font-serif-cormorant text-lg sm:text-xl text-[#FAF8F5] font-medium group-hover:text-[#F3D78A] transition-colors leading-tight">
                          {item.name}
                        </h4>
                      </div>

                      <p className="text-xs text-[#B5AD9E] line-clamp-2 mt-1 leading-relaxed font-light">
                        {item.shortDescription}
                      </p>
                    </div>

                    {/* Dietary Tags & Action */}
                    <div className="flex items-center justify-between mt-2 pt-2 border-t border-[#1F1C16]">
                      <div className="flex flex-wrap gap-1">
                        {item.dietaryTags.slice(0, 2).map((t, idx) => (
                          <span
                            key={idx}
                            className="text-[10px] px-2 py-0.5 rounded-full bg-[#1C1812] text-[#A69E8F] border border-[#2B251B]"
                          >
                            {t}
                          </span>
                        ))}
                      </div>

                      <button
                        id={`btn-menu-add-${item.id}`}
                        onClick={(e) => onQuickAdd(item, e)}
                        className="px-3 py-1 rounded-full bg-[#E4BF64] hover:bg-[#F3D78A] text-[#0B0A08] text-xs font-bold flex items-center gap-1 transition-all cursor-pointer shadow-sm"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Add</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

