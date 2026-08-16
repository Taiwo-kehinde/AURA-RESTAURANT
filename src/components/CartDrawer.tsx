import React, { useState, useEffect } from 'react';
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight, Check, Sparkles, Utensils, ArrowLeft } from 'lucide-react';
import { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (itemId: string, newQty: number) => void;
  onRemoveItem: (itemId: string) => void;
  onClearCart: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}) => {
  const [diningMode, setDiningMode] = useState<'table' | 'preorder'>('table');
  const [tableNumber, setTableNumber] = useState<string>('04');
  const [isOrdered, setIsOrdered] = useState<boolean>(false);
  const [orderCode, setOrderCode] = useState<string>('');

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

  const subtotal = items.reduce((acc, curr) => acc + curr.item.price * curr.quantity, 0);
  const serviceCharge = Math.round(subtotal * 0.125 * 100) / 100;
  const grandTotal = Math.round((subtotal + serviceCharge) * 100) / 100;

  const handleCompleteOrder = () => {
    setOrderCode(`AURA-ORD-${Math.floor(1000 + Math.random() * 9000)}`);
    setIsOrdered(true);
  };

  const handleResetAndClose = () => {
    setIsOrdered(false);
    onClearCart();
    onClose();
  };

  return (
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
      className="fixed inset-0 z-50 flex justify-end bg-black/80 backdrop-blur-sm transition-all duration-300"
    >
      <div className="relative w-full max-w-md h-full bg-[#110F0C] border-l border-[#292319] shadow-2xl flex flex-col justify-between overflow-hidden text-left animate-in slide-in-from-right duration-300">
        {/* Drawer Header */}
        <div className="p-4 sm:p-5 border-b border-[#211D16] flex items-center justify-between bg-[#15130F]">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-[#E4BF64]/20 border border-[#E4BF64]/50 flex items-center justify-center text-[#E4BF64]">
              <ShoppingBag className="w-4 h-4" />
            </div>
            <div>
              <span className="text-[10px] tracking-[0.25em] uppercase text-[#E4BF64] font-semibold block">
                YOUR SELECTIONS
              </span>
              <h3 className="font-serif-cormorant text-lg sm:text-xl text-[#FAF8F5] font-medium">
                Artisanal Dining Bag
              </h3>
            </div>
          </div>

          <button
            onClick={onClose}
            aria-label="Close bag"
            className="p-2 rounded-full text-[#B5AD9E] hover:text-[#FAF8F5] bg-[#1E1B15] border border-[#332D22] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {isOrdered ? (
          /* Order Placed Success View */
          <div className="flex-1 p-6 flex flex-col justify-center items-center text-center space-y-5">
            <div className="w-16 h-16 rounded-full bg-[#E4BF64]/20 border border-[#E4BF64] flex items-center justify-center text-[#E4BF64]">
              <Check className="w-8 h-8 stroke-[2.5]" />
            </div>

            <div className="space-y-1.5">
              <span className="text-xs uppercase tracking-[0.25em] text-[#E4BF64] font-semibold">
                ORDER DISPATCHED
              </span>
              <h4 className="font-serif-cormorant text-2xl text-[#FAF8F5]">
                {diningMode === 'table' ? `Sent to Table #${tableNumber}` : 'Pre-Order Logged'}
              </h4>
              <p className="text-xs text-[#C5BCAB] max-w-xs mx-auto leading-relaxed">
                The executive chef and sommelier are preparing your dishes with precision.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#1A1712] border border-[#352D20] text-center w-full max-w-xs space-y-1">
              <span className="text-[11px] text-[#8E8678] uppercase tracking-wider block">Service Order Code</span>
              <span className="font-mono text-base text-[#E4BF64] font-bold">{orderCode}</span>
            </div>

            <button
              onClick={handleResetAndClose}
              className="w-full py-3.5 rounded-full bg-[#E4BF64] text-[#0B0A08] font-bold text-sm tracking-wider uppercase hover:bg-[#F3D78A] transition-all cursor-pointer shadow-lg flex items-center justify-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Return to Main Page</span>
            </button>
          </div>
        ) : items.length === 0 ? (
          /* Empty Bag */
          <div className="flex-1 p-6 flex flex-col justify-center items-center text-center space-y-4 text-[#8E8678]">
            <ShoppingBag className="w-12 h-12 stroke-[1.2] text-[#4E4434]" />
            <p className="text-base text-[#C5BCAB]">Your dining bag is currently empty.</p>
            <p className="text-xs text-[#8E8678] max-w-xs">
              Explore our curated chef’s selection or full artisanal menu to add handcrafted delicacies.
            </p>
            <button
              onClick={onClose}
              className="px-6 py-2.5 rounded-full bg-[#1C1812] border border-[#383022] text-[#E4BF64] text-xs font-semibold uppercase tracking-wider hover:bg-[#252018] cursor-pointer"
            >
              Return to Main Page
            </button>
          </div>
        ) : (
          /* Items List */
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {/* Dining Mode Selector */}
            <div className="p-1 rounded-xl bg-[#181510] border border-[#2B2419] flex gap-1">
              <button
                type="button"
                onClick={() => setDiningMode('table')}
                className={`flex-1 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  diningMode === 'table'
                    ? 'bg-[#E4BF64] text-[#0B0A08] font-semibold shadow-sm'
                    : 'text-[#B5AD9E] hover:text-[#FAF8F5]'
                }`}
              >
                In-Restaurant Table
              </button>
              <button
                type="button"
                onClick={() => setDiningMode('preorder')}
                className={`flex-1 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  diningMode === 'preorder'
                    ? 'bg-[#E4BF64] text-[#0B0A08] font-semibold shadow-sm'
                    : 'text-[#B5AD9E] hover:text-[#FAF8F5]'
                }`}
              >
                Reservation Pre-Order
              </button>
            </div>

            {diningMode === 'table' && (
              <div className="flex items-center justify-between p-3 rounded-xl bg-[#16130E] border border-[#2B2419] text-xs">
                <span className="text-[#C5BCAB] flex items-center gap-1.5">
                  <Utensils className="w-3.5 h-3.5 text-[#E4BF64]" />
                  <span>Table Number:</span>
                </span>
                <input
                  type="text"
                  value={tableNumber}
                  onChange={(e) => setTableNumber(e.target.value)}
                  className="w-16 text-center bg-[#201B13] border border-[#3E3424] rounded-lg py-1 text-sm font-mono text-[#E4BF64] focus:outline-none focus:border-[#E4BF64]"
                />
              </div>
            )}

            {/* Cart Items List */}
            <div className="space-y-3">
              {items.map(({ item, quantity, notes }) => (
                <div
                  key={item.id}
                  className="p-3.5 rounded-xl bg-[#16130E] border border-[#262016] flex gap-3 items-start"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    referrerPolicy="no-referrer"
                    className="w-16 h-16 rounded-lg object-cover flex-none bg-[#201C15]"
                  />

                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start gap-1">
                      <h4 className="font-serif-cormorant text-base text-[#FAF8F5] font-medium truncate">
                        {item.name}
                      </h4>
                      <button
                        onClick={() => onRemoveItem(item.id)}
                        className="text-[#6F675A] hover:text-red-400 p-1 transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="text-xs text-[#E4BF64] font-mono font-medium mt-0.5">
                      ${item.price} each
                    </div>

                    {/* Quantity Selector */}
                    <div className="flex items-center justify-between mt-2 pt-2 border-t border-[#221C14]">
                      <div className="flex items-center gap-2 bg-[#201B13] rounded-lg px-2 py-0.5 border border-[#30281C]">
                        <button
                          onClick={() => onUpdateQuantity(item.id, quantity - 1)}
                          className="text-[#B5AD9E] hover:text-[#FAF8F5] p-0.5"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-xs font-mono text-[#FAF8F5] w-4 text-center">
                          {quantity}
                        </span>
                        <button
                          onClick={() => onUpdateQuantity(item.id, quantity + 1)}
                          className="text-[#B5AD9E] hover:text-[#FAF8F5] p-0.5"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <span className="font-mono text-xs font-semibold text-[#FAF8F5]">
                        ${item.price * quantity}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Drawer Bottom Price Breakdown & Action */}
        {!isOrdered && items.length > 0 && (
          <div className="p-5 border-t border-[#211D16] bg-[#14120E] space-y-3">
            <div className="space-y-1.5 text-xs text-[#C5BCAB]">
              <div className="flex justify-between">
                <span>Items Subtotal</span>
                <span className="font-mono text-[#FAF8F5]">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-[#8E8678]">
                <span>Artisanal Service & Gratuity (12.5%)</span>
                <span className="font-mono">${serviceCharge.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm font-semibold text-[#FAF8F5] pt-1.5 border-t border-[#262016]">
                <span>Total Experience</span>
                <span className="font-mono text-[#E4BF64] text-base">${grandTotal.toFixed(2)}</span>
              </div>
            </div>

            <button
              onClick={handleCompleteOrder}
              className="w-full py-3.5 rounded-full bg-[#E4BF64] hover:bg-[#F3D78A] active:scale-[0.99] text-[#0B0A08] font-bold text-sm tracking-[0.14em] uppercase transition-all shadow-lg hover:shadow-[#E4BF64]/20 flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Send Order to Chef</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

