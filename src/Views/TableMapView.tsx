import React from 'react';
import { Search, Bell, User, Settings, Plus, LayoutDashboard } from 'lucide-react';
import TableCard from '../Components/TableCard';
import { useTableStore } from '../Store/tableStore';

interface TableMapViewProps {
  onTableSelect?: (tableId: string) => void;
}

const TableMapView: React.FC<TableMapViewProps> = ({ onTableSelect }) => {
  const { tables } = useTableStore();
  return (
    <div className="flex flex-col min-h-screen p-10 bg-neutral-bg font-sans">
      {/* Header */}
      <header className="flex justify-between items-center mb-10 w-full">
        <div className="relative w-[340px]">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" />
          <input 
            type="text" 
            placeholder="Search tables or guest..." 
            className="w-full pl-12 pr-4 py-2.5 bg-[#E0E0E0] border-none outline-none rounded-2xl text-[14px]"
          />
        </div>
        
        <div className="flex items-center gap-10">
          <div className="text-center">
            <p className="text-[14px] font-extrabold leading-tight">Monday, Oct 24</p>
            <p className="text-[12px] text-text-muted mt-0.5 font-medium">12:45 PM • Shift #42</p>
          </div>
          <div className="flex gap-4">
            <button className="p-3 bg-white/50 rounded-2xl text-text-main hover:bg-white transition-all">
              <Bell size={20} />
            </button>
            <button className="p-3 bg-white/50 rounded-2xl text-text-main hover:bg-white transition-all">
              <User size={20} />
            </button>
            <button className="p-3 bg-white/50 rounded-2xl text-text-main hover:bg-white transition-all">
              <Settings size={20} />
            </button>
          </div>
        </div>
      </header>

      {/* Main Dining Room Section */}
      <main className="flex-1">
        <div className="flex justify-between items-end mb-10">
          <div>
            <h2 className="text-[32px] font-extrabold font-display leading-none">Main Dining Room</h2>
            <p className="text-[14px] text-text-muted mt-1.5 font-medium italic opacity-70">12/24 Tables Active</p>
          </div>
          
          {/* Legend */}
          <div className="flex gap-4 bg-white/80 backdrop-blur-sm p-1.5 px-4 rounded-full border border-text-main/5 text-[10px] font-extrabold uppercase tracking-widest shadow-sm">
             <div className="flex items-center gap-2 pr-3 border-r border-text-main/10 last:border-0 last:pr-0">
                <span className="w-2.5 h-2.5 rounded-full border border-border-subtle bg-neutral-sidebar"></span> EMPTY
             </div>
             <div className="flex items-center gap-2 pr-3 border-r border-text-main/10 last:border-0 last:pr-0">
                <span className="w-2.5 h-2.5 rounded-full bg-primary-mint"></span> OCCUPIED
             </div>
             <div className="flex items-center gap-2 pr-3 border-r border-text-main/10 last:border-0 last:pr-0">
                <span className="w-2.5 h-2.5 rounded-full bg-secondary-yellow text-text-main"></span> BILL PRINTED
             </div>
             <div className="flex items-center gap-2 pr-3 border-r border-text-main/10 last:border-0 last:pr-0">
                <span className="w-2.5 h-2.5 rounded-full bg-tertiary-coral"></span> RESERVED
             </div>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-6 mb-12">
          {tables.map(table => (
            <div key={table.id} onClick={() => onTableSelect?.(table.id)}>
              <TableCard 
                id={table.id}
                status={table.status}
                amount={'amount' in table ? table.amount : undefined}
                guests={'guests' in table ? table.guests : undefined}
                time={'time' in table ? table.time : undefined}
                reservedName={'reservedName' in table ? table.reservedName : undefined}
              />
            </div>
          ))}
        </div>
      </main>

      {/* Summary Footer */}
      <footer className="flex gap-6 mt-auto">
        <div className="flex-1 bg-white p-10 rounded-[32px] shadow-sm border border-text-main/5 flex justify-between items-center transition-all hover:translate-y-[-2px]">
          <div>
            <h4 className="text-xl font-extrabold font-display leading-tight">Floor Overview</h4>
            <p className="text-[12px] text-text-muted mt-1 font-medium italic opacity-70">Real-time status of all dining zones</p>
            
            <div className="flex gap-4 mt-8">
              <div className="bg-[#F3F3F3] p-4 px-6 rounded-2xl min-w-[120px]">
                <p className="text-[9px] font-extrabold text-text-muted uppercase tracking-widest mb-1">Turnover Rate</p>
                <p className="text-2xl font-extrabold font-display">1.4h <span className="text-xs text-primary-mint inline text-primary-dark font-bold font-sans">avg</span></p>
              </div>
              <div className="bg-[#F3F3F3] p-4 px-6 rounded-2xl min-w-[120px]">
                <p className="text-[9px] font-extrabold text-text-muted uppercase tracking-widest mb-1">Waitlist</p>
                <p className="text-2xl font-extrabold font-display">4 <span className="text-sm font-bold font-sans">Parties</span></p>
              </div>
              <div className="bg-[#F3F3F3] p-4 px-6 rounded-2xl min-w-[120px]">
                <p className="text-[9px] font-extrabold text-text-muted uppercase tracking-widest mb-1">Revenue</p>
                <p className="text-2xl font-extrabold font-display tracking-tight">$1,280</p>
              </div>
            </div>
          </div>
          <button 
            onClick={() => alert("Transfer Table logic coming soon!")}
            className="bg-primary-dark text-white px-10 py-5 rounded-2xl font-extrabold text-[15px] shadow-neubrutalism hover:scale-[1.02] active:scale-95 transition-all"
          >
            TRANSFER TABLE
          </button>
        </div>

        <div 
          onClick={() => alert("Switching to Patio & Bar View...")}
          className="w-[320px] bg-[#E0E0E0] p-10 rounded-[32px] text-center flex flex-col justify-center items-center gap-4 group cursor-pointer hover:bg-[#D5D5D5] transition-all border border-transparent hover:border-text-main/5"
        >
           <div className="p-4 bg-white rounded-2xl shadow-sm text-text-main">
              <LayoutDashboard size={32} strokeWidth={2} />
           </div>
           <div>
              <p className="font-extrabold text-xl font-display leading-none">Switch View</p>
              <p className="text-[13px] text-text-muted mt-1.5 font-medium italic opacity-70">Patio & Bar Deck</p>
           </div>
           <div className="flex gap-2.5 mt-2">
              <div className="w-2.5 h-2.5 rounded-full bg-text-muted opacity-40"></div>
              <div className="w-2.5 h-2.5 rounded-full bg-primary-mint shadow-[0_0_10px_rgba(79,209,197,0.6)] animate-pulse"></div>
              <div className="w-2.5 h-2.5 rounded-full bg-text-muted opacity-40"></div>
           </div>
        </div>
      </footer>

      {/* Floating Action Button */}
      <button 
        onClick={() => alert("New Table/Booking configuration coming soon!")}
        className="fixed bottom-10 right-10 w-20 h-20 rounded-full bg-primary-dark text-white flex items-center justify-center shadow-2xl hover:bg-primary-mint hover:text-text-main hover:scale-110 active:scale-90 transition-all z-50"
      >
        <Plus size={40} strokeWidth={4} />
      </button>
    </div>
  );
};

export default TableMapView;
