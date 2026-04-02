import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '../utils';

interface BistroCalendarProps {
  selectedDate: Date;
  onDateChange: (date: Date) => void;
}

const DAYS = ['MO', 'TU', 'WE', 'TH', 'FR', 'SA', 'SU'];
const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

const BistroCalendar: React.FC<BistroCalendarProps> = ({ selectedDate, onDateChange }) => {
  const [viewDate, setViewDate] = useState(new Date(selectedDate.getFullYear(), selectedDate.getMonth(), 1));

  const daysInMonth = (year: number, month: number) => new Date(year, month + 1, 0).getDate();
  const startDay = (year: number, month: number) => {
    let day = new Date(year, month, 1).getDay();
    return day === 0 ? 6 : day - 1; // Adjust for Monday start
  };

  const handlePrevMonth = () => {
    setViewDate(new Date(viewDate.getFullYear(), viewDate.getMonth() - 1, 1));
  };

  const handleNextMonth = () => {
    setViewDate(new Date(viewDate.getFullYear(), viewDate.getMonth() + 1, 1));
  };

  const currentMonthDays = daysInMonth(viewDate.getFullYear(), viewDate.getMonth());
  const prevMonthPadding = startDay(viewDate.getFullYear(), viewDate.getMonth());
  
  // Previous month dates for padding
  const prevMonth = new Date(viewDate.getFullYear(), viewDate.getMonth() - 1, 1);
  const prevMonthDays = daysInMonth(prevMonth.getFullYear(), prevMonth.getMonth());

  const days = [];
  
  // Padding from prev month
  for (let i = prevMonthPadding - 1; i >= 0; i--) {
    days.push({ day: prevMonthDays - i, month: 'prev' });
  }
  
  // Current month days
  for (let i = 1; i <= currentMonthDays; i++) {
    days.push({ day: i, month: 'current' });
  }

  // Padding for next month to fill the grid (6 weeks * 7 days = 42)
  const remaining = 42 - days.length;
  for (let i = 1; i <= remaining; i++) {
    days.push({ day: i, month: 'next' });
  }

  return (
    <div className="bg-white p-8 rounded-[40px] shadow-sm border border-text-main/5 w-full">
      <div className="flex justify-between items-center mb-8 px-2">
        <h3 className="text-2xl font-extrabold font-display">
          {MONTHS[viewDate.getMonth()]} {viewDate.getFullYear()}
        </h3>
        <div className="flex gap-4">
          <button onClick={handlePrevMonth} className="p-2 hover:bg-neutral-bg rounded-xl transition-all"><ChevronLeft size={20} /></button>
          <button onClick={handleNextMonth} className="p-2 hover:bg-neutral-bg rounded-xl transition-all"><ChevronRight size={20} /></button>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-y-4 text-center">
        {DAYS.map(d => (
          <div key={d} className="text-[12px] font-extrabold text-text-muted mb-4 opacity-70 tracking-widest">{d}</div>
        ))}
        
        {days.map((d, i) => {
          const isSelected = d.month === 'current' && 
                            d.day === selectedDate.getDate() && 
                            viewDate.getMonth() === selectedDate.getMonth() && 
                            viewDate.getFullYear() === selectedDate.getFullYear();
          
          return (
            <button
              key={i}
              disabled={d.month !== 'current'}
              onClick={() => onDateChange(new Date(viewDate.getFullYear(), viewDate.getMonth(), d.day))}
              className={cn(
                "relative h-12 w-full flex items-center justify-center text-[15px] font-extrabold transition-all rounded-2xl",
                d.month !== 'current' ? "text-text-muted opacity-20" : "text-text-main hover:bg-neutral-bg",
                isSelected && "bg-primary-mint text-text-main shadow-sm scale-110"
              )}
            >
              {d.day}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default BistroCalendar;
