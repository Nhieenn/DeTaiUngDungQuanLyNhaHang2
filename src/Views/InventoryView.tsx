import React from 'react';
import { Search, Bell, User, Settings, Settings2, FileText, Plus, ShoppingCart, Trash2, ArrowUpRight } from 'lucide-react';
import { useInventoryStore } from '../Store/inventoryStore';
import { cn } from '../utils';

const InventoryView: React.FC = () => {
  const { items, getItemStatus, getStockPercentage } = useInventoryStore();
  
  const lowStockCount = items.filter(i => (i.currentStock / i.maxStock) <= 0.25).length;
  const totalAssets = '$14,208.50';

  return (
    <div className="flex flex-col min-h-screen p-10 bg-neutral-bg font-sans overflow-hidden">
      {/* Header */}
      <header className="flex justify-between items-center mb-10 w-full shrink-0">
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
             <button className="p-3 bg-white/50 rounded-2xl text-text-main"><Bell size={20} /></button>
             <button className="p-3 bg-white/50 rounded-2xl text-text-main"><User size={20} /></button>
             <button className="p-3 bg-white/50 rounded-2xl text-text-main"><Settings size={20} /></button>
          </div>
        </div>
      </header>

      {/* Page Title & Main Actions */}
      <div className="flex justify-between items-end mb-10">
        <div>
           <h1 className="text-[40px] font-extrabold font-display leading-tight">Inventory Dashboard</h1>
           <p className="text-[14px] text-text-muted font-medium max-w-[400px] italic opacity-80">Manage your stock levels, suppliers, and BOM formulas.</p>
        </div>
        <div className="flex gap-4">
           <button className="flex items-center gap-2 bg-[#D9D9D9] px-6 py-4 rounded-2xl font-extrabold text-[14px] hover:bg-white transition-all shadow-sm">
             <Settings2 size={18} /> Manage BOM Formulas
           </button>
           <button className="flex items-center gap-2 bg-secondary-yellow px-6 py-4 rounded-2xl font-extrabold text-[14px] hover:bg-white transition-all shadow-sm">
             <FileText size={18} /> Generate Purchase Order
           </button>
           <button className="flex items-center gap-2 bg-primary-dark text-white px-6 py-4 rounded-2xl font-extrabold text-[14px] hover:bg-primary-mint hover:text-text-main transition-all shadow-neubrutalism">
             <Plus size={18} /> Add Stock
           </button>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-3 gap-8 mb-12">
        {/* Low Stock Items */}
        <div className="bg-tertiary-coral/50 p-8 rounded-[40px] border border-tertiary-coral/20 relative group overflow-hidden">
           <div className="absolute top-6 right-8 flex items-center px-2 py-1 bg-white/20 rounded-md text-[10px] font-extrabold tracking-widest text-text-main uppercase shadow-sm group-hover:bg-white/40 transition-colors">URGENT</div>
           <div className="w-12 h-12 bg-white/30 rounded-xl flex items-center justify-center mb-6 shadow-sm"><Trash2 size={24} className="text-text-main" /></div>
           <h3 className="text-[54px] font-extrabold font-display leading-none text-text-main">{lowStockCount}</h3>
           <p className="text-[16px] font-bold text-text-main mt-2 opacity-80 uppercase tracking-widest italic">Low Stock Items</p>
        </div>

        {/* Current Assets */}
        <div className="bg-white p-8 rounded-[40px] border border-text-main/5 relative group">
           <div className="absolute top-6 right-8 text-[10px] font-extrabold tracking-widest text-text-muted uppercase">TOTAL VALUE</div>
           <div className="w-12 h-12 bg-neutral-bg rounded-xl flex items-center justify-center mb-6 shadow-sm text-primary-dark"><ShoppingCart size={24} /></div>
           <h3 className="text-[48px] font-extrabold font-display leading-none text-text-main">{totalAssets}</h3>
           <p className="text-[16px] font-bold text-text-muted mt-2 opacity-80 uppercase tracking-widest italic">Current Assets</p>
        </div>

        {/* Wastage Report */}
        <div className="bg-primary-mint/50 p-8 rounded-[40px] border border-primary-mint/20 flex flex-col justify-between relative group overflow-hidden">
           <div className="relative z-10">
              <h3 className="text-[24px] font-extrabold font-display text-text-main mb-3">Wastage Report</h3>
              <p className="text-[14px] font-bold text-text-main/70 leading-relaxed italic pr-12">Your organic waste has decreased by <span className="text-primary-dark font-extrabold">14%</span> this week due to improved salmon portioning.</p>
           </div>
           <button className="flex items-center gap-2 bg-primary-mint/40 w-fit px-5 py-2.5 rounded-xl font-extrabold text-[12px] text-primary-dark mt-6 border border-primary-mint hover:bg-white transition-all shadow-sm">
             View Report <ArrowUpRight size={14} />
           </button>
           {/* Abstract chart shape in background */}
           <div className="absolute right-0 bottom-0 opacity-10 pointer-events-none translate-x-4 translate-y-4">
              <div className="w-32 h-32 bg-primary-dark rounded-full"></div>
           </div>
        </div>
      </div>

      {/* Inventory Grid */}
      <div className="flex-1 overflow-auto pb-10 -mr-4 pr-4">
        <div className="grid grid-cols-3 gap-8">
          {items.map(item => {
            const status = getItemStatus(item);
            const percentage = getStockPercentage(item);
            
            return (
              <div key={item.id} className="bg-white p-8 rounded-[32px] border-4 border-text-main/5 flex flex-col hover:border-primary-mint/20 transition-all shadow-sm group">
                <div className="flex justify-between items-start mb-10">
                   <div className="flex items-center gap-5">
                      <div className="w-20 h-20 bg-neutral-bg rounded-[24px] flex items-center justify-center overflow-hidden border-2 border-text-main/5 group-hover:scale-105 transition-transform">
                        {/* Placeholder for Item Image */}
                        <div className="text-[32px] grayscale">📦</div>
                      </div>
                      <div>
                        <h4 className="text-[20px] font-extrabold font-display leading-tight text-text-main">{item.name}</h4>
                        <span className="inline-block mt-2 px-2.5 py-1 bg-[#F5F5F5] text-[10px] font-extrabold tracking-widest text-text-muted rounded-md uppercase opacity-80">
                          {item.category}
                        </span>
                      </div>
                   </div>
                   <div className="text-right">
                      <p className="text-[24px] font-extrabold font-display text-text-main">{item.currentStock}</p>
                      <p className="text-[11px] text-text-muted font-extrabold uppercase tracking-widest opacity-60">{item.unit}</p>
                   </div>
                </div>

                <div className="mt-auto">
                   <div className="flex justify-between items-end mb-3">
                      <p className="text-[10px] text-text-muted font-extrabold uppercase tracking-widest">Stock Level</p>
                      <p className={cn(
                        "text-[11px] font-extrabold italic uppercase tracking-tighter",
                        status === 'Healthy' ? "text-primary-dark" : status === 'Warning' ? "text-secondary-yellow" : "text-tertiary-coral"
                      )}>
                        {Math.floor(percentage)}% {status}
                      </p>
                   </div>
                   <div className="h-3 bg-neutral-bg rounded-full overflow-hidden border border-text-main/5">
                      <div 
                        className={cn(
                          "h-full rounded-full transition-all duration-1000 ease-out",
                          status === 'Healthy' ? "bg-primary-dark" : status === 'Warning' ? "bg-secondary-yellow shadow-[0_0_10px_rgba(247,192,2,0.4)]" : "bg-tertiary-coral shadow-[0_0_10px_rgba(255,142,130,0.4)]"
                        )}
                        style={{ width: `${percentage}%` }}
                      />
                   </div>
                </div>
              </div>
            );
          })}

          {/* Track New Ingredient Button */}
          <button className="bg-neutral-bg/30 border-4 border-dashed border-text-main/10 rounded-[32px] p-12 flex flex-col items-center justify-center gap-4 group hover:bg-white hover:border-primary-mint/50 transition-all active:scale-95 shadow-sm min-h-[220px]">
             <div className="w-16 h-16 bg-white/50 rounded-full flex items-center justify-center text-text-muted group-hover:bg-primary-mint group-hover:text-text-main transition-all shadow-sm">
                <Plus size={32} />
             </div>
             <p className="text-[16px] font-extrabold text-text-main opacity-60">Track New Ingredient</p>
          </button>
        </div>
      </div>
    </div>
  );
};

export default InventoryView;
