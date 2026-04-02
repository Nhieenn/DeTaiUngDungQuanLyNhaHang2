import React, { useState } from 'react';
import { Search, Bell, User, Settings, ShoppingBag, X, Minus, Plus, Send, Printer, ChevronLeft } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { useCartStore } from '../Store/cartStore';
import { useKitchenStore } from '../Store/kitchenStore';
import { useTableStore } from '../Store/tableStore';
import ProductCard from '../Components/ProductCard';
import { MOCK_PRODUCTS } from '../Models/mockData';
import { IOrder, IOrderDetail } from '../Models/IOrder';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface OrderMenuViewProps {
  tableId?: string;
  staffName?: string;
  onBack?: () => void;
}

const OrderMenuView: React.FC<OrderMenuViewProps> = ({ tableId = '04', staffName = 'Alex', onBack }) => {
  const { items: cartItems, addItem, removeItem, updateQuantity, clearCart, getTotal: getCartTotal } = useCartStore();
  const { activeOrders, addOrder, addItemsToOrder } = useKitchenStore();
  const { updateTableStatus } = useTableStore();
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const CATEGORIES = ['All', 'Main Course', 'Appetizers', 'Desserts', 'Drinks', 'Salads'];

  const filteredProducts = MOCK_PRODUCTS.filter(p => {
    const matchesCategory = activeCategory === 'All' || p.category === activeCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const order = activeOrders.find(o => o.tableId === tableId && o.status === 'Open');
  const allServed = order?.items.every(i => i.prepStatus === 'Served') || false;

  const handleSendToKitchen = () => {
    if (cartItems.length === 0) return;

    const newKitchenItems: IOrderDetail[] = cartItems.map(cartItem => ({
      detailId: Math.random().toString(36).substr(2, 9),
      orderId: order?.orderId || '',
      product: {
        productId: cartItem.id,
        name: cartItem.name,
        price: cartItem.price,
        category: 'Main Course' as any, // Cast for simplicity in mock
      },
      quantity: cartItem.quantity,
      prepStatus: 'Preparing' as const,
      priceAtOrder: cartItem.price,
      note: cartItem.notes
    }));

    if (order) {
      addItemsToOrder(tableId, newKitchenItems);
    } else {
      const newOrder: IOrder = {
        orderId: Math.floor(Math.random() * 100000).toString(),
        tableId: tableId,
        staffId: 'staff-001',
        items: newKitchenItems,
        totalAmount: getCartTotal(),
        status: 'Open',
        createdAt: new Date().toISOString()
      };
      addOrder(newOrder);
    }

    updateTableStatus(tableId, 'occupied');
    clearCart();
    alert(`Order for Table ${tableId} updated! Items sent to kitchen.`);
  };

  const handleFinishMeal = () => {
    if (!order) return;
    
    if (!allServed) {
      const confirm = window.confirm("Some items are not yet served. Finish meal anyway?");
      if (!confirm) return;
    }
    
    updateTableStatus(tableId, 'bill-printed');
    alert(`Table ${tableId}: Meal finished. Sending request to Checkout.`);
    onBack?.();
  };

  return (
    <div className="flex flex-col h-screen bg-neutral-bg font-sans overflow-hidden">
      {/* Top Header */}
      <header className="flex justify-between items-center p-10 pb-5 w-full shrink-0">
        <div className="flex items-center gap-6">
          <button 
            onClick={onBack}
            className="p-4 bg-white rounded-2xl shadow-sm hover:shadow-neubrutalism transition-all active:scale-95"
          >
            <ChevronLeft size={24} />
          </button>
          <div>
            <h2 className="text-[32px] font-extrabold font-display leading-none">Table {tableId}</h2>
            <p className="text-[14px] text-text-muted mt-1.5 font-medium opacity-70 italic">Active Order • {staffName}</p>
          </div>
        </div>
        
        <div className="flex items-center gap-10">
          <div className="relative w-[340px]">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" />
            <input 
              type="text" 
              placeholder="Search dishes..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-2.5 bg-[#E0E0E0] border-none outline-none rounded-2xl text-[14px]"
            />
          </div>
          <div className="flex gap-4">
            <button className="p-3 bg-white/50 rounded-2xl text-text-main"><Bell size={20} /></button>
            <button className="p-3 bg-white/50 rounded-2xl text-text-main"><User size={20} /></button>
            <button className="p-3 bg-white/50 rounded-2xl text-text-main"><Settings size={20} /></button>
          </div>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Main Menu Area */}
        <div className="flex-1 p-10 pt-5 flex flex-col overflow-hidden">
          {/* Categories */}
          <div className="flex gap-4 mb-8 overflow-x-auto pb-2 shrink-0">
            {CATEGORIES.map(cat => (
              <button 
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={cn(
                  "px-8 py-3 rounded-2xl text-[14px] font-extrabold transition-all whitespace-nowrap",
                  activeCategory === cat ? "bg-primary-dark text-white shadow-neubrutalism" : "bg-white text-text-muted hover:bg-white/80"
                )}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="flex-1 overflow-y-auto pr-4 -mr-4 pb-10">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {filteredProducts.map(product => (
                <ProductCard 
                  key={product.productId} 
                  id={product.productId}
                  name={product.name}
                  price={product.price}
                  description={product.description}
                  image={product.image}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar (Full Order Summary) */}
        <div className="w-[480px] bg-white border-l-4 border-text-main/5 flex flex-col shadow-neubrutalism z-10">
          <div className="p-10 flex-1 flex flex-col overflow-hidden">
            <div className="flex justify-between items-center mb-8">
               <h3 className="text-[24px] font-extrabold font-display">Order Summary</h3>
               <button onClick={clearCart} className="p-2 bg-tertiary-coral/10 text-tertiary-coral rounded-xl hover:bg-tertiary-coral hover:text-white transition-all">
                  <X size={20} />
               </button>
            </div>

            <div className="flex-1 overflow-y-auto space-y-10 pr-2">
              {/* SECTION: SENT TO KITCHEN */}
              {order && order.items.length > 0 && (
                <div className="space-y-6">
                   <div className="flex items-center gap-3">
                      <h4 className="text-[12px] font-bold text-text-muted uppercase tracking-[0.2em]">Sent Items</h4>
                      <div className="h-px flex-1 bg-text-main/5"></div>
                   </div>
                   <div className="space-y-6">
                      {order.items.map((item) => (
                        <div key={item.detailId} className="flex gap-5 opacity-60">
                          <div className="w-16 h-16 rounded-2xl bg-neutral-bg border border-text-main/5 flex items-center justify-center shrink-0">
                             <span className="text-[20px] font-extrabold text-primary-dark">x{item.quantity}</span>
                          </div>
                          <div className="flex-1">
                            <div className="flex justify-between items-start">
                              <h5 className="text-[16px] font-extrabold leading-tight">{item.product.name}</h5>
                              <span className="text-[16px] font-extrabold">${(item.priceAtOrder * item.quantity).toFixed(2)}</span>
                            </div>
                            <div className="flex items-center gap-2 mt-2">
                               <span className={cn(
                                "text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-md",
                                item.prepStatus === 'Served' ? "bg-primary-dark/10 text-primary-dark" : 
                                item.prepStatus === 'Ready' ? "bg-primary-mint/20 text-primary-dark border border-primary-mint" :
                                "bg-secondary-yellow/10 text-primary-dark"
                              )}>
                                {item.prepStatus}
                              </span>
                              {item.note && <span className="text-[11px] italic text-text-muted truncate ml-2">* {item.note}</span>}
                            </div>
                          </div>
                        </div>
                      ))}
                   </div>
                </div>
              )}

              {/* SECTION: NEW ITEMS (CART) */}
              <div className="space-y-6">
                  <div className="flex items-center gap-3">
                    <h4 className="text-[12px] font-bold text-text-muted uppercase tracking-[0.2em]">New Selection</h4>
                    <div className="h-px flex-1 bg-text-main/5"></div>
                  </div>
                  {cartItems.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-8 text-text-muted opacity-30 italic">
                       <ShoppingBag size={32} className="mb-2" />
                       <p className="text-sm">Add something new?</p>
                    </div>
                  ) : (
                    cartItems.map((item) => (
                      <div key={item.id} className="flex gap-5 group animate-in slide-in-from-right duration-300">
                        <div className="w-16 h-16 rounded-2xl bg-primary-mint/20 border border-primary-mint/30 flex items-center justify-center shrink-0">
                           <span className="text-[20px] font-extrabold text-primary-dark">x{item.quantity}</span>
                        </div>
                        <div className="flex-1">
                          <div className="flex justify-between items-start mb-2">
                            <h5 className="text-[16px] font-extrabold leading-tight">{item.name}</h5>
                            <button onClick={() => removeItem(item.id, item.notes)} className="text-text-muted hover:text-tertiary-coral transition-colors">
                              <X size={18} />
                            </button>
                          </div>
                          <div className="flex justify-between items-center">
                             <div className="flex items-center gap-4 bg-neutral-bg p-1 rounded-xl">
                               <button onClick={() => updateQuantity(item.id, item.quantity - 1, item.notes)} className="w-8 h-8 rounded-lg bg-white flex items-center justify-center text-text-muted hover:bg-primary-dark hover:text-white transition-all shadow-sm">
                                 <Plus size={14} className="rotate-45" strokeWidth={3} />
                               </button>
                               <span className="font-extrabold text-[15px]">{item.quantity}</span>
                               <button onClick={() => updateQuantity(item.id, item.quantity + 1, item.notes)} className="w-8 h-8 rounded-lg bg-white flex items-center justify-center text-text-muted hover:bg-primary-dark hover:text-white transition-all shadow-sm">
                                 <Plus size={14} strokeWidth={3} />
                               </button>
                             </div>
                             <span className="text-[18px] font-extrabold text-primary-dark">${(item.price * item.quantity).toFixed(2)}</span>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
              </div>
            </div>

            {/* Bottom Totals & Actions */}
            <div className="mt-8 pt-8 border-t-4 border-text-main/5 border-dashed space-y-6 shrink-0">
              <div className="flex justify-between items-center px-2">
                <span className="text-text-muted font-bold text-[18px]">Total Bill</span>
                <span className="text-[32px] font-extrabold text-primary-dark">${(getCartTotal() + (order?.totalAmount || 0)).toFixed(2)}</span>
              </div>

              <div className="grid grid-cols-1 gap-4">
                <button 
                  onClick={handleSendToKitchen}
                  disabled={cartItems.length === 0}
                  className="w-full bg-primary-dark text-white px-6 py-5 rounded-[24px] font-extrabold text-[17px] shadow-neubrutalism hover:bg-primary-mint hover:text-text-main transition-all flex items-center justify-center gap-3 active:scale-[0.98] disabled:opacity-30"
                >
                  <Send size={22} />
                  {order ? 'Update Order & Send' : 'Send to Kitchen'}
                </button>
                
                <button 
                  onClick={handleFinishMeal}
                  disabled={!order}
                  className={cn(
                    "w-full px-6 py-5 rounded-[24px] font-extrabold text-[17px] shadow-sm transition-all flex items-center justify-center gap-3",
                    allServed ? "bg-secondary-yellow text-text-main border-2 border-secondary-yellow hover:scale-[1.02] shadow-lg animate-pulse" : "bg-neutral-bg text-text-muted border-2 border-text-main/5"
                  )}
                >
                  <Printer size={22} />
                  Finish Meal & Request Bill
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderMenuView;
