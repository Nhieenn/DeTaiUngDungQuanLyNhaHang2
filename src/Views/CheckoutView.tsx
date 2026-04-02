import React, { useState } from 'react';
import { Search, Bell, User, Settings, CreditCard, Banknote, Wallet, CheckCircle2, Printer, Mail, Columns } from 'lucide-react';
import { useKitchenStore } from '../Store/kitchenStore';
import { useTableStore } from '../Store/tableStore';
import { useFeedbackStore } from '../Store/feedbackStore';
import { cn } from '@/utils';

interface CheckoutViewProps {
  tableId?: string;
  onComplete?: () => void;
}

const CheckoutView: React.FC<CheckoutViewProps> = ({ tableId = '12', onComplete }) => {
  const { activeOrders, updateOrderStatus } = useKitchenStore();
  const { updateTableStatus, resetTable } = useTableStore();
  const { setShowModal } = useFeedbackStore();
  
  // Find the active order for this table
  const order = activeOrders.find(o => o.tableId === tableId && o.status === 'Open');
  const items = order ? order.items : [];
  
  const [paymentMethod, setPaymentMethod] = useState<'cash' | 'card' | 'wallet'>('card');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const getSubtotal = () => items.reduce((sum, item) => sum + (item.priceAtOrder * item.quantity), 0);
  const getServiceCharge = () => getSubtotal() * 0.1;
  const getTotal = () => getSubtotal() + getServiceCharge();

  const handleCompletePayment = () => {
    if (!order) return;
    
    setIsProcessing(true);
    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
      
      // Update order status in Kitchen and reset Table in TableMap
      updateOrderStatus(order.orderId, 'Completed');
      resetTable(tableId);

      // Wait another 3.5 seconds then show feedback
      setTimeout(() => {
        setShowModal(true);
        onComplete?.();
      }, 3500);
    }, 1500);
  };

  return (
    <div className="flex flex-col min-h-screen p-10 bg-neutral-bg font-sans overflow-hidden relative">
      {/* Success Overlay */}
      {isSuccess && (
        <div className="absolute inset-0 bg-primary-dark/95 z-50 flex flex-col items-center justify-center text-white animate-in fade-in duration-500">
           <div className="w-32 h-32 bg-white rounded-full flex items-center justify-center text-primary-dark mb-8 shadow-2xl animate-bounce">
              <CheckCircle2 size={72} strokeWidth={3} />
           </div>
           <h2 className="text-5xl font-extrabold font-display tracking-tight">Payment Successful</h2>
           <p className="text-xl mt-4 font-medium opacity-80 italic">Transaction completed successfully. Returning to Table Map...</p>
        </div>
      )}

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

      {/* Checkout Card Container */}
      <div className="flex-1 flex flex-col items-center justify-center -mt-10">
        <div className="bg-white w-full max-w-[700px] rounded-[40px] shadow-neubrutalism border-4 border-text-main/5 p-12 relative overflow-hidden">
          
          {/* Invoice Header */}
          <div className="flex justify-between items-start mb-10">
            <div>
              <h2 className="text-[42px] font-extrabold font-display leading-none text-text-main">Invoice</h2>
              <p className="text-[14px] text-text-muted mt-2 font-bold tracking-wide opacity-80">Order #88294 • Table {tableId}</p>
            </div>
            <div className="text-right">
              <p className="text-[12px] text-text-muted font-extrabold uppercase tracking-widest">Guests</p>
              <p className="text-[20px] font-extrabold font-display">4 Persons</p>
            </div>
          </div>

          {/* Items List */}
          <div className="space-y-6 mb-12 border-y border-text-main/5 py-10">
            {items.length === 0 ? (
               <div className="text-center py-4 text-text-muted italic opacity-60">No items in order</div>
            ) : (
              items.map((item, idx) => (
                <div key={`${item.detailId}-${idx}`} className="flex justify-between items-center group">
                  <div className="flex items-center gap-4">
                    <span className="w-10 h-10 bg-neutral-sidebar flex items-center justify-center rounded-xl text-[14px] font-extrabold text-text-main group-hover:bg-primary-mint group-hover:text-text-main transition-colors">{item.quantity}x</span>
                    <span className="text-[18px] font-extrabold text-text-main leading-tight">{item.product.name}</span>
                  </div>
                  <span className="text-[18px] font-extrabold text-text-main">${(item.priceAtOrder * item.quantity).toFixed(2)}</span>
                </div>
              ))
            )}
          </div>

          {/* Totals Breakdown */}
          <div className="space-y-3 mb-12 px-2">
            <div className="flex justify-between text-[16px] text-text-muted font-bold italic">
              <span>Subtotal</span>
              <span className="not-italic text-text-main">${getSubtotal().toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-[16px] text-text-muted font-bold italic">
              <span>Service Charge (10%)</span>
              <span className="not-italic text-text-main">${getServiceCharge().toFixed(2)}</span>
            </div>
            <div className="flex justify-between items-end pt-6 border-t border-dashed border-text-main/10">
              <span className="text-[32px] font-extrabold font-display">Total</span>
              <span className="text-[54px] font-extrabold font-display leading-none text-primary-dark">${getTotal().toFixed(2)}</span>
            </div>
          </div>

          {/* Payment Methods */}
          <div className="mb-10">
            <p className="text-[12px] text-text-muted font-extrabold uppercase tracking-widest mb-4 ml-1">Payment Method</p>
            <div className="grid grid-cols-3 gap-6">
              {[
                { id: 'cash', icon: Banknote, label: 'Cash' },
                { id: 'card', icon: CreditCard, label: 'Credit Card' },
                { id: 'wallet', icon: Wallet, label: 'E-Wallet' }
              ].map(method => (
                <button 
                  key={method.id}
                  onClick={() => setPaymentMethod(method.id as any)}
                  className={cn(
                    "flex flex-col items-center justify-center p-6 rounded-[28px] border-4 transition-all gap-2 active:scale-95",
                    paymentMethod === method.id 
                      ? "bg-primary-mint/5 border-primary-mint text-primary-dark shadow-sm" 
                      : "bg-neutral-bg border-transparent text-text-muted hover:border-text-main/10"
                  )}
                >
                  <method.icon size={28} strokeWidth={2.5} />
                  <span className="text-[14px] font-extrabold">{method.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Main Action Button */}
          <button 
            disabled={isProcessing || items.length === 0}
            onClick={handleCompletePayment}
            className="w-full bg-primary-dark text-white py-6 rounded-[24px] font-extrabold text-[20px] shadow-neubrutalism hover:bg-primary-mint hover:text-text-main transition-all flex items-center justify-center gap-4 disabled:opacity-50 disabled:cursor-not-allowed group"
          >
            {isProcessing ? (
               <div className="w-6 h-6 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
            ) : (
                <>Complete Payment</>
            )}
          </button>
        </div>

        {/* Footer Quick Actions */}
        <div className="mt-12 flex gap-10 text-text-muted">
           <button className="flex items-center gap-2 font-extrabold text-[14px] hover:text-primary-dark transition-all opacity-70 hover:opacity-100">
             <Printer size={18} /> Print Receipt
           </button>
           <button className="flex items-center gap-2 font-extrabold text-[14px] hover:text-primary-dark transition-all opacity-70 hover:opacity-100">
             <Mail size={18} /> Email Invoice
           </button>
           <button className="flex items-center gap-2 font-extrabold text-[14px] hover:text-primary-dark transition-all opacity-70 hover:opacity-100">
             <Columns size={18} /> Split Bill
           </button>
        </div>
      </div>
    </div>
  );
};

export default CheckoutView;
