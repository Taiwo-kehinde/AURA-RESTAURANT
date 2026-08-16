import React, { useState } from 'react';
import { X, Shield, FileText, Leaf, Briefcase } from 'lucide-react';

export const Footer: React.FC = () => {
  const [modalContent, setModalContent] = useState<{ title: string; body: string } | null>(null);

  const handleOpenInfo = (title: string, body: string) => {
    setModalContent({ title, body });
  };

  return (
    <footer id="main-footer" className="pt-16 pb-12 px-6 border-t border-[#1F1C16] bg-[#0A0907] text-center">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* AURA Brand Gold Logo */}
        <div className="flex justify-center">
          <span className="font-cinzel text-2xl sm:text-3xl tracking-[0.35em] text-[#E4BF64] font-medium pl-[0.35em]">
            AURA
          </span>
        </div>

        {/* Links Rows (Matching Screenshot) */}
        <div className="space-y-3 text-sm text-[#C5BCAB]">
          {/* Row 1 */}
          <div className="flex items-center justify-center gap-6 sm:gap-10">
            <button
              onClick={() =>
                handleOpenInfo(
                  'Privacy Policy',
                  'At AURA Artisanal Dining, your privacy and culinary preferences are safeguarded with strict discretion. We protect all reservation details and dietary preferences under the highest standards of data security.'
                )
              }
              className="hover:text-[#E4BF64] transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              onClick={() =>
                handleOpenInfo(
                  'Terms of Service',
                  'Reservations require 24 hours advance notice for cancellations. A discretionary 12.5% service charge is allocated directly to our culinary artisans and front-of-house staff.'
                )
              }
              className="hover:text-[#E4BF64] transition-colors cursor-pointer"
            >
              Terms of Service
            </button>
          </div>

          {/* Row 2 */}
          <div className="flex items-center justify-center gap-6 sm:gap-10">
            <button
              onClick={() =>
                handleOpenInfo(
                  'Sustainability & Provenance',
                  '100% of our seafood is wild-caught from certified sustainable fisheries. Our herbs and microgreens are hand-harvested daily from our biodynamic estate glasshouse in Hampshire.'
                )
              }
              className="hover:text-[#E4BF64] transition-colors cursor-pointer"
            >
              Sustainability
            </button>
            <button
              onClick={() =>
                handleOpenInfo(
                  'Careers at AURA',
                  'We are perpetually seeking dedicated sommeliers, pastry artisans, and service captains who hold an uncompromising standard for hospitality excellence.'
                )
              }
              className="hover:text-[#E4BF64] transition-colors cursor-pointer"
            >
              Careers
            </button>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-4 border-t border-[#1A1712]">
          <p className="text-xs tracking-wider text-[#6F675A] font-light">
            © 2024 AURA ARTISANAL DINING
          </p>
        </div>
      </div>

      {/* Info Modal */}
      {modalContent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="relative w-full max-w-lg bg-[#14110C] border border-[#332A1C] rounded-3xl p-6 sm:p-8 shadow-2xl text-left">
            <button
              onClick={() => setModalContent(null)}
              className="absolute top-5 right-5 p-2 rounded-full text-[#B5AD9E] hover:text-[#FAF8F5] bg-[#1E1B15] border border-[#332D22] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <span className="text-[10px] tracking-[0.25em] uppercase text-[#E4BF64] font-semibold block mb-1">
              AURA INFORMATION
            </span>
            <h3 className="font-serif-cormorant text-2xl text-[#FAF8F5] mb-3">
              {modalContent.title}
            </h3>
            <p className="text-sm text-[#C5BCAB] leading-relaxed font-light">
              {modalContent.body}
            </p>

            <button
              onClick={() => setModalContent(null)}
              className="mt-6 w-full py-2.5 rounded-full bg-[#E4BF64] text-[#0B0A08] font-semibold text-xs tracking-wider uppercase hover:bg-[#F3D78A] transition-all cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </footer>
  );
};
