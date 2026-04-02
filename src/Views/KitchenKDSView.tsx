import React, { useState } from 'react';
import { Search, Bell, User, Settings, Filter, PlusCircle } from 'lucide-react';
import { useKitchenStore } from '../Store/kitchenStore';
import KitchenOrderCard from '../Components/KitchenOrderCard';

const KitchenKDSView: React.FC = () => {
  const { activeOrders } = useKitchenStore();
  const [priorityOnly, setPriorityOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredOrders = activeOrders.filter(order => {
    // Basic filtering logic
    const matchesSearch = order.tableId.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          order.orderId.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (priorityOnly) {
      const isDelayed = (Date.now() - new Date(order.createdAt).getTime()) > 15 * 60 * 1000;
      return matchesSearch && isDelayed;
    }
    return matchesSearch;
  });

  return (
    <div className="flex flex-col min-h-screen p-10 bg-neutral-bg font-sans overflow-hidden">
      {/* Header */}
      <header className="flex justify-between items-center mb-10 w-full shrink-0">
        <div className="relative w-[340px]">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" />
          <input 
            type="text" 
            placeholder="Search orders or tables..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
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

      {/* Title & Actions */}
      <div className="flex justify-between items-end mb-10 shrink-0">
        <div>
          <h2 className="text-[32px] font-extrabold font-display leading-none">Kitchen Monitor</h2>
          <p className="text-[14px] text-text-muted mt-1.5 font-medium italic opacity-70">
            {activeOrders.length} Orders currently in preparation
          </p>
        </div>
        
        <div className="flex gap-4">
          <button 
            onClick={() => setPriorityOnly(!priorityOnly)}
            className={`flex items-center gap-3 px-6 py-3.5 rounded-2xl font-extrabold text-[14px] transition-all ${
              priorityOnly ? "bg-tertiary-coral text-white shadow-neubrutalism" : "bg-neutral-sidebar text-text-main hover:bg-white/80"
            }`}
          >
            <Filter size={18} strokeWidth={3} />
            Priority View
          </button>
          <button className="flex items-center gap-3 bg-primary-dark text-white px-6 py-3.5 rounded-2xl font-extrabold text-[14px] shadow-neubrutalism hover:bg-primary-mint hover:text-text-main transition-all">
            <PlusCircle size={18} strokeWidth={3} />
            Internal Note
          </button>
        </div>
      </div>

      {/* Orders Grid */}
      <div className="flex-1 overflow-y-auto pr-4 -mr-4 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-8">
          {filteredOrders.length === 0 ? (
            <div className="col-span-full h-80 flex flex-col items-center justify-center text-text-muted opacity-40 italic">
               <Filter size={64} className="mb-4" />
               <p className="text-xl">No {priorityOnly ? "priority" : ""} orders found</p>
            </div>
          ) : (
            filteredOrders.map(order => (
              <KitchenOrderCard key={order.orderId} order={order} />
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default KitchenKDSView;
