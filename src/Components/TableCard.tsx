import React from 'react';
import { User, Clock, Receipt, Bookmark, Plus } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface TableCardProps {
  id: string;
  status: 'occupied' | 'empty' | 'bill-printed' | 'reserved';
  amount?: string;
  guests?: number;
  time?: string;
  reservedName?: string;
  onClick?: () => void;
}

const TableCard: React.FC<TableCardProps> = ({ 
  id, 
  status, 
  amount, 
  guests, 
  time, 
  reservedName,
  onClick 
}) => {
  const isOccupied = status === 'occupied';
  const isBilled = status === 'bill-printed';
  const isReserved = status === 'reserved';
  const isEmpty = status === 'empty';

  return (
    <div 
      onClick={onClick}
      className={cn(
        "relative flex flex-col justify-between min-h-[160px] p-6 cursor-pointer transition-all duration-200 active:scale-95 rounded-2xl",
        isEmpty ? "bg-white border-2 border-dashed border-border-subtle text-text-muted" : "shadow-card text-white",
        isOccupied && "bg-primary-mint",
        isBilled && "bg-secondary-yellow text-text-main",
        isReserved && "bg-tertiary-coral",
        !isEmpty && "hover:shadow-neubrutalism-hover hover:-translate-y-1"
      )}
    >
      <div className="flex justify-between items-start">
        <div>
           <h3 className="text-2xl font-extrabold leading-none">{id}</h3>
           <p className="text-[12px] font-bold uppercase opacity-80 mt-1">Table</p>
        </div>
        {!isEmpty && time && (
          <div className="bg-black/15 px-2 py-1 rounded-xl text-[11px] font-bold">
            {time}
          </div>
        )}
      </div>

      <div className="mt-auto">
        {(isOccupied || isBilled) ? (
          <>
            <p className="text-2xl font-bold mb-1">${amount}</p>
            <div className="flex items-center gap-1 opacity-80 text-[12px]">
               <User size={14} /> {guests} Guests
            </div>
            {isBilled && (
              <p className="text-[11px] italic mt-1 font-medium">Awaiting Payment</p>
            )}
          </>
        ) : isReserved ? (
          <>
             <p className="text-[14px] font-bold mb-1">RESERVED</p>
             <p className="text-[16px] font-bold truncate">{reservedName}</p>
             <p className="text-[12px] opacity-80">{guests} pax</p>
          </>
        ) : (
          <div className="flex justify-center py-2">
             <div className="w-10 h-10 rounded-full border-2 border-border-subtle flex items-center justify-center text-border-subtle">
                <Plus size={24} />
             </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TableCard;
