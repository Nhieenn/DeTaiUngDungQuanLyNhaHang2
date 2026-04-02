import { create } from 'zustand'

export interface CartItem {
  id: string
  name: string
  price: number
  quantity: number
  notes?: string
}

interface CartState {
  items: CartItem[]
  currentTableId: string | null
  setCurrentTable: (tableId: string | null) => void
  addItem: (item: Omit<CartItem, 'quantity'>) => void
  removeItem: (itemId: string, notes?: string) => void
  clearCart: () => void
  getSubtotal: () => number
  getTax: () => number
  getServiceCharge: () => number
  getTotal: () => number
}

export const useCartStore = create<CartState>((set, get) => ({
  items: [],
  currentTableId: null,
  
  setCurrentTable: (tableId) => set({ currentTableId: tableId }),
  
  addItem: (item) => set((state) => {
    // Check if item with same ID and SAME notes already exists
    const existingItem = state.items.find((i) => i.id === item.id && i.notes === item.notes)
    
    if (existingItem) {
      return {
        items: state.items.map((i) => 
          (i.id === item.id && i.notes === item.notes) ? { ...i, quantity: i.quantity + 1 } : i
        )
      }
    }
    return { items: [...state.items, { ...item, quantity: 1 }] }
  }),
  
  removeItem: (itemId, notes) => set((state) => ({
    items: state.items.filter((i) => !(i.id === itemId && i.notes === notes))
  })),
  
  updateQuantity: (itemId, quantity, notes) => set((state) => ({
    items: state.items.map((i) => 
      (i.id === itemId && i.notes === notes) ? { ...i, quantity: Math.max(1, quantity) } : i
    )
  })),
  
  clearCart: () => set({ items: [] }),
  
  getSubtotal: () => {
    return get().items.reduce((total, item) => total + item.price * item.quantity, 0)
  },
  
  getTax: () => {
    return get().getSubtotal() * 0.085; // 8.5% TAX
  },

  getServiceCharge: () => {
    return get().getSubtotal() * 0.10; // 10% Service Charge as per design
  },
  
  getTotal: () => {
    return get().getSubtotal() + get().getTax() + get().getServiceCharge()
  }
}))
