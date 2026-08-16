import React, { useEffect } from 'react';
import { X, Calendar, BookOpen, Utensils, Wine, Award, MapPin, Phone, Mail, ChevronRight, Home } from 'lucide-react';
import { RESTAURANT_DETAILS } from '../data/menuData';

interface NavDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenReservations: () => void;
  onOpenMenu: () => void;
}

export const NavDrawer: React.FC<NavDrawerProps> = ({
  isOpen,
  onClose,
  onOpenReservations,
  onOpenMenu,
}) => {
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

  const handleNavAction = (action: () => void) => {
    onClose();
    action();
  };

  return (
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
      className="fixed inset-0 z-50 flex justify-start bg-black/80 backdrop-blur-sm transition-all duration-300"
    >
      <div className="relative w-full max-w-sm h-full bg-[#0E0D0A] border-r border-[#262016] shadow-2xl flex flex-col justify-between overflow-y-auto p-6 text-left animate-in slide-in-from-left duration-300">
        {/* Top Header */}
        <div className="flex items-center justify-between border-b border-[#211C15] pb-5">
          <span className="font-cinzel tracking-[0.3em] text-[#E4BF64] text-xl font-semibold pl-[0.3em]">
            AURA
          </span>
          <button
            onClick={onClose}
            aria-label="Close navigation"
            className="p-2 rounded-full text-[#B5AD9E] hover:text-[#FAF8F5] bg-[#191611] border border-[#2D261B] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Links */}
        <div className="py-6 space-y-2 flex-1">
          <button
            onClick={() => {
              onClose();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="w-full flex items-center justify-between p-3.5 rounded-xl hover:bg-[#1A1610] text-[#FAF8F5] hover:text-[#E4BF64] transition-all group text-left cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <Home className="w-4 h-4 text-[#E4BF64]" />
              <span className="text-sm font-medium">Home & Sanctuary</span>
            </div>
            <ChevronRight className="w-4 h-4 text-[#4E4434] group-hover:text-[#E4BF64]" />
          </button>

          <button
            onClick={() => handleNavAction(onOpenReservations)}
            className="w-full flex items-center justify-between p-3.5 rounded-xl hover:bg-[#1A1610] text-[#FAF8F5] hover:text-[#E4BF64] transition-all group text-left cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <Calendar className="w-4 h-4 text-[#E4BF64]" />
              <span className="text-sm font-medium">Reservation Center</span>
            </div>
            <ChevronRight className="w-4 h-4 text-[#4E4434] group-hover:text-[#E4BF64]" />
          </button>

          <button
            onClick={() => handleNavAction(onOpenMenu)}
            className="w-full flex items-center justify-between p-3.5 rounded-xl hover:bg-[#1A1610] text-[#FAF8F5] hover:text-[#E4BF64] transition-all group text-left cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <BookOpen className="w-4 h-4 text-[#E4BF64]" />
              <span className="text-sm font-medium">Artisanal Menu</span>
            </div>
            <ChevronRight className="w-4 h-4 text-[#4E4434] group-hover:text-[#E4BF64]" />
          </button>

          <button
            onClick={() => {
              onClose();
              const el = document.getElementById('curated-section');
              el?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="w-full flex items-center justify-between p-3.5 rounded-xl hover:bg-[#1A1610] text-[#FAF8F5] hover:text-[#E4BF64] transition-all group text-left cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <Award className="w-4 h-4 text-[#E4BF64]" />
              <span className="text-sm font-medium">Chef’s Selection</span>
            </div>
            <ChevronRight className="w-4 h-4 text-[#4E4434] group-hover:text-[#E4BF64]" />
          </button>

          <button
            onClick={() => {
              onClose();
              const el = document.getElementById('philosophy-section');
              el?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="w-full flex items-center justify-between p-3.5 rounded-xl hover:bg-[#1A1610] text-[#FAF8F5] hover:text-[#E4BF64] transition-all group text-left cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <Wine className="w-4 h-4 text-[#E4BF64]" />
              <span className="text-sm font-medium">Our Philosophy & Cellar</span>
            </div>
            <ChevronRight className="w-4 h-4 text-[#4E4434] group-hover:text-[#E4BF64]" />
          </button>
        </div>

        {/* Location, Contact & Quick Booking */}
        <div className="pt-6 border-t border-[#211C15] space-y-4">
          <div className="space-y-2 text-xs text-[#8E8678]">
            <div className="flex items-start gap-2">
              <MapPin className="w-3.5 h-3.5 text-[#E4BF64] flex-none mt-0.5" />
              <span>{RESTAURANT_DETAILS.address}</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-3.5 h-3.5 text-[#E4BF64] flex-none" />
              <span>{RESTAURANT_DETAILS.phone}</span>
            </div>
          </div>

          <button
            onClick={() => handleNavAction(onOpenReservations)}
            className="w-full py-3 rounded-full bg-[#E4BF64] text-[#0B0A08] font-bold text-xs tracking-wider uppercase hover:bg-[#F3D78A] transition-all cursor-pointer shadow-md"
          >
            Book Table
          </button>
        </div>
      </div>
    </div>
  );
};

