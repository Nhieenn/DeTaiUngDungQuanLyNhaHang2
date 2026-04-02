import React, { useState, useMemo } from 'react';
import { Search, Bell, User, Settings, Trash2, Printer, Send, ShoppingBag } from 'lucide-react';
import { useCartStore } from '../Store/cartStore';
import { useKitchenStore } from '../Store/kitchenStore';
import { useTableStore } from '../Store/tableStore';
import ProductCard from '../Components/ProductCard';
import { MOCK_PRODUCTS } from '../Models/mockData';

interface OrderMenuViewProps {
  tableId: string;
  staffName?: string;
}

const OrderMenuView: React.FC<OrderMenuViewProps> = ({ tableId = '12', staffName = 'Alex' }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const { items, clearCart, getSubtotal, getTax, getTotal } = useCartStore();
  const { addOrder } = useKitchenStore();
  const { updateTableStatus } = useTableStore();
  const [isSending, setIsSending] = useState(false);

  const handleSendToKitchen = () => {
    if (items.length === 0) return;
    
    setIsSending(true);
    
    // 1. Create order for Kitchen
    const newOrderId = Math.floor(1000 + Math.random() * 9000).toString();
    addOrder({
      orderId: newOrderId,
      tableId,
      staffId: 'staff-01',
      status: 'Open',
      createdAt: new Date().toISOString(),
      totalAmount: getTotal(),
      items: items.map((item, idx) => ({
        detailId: `new-${idx}-${Date.now()}`,
        orderId: newOrderId,
        product: { productId: item.id, name: item.name, price: item.price, category: 'Main' },
        quantity: item.quantity,
        prepStatus: 'Preparing',
        priceAtOrder: item.price
      }))
    });

    // 2. Update Table Status
    updateTableStatus(tableId, 'occupied', getTotal().toFixed(2), 2);

    // 3. Clear cart and notify
    setTimeout(() => {
      clearCart();
      setIsSending(false);
      // alert(`Order #${newOrderId} sent to kitchen!`);
      // Since we don't have a navigation prop, we'll use a signal or assume 
      // the parent component handles redirect when cart is cleared.
    }, 800);
  };

  const handlePrintBill = () => {
    // 1. Update Table Status to bill-printed
    updateTableStatus(tableId, 'bill-printed', getTotal().toFixed(2), 2);
    
    // 2. Simulated Print Action
    alert(`Printing provisional bill for Table ${tableId}...`);
  };

  const filteredProducts = useMemo(() => {
    return MOCK_PRODUCTS.filter(p => 
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.category.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  const categories = ['Signature Coffee', 'Hand-picked Teas', 'Artisanal Bites'];
  
  // Mapping categories to mock data for display
  const groupedProducts = {
    'Signature Coffee': filteredProducts.filter(p => p.productId.startsWith('c-')),
    'Hand-picked Teas': filteredProducts.filter(p => p.productId.startsWith('t-')),
    'Artisanal Bites': filteredProducts.filter(p => p.productId.startsWith('b-')),
  };

  return (
    <div className="flex h-screen bg-neutral-bg font-sans overflow-hidden">
      {/* Main Content Area */}
      <div className="flex-1 flex flex-col p-10 overflow-hidden">
        {/* Header */}
        <header className="flex justify-between items-center mb-10 w-full shrink-0">
          <div className="relative w-[340px]">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" />
            <input 
              type="text" 
              placeholder="Search tables or guest..." 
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

        {/* Product Menu List */}
        <div className="flex-1 overflow-y-auto pr-4 -mr-4 space-y-10 pb-10">
          {Object.entries(groupedProducts).map(([cat, prods]) => (
            prods.length > 0 && (
              <section key={cat}>
                <div className="flex justify-between items-end mb-6">
                  <h2 className="text-[28px] font-extrabold font-display leading-none">{cat}</h2>
                  <span className="text-[10px] text-text-muted font-extrabold uppercase tracking-widest">{prods.length} ITEMS</span>
                </div>
                <div className="grid grid-cols-2 gap-6">
                  {prods.map(product => (
                    <ProductCard 
                      key={product.productId}
                      id={product.productId}
                      name={product.name}
                      price={product.price}
                      description={product.description}
                      image={product.image}
                      badge={product.productId === 'c-1' ? 'BEST SELLER' : product.productId === 'c-2' ? 'CLASSIC' : product.productId === 't-1' ? 'PREMIUM' : product.productId === 'b-1' ? 'ORGANIC' : 'BAKERY'}
                    />
                  ))}
                </div>
              </section>
            )
          ))}
        </div>
      </div>

      {/* Cart Sidebar */}
      <div className="w-[420px] h-screen bg-white shadow-[-10px_0_30px_rgba(0,0,0,0.02)] border-l border-text-main/5 flex flex-col overflow-hidden relative">
        <div className="p-8 pb-4 shrink-0">
          <div className="flex justify-between items-start">
            <div>
              <h2 className="text-[24px] font-extrabold font-display leading-tight">Table {tableId}</h2>
              <p className="text-[12px] text-text-muted mt-0.5 font-medium italic opacity-70">Active Order • {staffName}</p>
            </div>
            <button 
              onClick={clearCart}
              className="p-3 bg-tertiary-coral/10 text-tertiary-coral rounded-2xl hover:bg-tertiary-coral hover:text-white transition-all shadow-sm"
            >
              <Trash2 size={20} />
            </button>
          </div>
        </div>

        {/* Cart List */}
        <div className="flex-1 overflow-y-auto px-8 py-4 space-y-4">
          {items.length === 0 ? (
            <div className="h-40 flex flex-col items-center justify-center text-text-muted opacity-40 italic">
               <ShoppingBag size={48} className="mb-4" />
               <p>Your cart is empty</p>
            </div>
          ) : (
            items.map((item, idx) => (
              <div key={`${item.id}-${idx}`} className="bg-neutral-bg/50 p-5 rounded-[28px] border border-text-main/5 flex items-center gap-4 group hover:bg-neutral-bg transition-all">
                <div className="w-10 h-10 bg-primary-mint rounded-full flex items-center justify-center text-text-main font-bold text-sm shadow-sm shrink-0">
                  {item.quantity}
                </div>
                <div className="flex-1">
                  <h4 className="text-[15px] font-extrabold text-text-main leading-tight">{item.name}</h4>
                  <p className="text-[11px] text-text-muted mt-0.5 font-medium leading-tight">No Sugar, Extra Hot</p>
                </div>
                <span className="text-[15px] font-extrabold text-text-main shrink-0">${(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))
          )}
        </div>

        {/* Totals Section */}
        <div className="p-8 border-t border-text-main/5 bg-white shrink-0">
          <div className="space-y-2 mb-6 px-1">
            <div className="flex justify-between text-[14px] text-text-muted font-medium italic">
              <span>Subtotal</span>
              <span className="not-italic font-bold text-text-main">${getSubtotal().toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-[14px] text-text-muted font-medium italic">
              <span>Tax (8.5%)</span>
              <span className="not-italic font-bold text-text-main">${getTax().toFixed(2)}</span>
            </div>
            <div className="flex justify-between items-end pt-2 border-t border-dashed border-text-main/10">
              <span className="text-xl font-extrabold font-display">Total</span>
              <span className="text-[28px] font-extrabold font-display tracking-tight text-text-main">${getTotal().toFixed(2)}</span>
            </div>
          </div>

          <div className="space-y-4">
            <button 
              onClick={handlePrintBill}
              className="w-full bg-secondary-yellow/10 border-2 border-secondary-yellow text-text-main px-6 py-4 rounded-2xl font-extrabold text-[15px] shadow-sm hover:bg-secondary-yellow transition-all flex items-center justify-center gap-3"
            >
              <Printer size={20} />
              Print Provisional Bill
            </button>
            <button 
              onClick={handleSendToKitchen}
              disabled={isSending || items.length === 0}
              className="w-full bg-primary-dark text-white px-6 py-5 rounded-2xl font-extrabold text-[16px] shadow-neubrutalism hover:bg-primary-mint hover:text-text-main transition-all flex items-center justify-center gap-3 disabled:opacity-50"
            >
              <Send size={20} />
              {isSending ? 'Sending...' : 'Send to Kitchen'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderMenuView;
