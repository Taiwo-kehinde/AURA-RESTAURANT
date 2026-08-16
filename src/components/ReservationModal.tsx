import React, { useState, useEffect } from 'react';
import { X, Calendar, Clock, Users, CheckCircle, Sparkles, MapPin, ChevronRight, Phone, Mail, User, ArrowLeft, BookmarkCheck } from 'lucide-react';
import { Reservation } from '../types';
import { RESTAURANT_DETAILS } from '../data/menuData';

interface ReservationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirmReservation: (reservation: Reservation) => void;
}

export const ReservationModal: React.FC<ReservationModalProps> = ({
  isOpen,
  onClose,
  onConfirmReservation,
}) => {
  const [activeTab, setActiveTab] = useState<'new' | 'my_bookings'>('new');
  const [partySize, setPartySize] = useState<number>(2);
  const [selectedDate, setSelectedDate] = useState<string>(() => {
    const today = new Date();
    today.setDate(today.getDate() + 1);
    return today.toISOString().split('T')[0];
  });
  const [selectedTime, setSelectedTime] = useState<string>('19:30');
  const [seatingArea, setSeatingArea] = useState<Reservation['seatingArea']>('main_dining');
  const [occasion, setOccasion] = useState<string>('Casual Dining');
  const [guestName, setGuestName] = useState<string>('');
  const [guestEmail, setGuestEmail] = useState<string>('');
  const [guestPhone, setGuestPhone] = useState<string>('');
  const [specialRequests, setSpecialRequests] = useState<string>('');
  const [isSuccess, setIsSuccess] = useState<boolean>(false);
  const [confirmedData, setConfirmedData] = useState<Reservation | null>(null);
  const [savedReservations, setSavedReservations] = useState<Reservation[]>([]);

  // Listen for Escape key to easily return to home screen
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        handleResetAndClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  if (!isOpen) return null;

  const timeSlots = [
    { time: '17:30', period: 'Dinner Opening', tag: 'Early' },
    { time: '18:15', period: 'Main Dinner', tag: 'Popular' },
    { time: '19:30', period: 'Prime Seating', tag: 'Chef Choice' },
    { time: '20:15', period: 'Prime Seating', tag: 'Popular' },
    { time: '21:00', period: 'Late Supper', tag: 'Intimate' },
    { time: '21:45', period: 'Lounge & Desserts', tag: 'Late' },
  ];

  const seatingOptions = [
    { id: 'main_dining', name: 'Main Dining Sanctuary', desc: 'Warm ambient lighting, live acoustic jazz, center stage' },
    { id: 'terrace', name: 'Glasshouse Terrace', desc: 'Botanical garden views with heated private canopy' },
    { id: 'chefs_counter', name: 'Chef’s Omakase Counter', desc: 'Front-row view of live fire cooking & direct plating' },
    { id: 'wine_vault', name: 'Sommelier Wine Vault', desc: 'Surrounded by historic Grand Cru vintages (Exclusive)' },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName || !guestEmail) return;

    const newReservation: Reservation = {
      id: `res-${Date.now()}`,
      confirmationCode: `AUR-${Math.floor(100000 + Math.random() * 900000)}`,
      guestName,
      guestEmail,
      guestPhone: guestPhone || '+44 7700 900123',
      partySize,
      date: selectedDate,
      timeSlot: selectedTime,
      seatingArea,
      occasion,
      specialRequests,
      status: 'confirmed',
      createdAt: new Date().toISOString(),
    };

    setConfirmedData(newReservation);
    setSavedReservations((prev) => [newReservation, ...prev]);
    setIsSuccess(true);
    onConfirmReservation(newReservation);
  };

  const handleResetAndClose = () => {
    setIsSuccess(false);
    onClose();
  };

  return (
    <div
      id="reservation-center-modal"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          handleResetAndClose();
        }
      }}
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/80 backdrop-blur-md overflow-y-auto"
    >
      <div className="relative w-full max-w-2xl bg-[#12100C] border border-[#2D271E] rounded-3xl p-5 sm:p-8 shadow-2xl text-left my-6">
        {/* Top Header with Return Button and Close Button */}
        <div className="flex items-center justify-between pb-4 mb-4 border-b border-[#211C15]">
          <button
            id="btn-return-to-page"
            onClick={handleResetAndClose}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#1A1611] hover:bg-[#252018] border border-[#352C1F] text-[#E4BF64] text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer hover:border-[#E4BF64]/40"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to Main Page</span>
          </button>

          <button
            id="btn-close-reservation"
            onClick={handleResetAndClose}
            aria-label="Close Reservation Center"
            className="p-2 rounded-full text-[#B5AD9E] hover:text-[#FAF8F5] bg-[#1E1B15] border border-[#332D22] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Switcher if reservations exist */}
        {savedReservations.length > 0 && !isSuccess && (
          <div className="flex gap-2 mb-6 p-1 rounded-xl bg-[#181510] border border-[#2B2419]">
            <button
              type="button"
              onClick={() => setActiveTab('new')}
              className={`flex-1 py-2 rounded-lg text-xs font-medium transition-all ${
                activeTab === 'new'
                  ? 'bg-[#E4BF64] text-[#0B0A08] font-bold shadow-sm'
                  : 'text-[#B5AD9E] hover:text-[#FAF8F5]'
              }`}
            >
              New Reservation
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('my_bookings')}
              className={`flex-1 py-2 rounded-lg text-xs font-medium transition-all flex items-center justify-center gap-1.5 ${
                activeTab === 'my_bookings'
                  ? 'bg-[#E4BF64] text-[#0B0A08] font-bold shadow-sm'
                  : 'text-[#B5AD9E] hover:text-[#FAF8F5]'
              }`}
            >
              <BookmarkCheck className="w-3.5 h-3.5" />
              <span>My Active Bookings ({savedReservations.length})</span>
            </button>
          </div>
        )}

        {isSuccess && confirmedData ? (
          /* Confirmation Success Card */
          <div className="text-center py-4 space-y-6">
            <div className="w-16 h-16 rounded-full bg-[#E4BF64]/20 border border-[#E4BF64] mx-auto flex items-center justify-center text-[#E4BF64]">
              <CheckCircle className="w-8 h-8" />
            </div>

            <div className="space-y-2">
              <span className="text-xs uppercase tracking-[0.25em] text-[#E4BF64] font-semibold">
                RESERVATION CONFIRMED
              </span>
              <h3 className="font-serif-cormorant text-3xl sm:text-4xl text-[#FAF8F5]">
                We Look Forward to Welcoming You
              </h3>
              <p className="text-sm text-[#C5BCAB] max-w-md mx-auto font-light">
                A formal invitation and reservation pass has been dispatched to{' '}
                <span className="text-[#FAF8F5] font-medium">{confirmedData.guestEmail}</span>.
              </p>
            </div>

            {/* Ticket Card */}
            <div className="p-6 rounded-2xl bg-[#181510] border border-[#3A3326] space-y-4 max-w-md mx-auto text-left">
              <div className="flex justify-between items-center border-b border-[#2C271E] pb-3">
                <span className="font-cinzel tracking-[0.2em] text-[#E4BF64] text-lg font-semibold">
                  AURA
                </span>
                <span className="font-mono text-xs px-2.5 py-1 rounded bg-[#242018] text-[#E8E4DC] border border-[#3E3627]">
                  {confirmedData.confirmationCode}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 text-sm">
                <div>
                  <span className="text-xs text-[#8E8678] block">Date & Time</span>
                  <span className="text-[#FAF8F5] font-medium">
                    {new Date(confirmedData.date).toLocaleDateString('en-US', {
                      weekday: 'short',
                      month: 'short',
                      day: 'numeric',
                    })}{' '}
                    at {confirmedData.timeSlot}
                  </span>
                </div>
                <div>
                  <span className="text-xs text-[#8E8678] block">Guests</span>
                  <span className="text-[#FAF8F5] font-medium">{confirmedData.partySize} Persons</span>
                </div>
                <div>
                  <span className="text-xs text-[#8E8678] block">Sanctuary</span>
                  <span className="text-[#E4BF64] font-medium capitalize">
                    {confirmedData.seatingArea.replace('_', ' ')}
                  </span>
                </div>
                <div>
                  <span className="text-xs text-[#8E8678] block">Primary Guest</span>
                  <span className="text-[#FAF8F5] font-medium">{confirmedData.guestName}</span>
                </div>
              </div>

              <div className="pt-2 border-t border-[#2C271E] flex items-center gap-2 text-xs text-[#8E8678]">
                <MapPin className="w-3.5 h-3.5 text-[#E4BF64]" />
                <span>{RESTAURANT_DETAILS.address}</span>
              </div>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-center max-w-md mx-auto">
              <button
                id="btn-return-home-confirmed"
                onClick={handleResetAndClose}
                className="w-full py-3.5 rounded-full bg-[#E4BF64] text-[#0B0A08] font-bold text-sm tracking-wider uppercase hover:bg-[#F3D78A] transition-all cursor-pointer shadow-lg flex items-center justify-center gap-2"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Return to Main Page</span>
              </button>
            </div>
          </div>
        ) : activeTab === 'my_bookings' ? (
          /* My Bookings View */
          <div className="space-y-4">
            <h3 className="font-serif-cormorant text-2xl text-[#FAF8F5]">
              Your Active Reservations
            </h3>
            <div className="space-y-3 max-h-[50vh] overflow-y-auto">
              {savedReservations.map((res) => (
                <div
                  key={res.id}
                  className="p-4 rounded-2xl bg-[#181510] border border-[#2F271B] space-y-2"
                >
                  <div className="flex justify-between items-center">
                    <span className="font-mono text-xs text-[#E4BF64] font-bold">
                      {res.confirmationCode}
                    </span>
                    <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-medium">
                      Confirmed
                    </span>
                  </div>
                  <div className="text-sm text-[#FAF8F5] font-medium">
                    {new Date(res.date).toLocaleDateString('en-US', {
                      weekday: 'short',
                      month: 'short',
                      day: 'numeric',
                    })}{' '}
                    at {res.timeSlot} • {res.partySize} Guests
                  </div>
                  <div className="text-xs text-[#8E8678]">
                    Guest: {res.guestName} ({res.guestEmail}) • Area: {res.seatingArea.replace('_', ' ')}
                  </div>
                </div>
              ))}
            </div>
            <button
              onClick={handleResetAndClose}
              className="w-full py-3.5 rounded-full bg-[#E4BF64] text-[#0B0A08] font-bold text-sm tracking-wider uppercase hover:bg-[#F3D78A] transition-all cursor-pointer shadow-lg flex items-center justify-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Main Page</span>
            </button>
          </div>
        ) : (
          /* Form Step */
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-1">
              <span className="text-[#E4BF64] tracking-[0.25em] text-xs font-semibold uppercase">
                TABLE RESERVATION CENTER
              </span>
              <h2 className="font-serif-cormorant text-2xl sm:text-3xl text-[#FAF8F5] font-normal">
                Reserve Your Dining Experience
              </h2>
            </div>

            {/* Guests Selector */}
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-wider text-[#B5AD9E] flex items-center gap-2">
                <Users className="w-4 h-4 text-[#E4BF64]" />
                <span>Number of Guests</span>
              </label>
              <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
                {[1, 2, 3, 4, 5, 6, 7, 8].map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setPartySize(size)}
                    className={`flex-none w-11 h-11 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                      partySize === size
                        ? 'bg-[#E4BF64] text-[#0B0A08] font-bold shadow-md shadow-[#E4BF64]/20'
                        : 'bg-[#181510] text-[#B5AD9E] border border-[#2D271E] hover:border-[#4E4331]'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Date & Time Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Date Selection */}
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-wider text-[#B5AD9E] flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-[#E4BF64]" />
                  <span>Select Date</span>
                </label>
                <input
                  type="date"
                  value={selectedDate}
                  min={new Date().toISOString().split('T')[0]}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="w-full bg-[#181510] border border-[#2D271E] rounded-xl px-4 py-2.5 text-sm text-[#FAF8F5] focus:outline-none focus:border-[#E4BF64]"
                  required
                />
              </div>

              {/* Occasion */}
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-wider text-[#B5AD9E] flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#E4BF64]" />
                  <span>Occasion</span>
                </label>
                <select
                  value={occasion}
                  onChange={(e) => setOccasion(e.target.value)}
                  className="w-full bg-[#181510] border border-[#2D271E] rounded-xl px-4 py-2.5 text-sm text-[#FAF8F5] focus:outline-none focus:border-[#E4BF64]"
                >
                  <option value="Casual Dining">Casual Dining</option>
                  <option value="Anniversary Celebration">Anniversary</option>
                  <option value="Birthday Gathering">Birthday Gathering</option>
                  <option value="Business Entertaining">Business Entertaining</option>
                  <option value="Tasting Experience">Chef’s Tasting Journey</option>
                </select>
              </div>
            </div>

            {/* Time Slot Selection */}
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-wider text-[#B5AD9E] flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#E4BF64]" />
                <span>Available Seating Slots</span>
              </label>
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                {timeSlots.map((slot) => (
                  <button
                    key={slot.time}
                    type="button"
                    onClick={() => setSelectedTime(slot.time)}
                    className={`py-2 px-2 rounded-xl text-center transition-all cursor-pointer ${
                      selectedTime === slot.time
                        ? 'bg-[#E4BF64] text-[#0B0A08] font-bold shadow-md'
                        : 'bg-[#181510] text-[#B5AD9E] border border-[#2D271E] hover:border-[#4E4331]'
                    }`}
                  >
                    <span className="text-sm font-semibold block">{slot.time}</span>
                    <span className="text-[10px] opacity-80 block truncate">{slot.tag}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Atmosphere / Seating Area */}
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-wider text-[#B5AD9E]">
                Seating Atmosphere Preference
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {seatingOptions.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setSeatingArea(opt.id as Reservation['seatingArea'])}
                    className={`p-3 rounded-xl text-left border transition-all cursor-pointer ${
                      seatingArea === opt.id
                        ? 'bg-[#221D16] border-[#E4BF64] text-[#FAF8F5]'
                        : 'bg-[#181510] border-[#2D271E] text-[#B5AD9E] hover:border-[#4E4331]'
                    }`}
                  >
                    <div className="text-xs font-semibold text-[#FAF8F5] mb-0.5">{opt.name}</div>
                    <div className="text-[11px] text-[#8E8678]">{opt.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Guest Contact Details */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-xs text-[#B5AD9E] block mb-1">Full Name</label>
                <div className="relative">
                  <User className="w-4 h-4 text-[#8E8678] absolute left-3 top-3" />
                  <input
                    type="text"
                    required
                    placeholder="Lord / Lady / Name"
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    className="w-full bg-[#181510] border border-[#2D271E] rounded-xl pl-9 pr-3 py-2 text-sm text-[#FAF8F5] focus:outline-none focus:border-[#E4BF64]"
                  />
                </div>
              </div>
              <div>
                <label className="text-xs text-[#B5AD9E] block mb-1">Email for Confirmation</label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-[#8E8678] absolute left-3 top-3" />
                  <input
                    type="email"
                    required
                    placeholder="concierge@example.com"
                    value={guestEmail}
                    onChange={(e) => setGuestEmail(e.target.value)}
                    className="w-full bg-[#181510] border border-[#2D271E] rounded-xl pl-9 pr-3 py-2 text-sm text-[#FAF8F5] focus:outline-none focus:border-[#E4BF64]"
                  />
                </div>
              </div>
            </div>

            {/* Special Dietary & Wine Notes */}
            <div>
              <label className="text-xs text-[#B5AD9E] block mb-1">Dietary Requirements or Wine Pairing Notes</label>
              <textarea
                rows={2}
                placeholder="E.g., Truffle preference, shellfish allergy, champagne celebration upon arrival..."
                value={specialRequests}
                onChange={(e) => setSpecialRequests(e.target.value)}
                className="w-full bg-[#181510] border border-[#2D271E] rounded-xl px-3 py-2 text-sm text-[#FAF8F5] focus:outline-none focus:border-[#E4BF64]"
              />
            </div>

            {/* Dual Action Buttons (Confirm + Cancel to Main Page) */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                type="button"
                onClick={handleResetAndClose}
                className="w-full sm:w-1/3 py-3.5 rounded-full bg-[#181510] hover:bg-[#242018] text-[#C5BCAB] hover:text-[#FAF8F5] border border-[#332B1E] font-medium text-xs tracking-wider uppercase transition-all flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Cancel</span>
              </button>

              <button
                type="submit"
                className="w-full sm:w-2/3 py-3.5 rounded-full bg-[#E4BF64] hover:bg-[#F3D78A] active:scale-[0.99] text-[#0B0A08] font-bold text-sm tracking-[0.14em] uppercase transition-all shadow-lg hover:shadow-[#E4BF64]/20 cursor-pointer"
              >
                Confirm Reservation
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

