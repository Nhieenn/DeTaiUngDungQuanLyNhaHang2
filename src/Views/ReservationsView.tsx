import React, { useState } from 'react';
import { Search, Bell, User, Settings, Clock, UserPlus, FileText, CheckCircle2 } from 'lucide-react';
import BistroCalendar from '../Components/BistroCalendar';
import { useReservationStore } from '../Store/reservationStore';
import { cn } from '../utils';

const ReservationsView: React.FC = () => {
  const { selectedDate, setSelectedDate, selectedSlot, setSelectedSlot, addReservation } = useReservationStore();
  const [guestName, setGuestName] = useState('');
  const [pax, setPax] = useState('2 Guests');
  const [notes, setNotes] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  const timeSlots = [
    '18:00', '18:30', '19:00',
    '19:30', '20:00', '20:30',
    '21:00', '21:30'
  ];

  const handleConfirm = () => {
    if (!guestName || !selectedSlot) return;
    
    addReservation({
      guestName,
      pax: parseInt(pax),
      date: selectedDate.toISOString(),
      time: selectedSlot,
      notes
    });

    setIsSuccess(true);
    setTimeout(() => {
      setIsSuccess(false);
      setGuestName('');
      setNotes('');
    }, 3000);
  };

  return (
    <div className="flex flex-col min-h-screen p-10 bg-neutral-bg font-sans overflow-hidden relative">
      {/* Success Overlay */}
      {isSuccess && (
        <div className="absolute inset-0 bg-primary-dark/95 z-50 flex flex-col items-center justify-center text-white animate-in fade-in duration-500 rounded-[40px] m-10">
           <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center text-primary-dark mb-6 animate-bounce">
              <CheckCircle2 size={56} strokeWidth={3} />
           </div>
           <h2 className="text-4xl font-extrabold font-display">Booking Confirmed</h2>
           <p className="text-md mt-2 font-medium opacity-70 italic tracking-wide uppercase">Table Secured for {guestName}</p>
        </div>
      )}

      {/* Header */}
      <header className="flex justify-between items-center mb-10 w-full shrink-0">
        <h1 className="text-[32px] font-extrabold font-display leading-none">Reservations Hub</h1>
        
        <div className="flex items-center gap-10">
          <div className="relative w-[340px]">
             <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" />
             <input 
              type="text" 
              placeholder="Search guests..." 
              className="w-full pl-12 pr-4 py-2.5 bg-[#E0E0E0] border-none outline-none rounded-2xl text-[14px]"
            />
          </div>
          
          <div className="text-center">
            <p className="text-[14px] font-extrabold leading-tight">Oct 24, 2023</p>
            <p className="text-[12px] text-text-muted mt-0.5 font-medium">12:45 PM</p>
          </div>
          <div className="flex gap-4">
             <button className="p-3 bg-white/50 rounded-2xl text-text-main"><User size={20} /></button>
             <button className="p-3 bg-white/50 rounded-2xl text-text-main"><Settings size={20} /></button>
          </div>
        </div>
      </header>

      {/* Main Grid */}
      <div className="flex-1 grid grid-cols-12 gap-10 overflow-hidden">
        
        {/* Left Column (Selector) */}
        <div className="col-span-4 flex flex-col gap-10 overflow-auto pr-4 -mr-4 pb-10">
          <BistroCalendar 
            selectedDate={selectedDate} 
            onDateChange={setSelectedDate} 
          />

          <div className="bg-neutral-sidebar/30 p-8 rounded-[40px] border border-text-main/5">
            <div className="flex items-center gap-3 mb-6">
              <Clock size={20} className="text-primary-dark" />
              <h3 className="text-xl font-extrabold font-display">Available Slots</h3>
            </div>
            <div className="grid grid-cols-3 gap-4">
              {timeSlots.map(slot => (
                <button
                  key={slot}
                  onClick={() => setSelectedSlot(slot)}
                  className={cn(
                    "py-3.5 rounded-2xl font-extrabold text-[14px] transition-all hover:scale-105 active:scale-95 shadow-sm",
                    selectedSlot === slot 
                      ? "bg-primary-dark text-white shadow-neubrutalism translate-y-[-2px]" 
                      : slot === '20:00' ? "bg-white/40 text-text-muted opacity-30 cursor-not-allowed" : "bg-white text-text-main"
                  )}
                >
                  {slot}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column (Form) */}
        <div className="col-span-8 bg-white p-12 rounded-[48px] border-4 border-text-main/5 flex flex-col relative overflow-hidden">
          <div className="flex justify-between items-start mb-10">
            <div>
              <h2 className="text-[42px] font-extrabold font-display leading-none text-text-main">New Reservation</h2>
              <p className="text-[14px] text-text-muted mt-3 font-medium italic opacity-70">Fill in the details to secure the table</p>
            </div>
            <span className="bg-secondary-yellow text-text-main text-[10px] font-extrabold px-3 py-1.5 rounded-full uppercase tracking-widest shadow-sm">
              HIGH DEMAND
            </span>
          </div>

          <div className="space-y-10 flex-1">
            <div className="space-y-3">
              <label className="text-[12px] font-extrabold uppercase tracking-widest text-text-muted ml-1">Guest Name</label>
              <div className="relative group">
                <input 
                  type="text" 
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder="e.g. Julianne Moore"
                  className="w-full bg-neutral-bg/50 border-2 border-transparent px-8 py-5 rounded-3xl text-[18px] font-extrabold outline-none transition-all focus:bg-white focus:border-primary-mint"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-8">
              <div className="space-y-3">
                <label className="text-[12px] font-extrabold uppercase tracking-widest text-text-muted ml-1">Pax (Number of guests)</label>
                <select 
                  value={pax}
                  onChange={(e) => setPax(e.target.value)}
                  className="w-full bg-neutral-bg/50 border-2 border-transparent px-8 py-5 rounded-3xl text-[16px] font-extrabold outline-none appearance-none"
                >
                  <option>1 Guest</option>
                  <option>2 Guests</option>
                  <option>4 Guests</option>
                  <option>6 Guests</option>
                </select>
              </div>
              <div className="space-y-3">
                <label className="text-[12px] font-extrabold uppercase tracking-widest text-text-muted ml-1">Time Preference</label>
                <div className="w-full bg-neutral-bg/50 border-2 border-transparent px-8 py-5 rounded-3xl text-[16px] font-extrabold text-text-main flex items-center justify-between">
                  {selectedSlot || '--:--'}
                  <Clock size={18} className="text-text-muted" />
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <label className="text-[12px] font-extrabold uppercase tracking-widest text-text-muted ml-1">Notes & Special Requests</label>
              <textarea 
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={4}
                placeholder="Allergies, anniversaries, or seating preferences..."
                className="w-full bg-neutral-bg/50 border-2 border-transparent px-8 py-5 rounded-3xl text-[16px] font-bold italic outline-none transition-all focus:bg-white focus:border-primary-mint resize-none"
              />
            </div>
          </div>

          <div className="mt-10">
            <button 
              onClick={handleConfirm}
              className="w-full bg-primary-dark text-white py-6 rounded-3xl font-extrabold text-[20px] shadow-neubrutalism hover:bg-primary-mint hover:text-text-main transition-all flex items-center justify-center gap-3 group"
            >
              Confirm Booking
              <CheckCircle2 size={24} className="group-hover:scale-125 transition-transform" />
            </button>
            <p className="text-center text-[11px] text-text-muted mt-6 font-medium italic opacity-60">
              By confirming, a notification will be sent to the guest's contact number.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReservationsView;
