import React from 'react';
import { 
  LayoutDashboard, 
  Calendar, 
  ShoppingBag, 
  CookingPot, 
  CreditCard, 
  MessageSquare, 
  History,
  LogOut
} from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface SidebarProps {
  activeItem?: string;
  staffName?: string;
  onNavItemClick?: (id: string) => void;
}

const navItems = [
  { id: 'Table Map', icon: LayoutDashboard, label: 'Table Map' },
  { id: 'Reservations', icon: Calendar, label: 'Reservations' },
  { id: 'Order Menu', icon: ShoppingBag, label: 'Order Menu' },
  { id: 'Kitchen KDS', icon: CookingPot, label: 'Kitchen KDS' },
  { id: 'Checkout', icon: CreditCard, label: 'Checkout' },
  { id: 'Feedback', icon: MessageSquare, label: 'Feedback' },
  { id: 'Inventory', icon: History, label: 'Inventory' },
];

const Sidebar: React.FC<SidebarProps> = ({ activeItem = 'Table Map', staffName = 'Alex', onNavItemClick }) => {
  return (
    <aside className="w-[260px] h-screen bg-[#ECECEC] border-r border-text-main/5 flex flex-col p-6 fixed left-0 top-0 z-50">
      {/* Brand Header */}
      <div className="mb-10 px-2">
        <h1 className="text-xl font-extrabold font-display leading-tight">Elevated POS</h1>
        <p className="text-[12px] text-text-muted mt-0.5 font-medium italic">Staff: {staffName}</p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 flex flex-col gap-2">
        {navItems.map((item) => {
          const isActive = activeItem === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onNavItemClick?.(item.id)}
              className={cn(
                "flex items-center gap-4 px-4 py-3.5 rounded-2xl transition-all duration-200 group text-left",
                isActive 
                  ? "bg-primary-mint text-text-main shadow-neubrutalism font-bold" 
                  : "text-text-muted hover:bg-white/50 hover:text-text-main"
              )}
            >
              <item.icon size={22} strokeWidth={isActive ? 2.5 : 2} />
              <span className="text-[14px] leading-none">{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Footer / Logout */}
      <button className="mt-auto flex items-center gap-4 px-4 py-3.5 rounded-2xl text-text-muted hover:bg-tertiary-coral/10 hover:text-tertiary-coral transition-all">
        <LogOut size={22} />
        <span className="text-[14px] font-bold">Logout</span>
      </button>
    </aside>
  );
};

export default Sidebar;
