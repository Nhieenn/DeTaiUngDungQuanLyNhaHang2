import React, { useState, useEffect } from 'react';
import { Clock, CheckSquare, Square, AlertCircle, ShoppingBag } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { IOrder, IOrderDetail } from '../Models/IOrder';
import { useKitchenStore } from '../Store/kitchenStore';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface KitchenOrderCardProps {
  order: IOrder;
}

const KitchenOrderCard: React.FC<KitchenOrderCardProps> = ({ order }) => {
  const { updateItemStatus, updateOrderStatus, serveAllItems } = useKitchenStore();
  const [elapsed, setElapsed] = useState<string>('00:00m');
  const [isPriority, setIsPriority] = useState<boolean>(false);

  useEffect(() => {
    const start = new Date(order.createdAt).getTime();
    const interval = setInterval(() => {
      const now = Date.now();
      const diff = now - start;
      const mins = Math.floor(diff / 60000);
      const secs = Math.floor((diff % 60000) / 1000);
      setElapsed(`${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}m`);
      
      if (mins >= 15) setIsPriority(true);
    }, 1000);

    return () => clearInterval(interval);
  }, [order.createdAt]);

  const isTakeaway = order.tableId.includes('Takeaway') || order.tableId.startsWith('1'); // Mock logic

  const handleToggleItem = (item: IOrderDetail) => {
    // Cycle statuses: Preparing -> Ready -> Served -> Preparing
    const statusCycle: Record<string, any> = { 'Preparing': 'Ready', 'Ready': 'Served', 'Served': 'Preparing' };
    const nextStatus = statusCycle[item.prepStatus] || 'Preparing';
    updateItemStatus(order.orderId, item.detailId, nextStatus);
  };

  const handleReadyAll = () => {
    order.items.forEach(item => updateItemStatus(order.orderId, item.detailId, 'Ready'));
  };

  const handleServeAll = () => {
    serveAllItems(order.orderId);
    updateOrderStatus(order.orderId, 'Completed');
  };

  const allServed = order.items.every(i => i.prepStatus === 'Served');
  const anyReady = order.items.some(i => i.prepStatus === 'Ready');

  return (
    <div className={cn(
      "flex flex-col bg-white rounded-[32px] overflow-hidden shadow-sm border-2 transition-all hover:shadow-md relative",
      isPriority ? "border-tertiary-coral/20" : "border-primary-mint/20",
      (order.status === 'Completed' || allServed) && "border-primary-mint"
    )}>
      {/* "Ready" Overlay */}
      {allServed && order.status === 'Completed' && (
        <div className="absolute inset-0 bg-primary-mint/95 backdrop-blur-sm z-20 flex flex-col items-center justify-center text-primary-dark animate-in fade-in zoom-in duration-300">
           <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center text-primary-mint mb-4 shadow-xl">
              <CheckSquare size={48} strokeWidth={3} />
           </div>
           <h3 className="text-3xl font-extrabold font-display">SERVED</h3>
           <p className="text-[12px] mt-2 font-bold opacity-80 uppercase tracking-widest text-primary-dark">Enjoy your meal!</p>
        </div>
      )}

      {/* Header */}
      <div className={cn(
        "p-6 pb-5 flex justify-between items-start",
        isPriority ? "bg-tertiary-coral/10" : "bg-primary-mint/10"
      )}>
        <div className="flex items-center gap-3">
          {isTakeaway && (
            <div className="p-2 bg-white rounded-xl text-primary-dark shadow-sm">
              <ShoppingBag size={20} strokeWidth={2.5} />
            </div>
          )}
          <div>
            <h3 className="text-xl font-extrabold font-display leading-tight">
              {isTakeaway ? order.tableId : `Table ${order.tableId}`}
            </h3>
            <p className="text-[12px] text-text-muted mt-0.5 font-medium opacity-80 uppercase tracking-wider">
              Order #{order.orderId} • {isTakeaway ? 'App Order' : '2 Guests'}
            </p>
          </div>
        </div>

        <div className={cn(
          "flex items-center gap-2 px-3 py-1.5 rounded-full text-[12px] font-extrabold shadow-sm",
          isPriority ? "bg-tertiary-coral text-white" : "bg-primary-mint text-text-main"
        )}>
          {isPriority && <AlertCircle size={14} strokeWidth={3} />}
          <Clock size={14} strokeWidth={3} />
          <span>{elapsed}</span>
        </div>
      </div>

      {/* Item List */}
      <div className="flex-1 p-6 py-4 space-y-5">
        {order.items.map((item) => {
          const isReady = item.prepStatus === 'Ready';
          const isServed = item.prepStatus === 'Served';
          const isUrgent = item.note?.includes('URGENT');
          
          return (
            <div key={item.detailId} className="flex gap-4 group cursor-pointer" onClick={() => handleToggleItem(item)}>
              <div className={cn(
                "mt-0.5 transition-colors",
                isServed ? "text-primary-dark" : isReady ? "text-primary-mint" : "text-text-muted opacity-30 group-hover:opacity-100"
              )}>
                {isServed || isReady ? <CheckSquare size={24} /> : <Square size={24} />}
              </div>
              
              <div className="flex-1">
                <div className="flex justify-between items-start">
                  <h4 className={cn(
                    "text-[16px] font-extrabold leading-tight transition-all",
                    (isReady || isServed) ? "text-text-muted line-through opacity-50" : "text-text-main"
                  )}>
                    {item.product.name}
                  </h4>
                  <span className={cn(
                    "text-[14px] font-extrabold ml-4",
                    (isReady || isServed) ? "text-text-muted" : "text-text-main"
                  )}>x{item.quantity}</span>
                </div>
                {(item.note || isReady || isServed) && (
                  <div className="flex flex-wrap gap-2 mt-1">
                    {isReady && !isServed && (
                      <span className="text-[10px] bg-primary-mint/20 text-primary-dark px-2 py-0.5 rounded-md font-extrabold uppercase tracking-tighter">Ready to Serve</span>
                    )}
                    {isServed && (
                      <span className="text-[10px] bg-primary-dark/10 text-primary-dark px-2 py-0.5 rounded-md font-extrabold uppercase tracking-tighter italic">Served</span>
                    )}
                    {item.note && (
                      <p className={cn(
                        "text-[12px] italic font-medium pt-0.5",
                        isUrgent ? "text-tertiary-coral font-extrabold uppercase not-italic tracking-wide" : "text-text-muted opacity-70"
                      )}>
                        {item.note}
                      </p>
                    )}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer Buttons */}
      <div className="p-6 pt-2 flex gap-4">
        <button 
          onClick={handleReadyAll}
          className="flex-1 bg-neutral-sidebar/50 text-text-muted py-4 rounded-2xl font-extrabold text-[12px] hover:bg-neutral-sidebar transition-all uppercase tracking-tight"
        >
          Chef: Ready All
        </button>
        <button 
          onClick={handleServeAll}
          className="flex-1 bg-primary-dark text-white py-4 rounded-2xl font-extrabold text-[12px] shadow-neubrutalism hover:bg-primary-mint hover:text-text-main transition-all uppercase tracking-tight active:scale-95"
        >
          Serve to Table
        </button>
      </div>
    </div>
  );
};

export default KitchenOrderCard;
