import { create } from 'zustand'

export type StockStatus = 'Healthy' | 'Warning' | 'Critical';

export interface IInventoryItem {
  id: string;
  name: string;
  category: string;
  currentStock: number;
  maxStock: number;
  unit: string;
  image?: string;
}

interface InventoryState {
  items: IInventoryItem[];
  getItemStatus: (item: IInventoryItem) => StockStatus;
  getStockPercentage: (item: IInventoryItem) => number;
  decrementStock: (itemId: string, amount: number) => void;
  addStock: (itemId: string, amount: number) => void;
}

export const useInventoryStore = create<InventoryState>((set, get) => ({
  items: [
    { id: 'inv-1', name: 'Coffee Beans', category: 'DRY GOODS', currentStock: 42.5, maxStock: 62.5, unit: 'KG' },
    { id: 'inv-2', name: 'Whole Milk', category: 'DAIRY', currentStock: 12.0, maxStock: 50.0, unit: 'L' },
    { id: 'inv-3', name: 'Avocado', category: 'PRODUCE', currentStock: 8, maxStock: 88, unit: 'UNITS' },
    { id: 'inv-4', name: 'Salmon Fillet', category: 'PROTEINS', currentStock: 15.5, maxStock: 18.9, unit: 'KG' },
    { id: 'inv-5', name: 'Baby Spinach', category: 'PRODUCE', currentStock: 4.2, maxStock: 7.6, unit: 'KG' },
  ],

  getItemStatus: (item) => {
    const percentage = (item.currentStock / item.maxStock) * 100;
    if (percentage <= 15) return 'Critical';
    if (percentage <= 40) return 'Warning';
    return 'Healthy';
  },

  getStockPercentage: (item) => {
    return Math.min(100, Math.max(0, (item.currentStock / item.maxStock) * 100));
  },

  decrementStock: (itemId, amount) => set((state) => ({
    items: state.items.map(item => 
      item.id === itemId 
        ? { ...item, currentStock: Math.max(0, item.currentStock - amount) }
        : item
    )
  })),

  addStock: (itemId, amount) => set((state) => ({
    items: state.items.map(item => 
      item.id === itemId 
        ? { ...item, currentStock: item.currentStock + amount }
        : item
    )
  })),
}))
