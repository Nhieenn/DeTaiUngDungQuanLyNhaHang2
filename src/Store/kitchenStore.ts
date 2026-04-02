import { create } from 'zustand'
import { IOrder, IOrderDetail, PrepStatus } from '../Models/IOrder'

interface KitchenState {
  activeOrders: IOrder[];
  addOrder: (order: IOrder) => void;
  addItemsToOrder: (tableId: string, newItems: IOrderDetail[]) => void;
  updateItemStatus: (orderId: string, detailId: string, status: PrepStatus) => void;
  updateOrderStatus: (orderId: string, status: 'Open' | 'Completed' | 'Cancelled') => void;
  serveAllItems: (orderId: string) => void;
  addItemNote: (orderId: string, detailId: string, note: string) => void;
}

export const useKitchenStore = create<KitchenState>((set) => ({
  activeOrders: [
    {
      orderId: '8821',
      tableId: '04',
      staffId: 'staff-001',
      status: 'Open',
      createdAt: new Date(Date.now() - 8 * 60 * 1000).toISOString(),
      totalAmount: 0,
      items: [
        { detailId: 'it-1', orderId: '8821', product: { productId: 'p1', name: 'Organic Quinoa Bowl', price: 12, category: 'Main' }, quantity: 1, prepStatus: 'Preparing', note: 'No onions, extra avocado', priceAtOrder: 12 },
        { detailId: 'it-2', orderId: '8821', product: { productId: 'p2', name: 'Pan-Seared Sea Bass', price: 18, category: 'Main' }, quantity: 1, prepStatus: 'Preparing', note: 'Lemon butter on side', priceAtOrder: 18 },
      ]
    },
    {
      orderId: '8818',
      tableId: '12',
      staffId: 'staff-001',
      status: 'Open',
      createdAt: new Date(Date.now() - 18 * 60 * 1000).toISOString(),
      totalAmount: 0,
      items: [
        { detailId: 'it-3', orderId: '8818', product: { productId: 'p3', name: 'Truffle Mushroom Risotto', price: 16, category: 'Main' }, quantity: 2, prepStatus: 'Ready', priceAtOrder: 16 },
        { detailId: 'it-4', orderId: '8818', product: { productId: 'p4', name: 'Grilled Halloumi Salad', price: 14, category: 'Salad' }, quantity: 2, prepStatus: 'Preparing', note: 'URGENT: Table waiting', priceAtOrder: 14 },
      ]
    },
    {
      orderId: '8825',
      tableId: '07',
      staffId: 'staff-001',
      status: 'Open',
      createdAt: new Date(Date.now() - 4 * 60 * 1000).toISOString(),
      totalAmount: 0,
      items: [
        { detailId: 'it-5', orderId: '8825', product: { productId: 'p5', name: 'Deconstructed Tiramisu', price: 9, category: 'Desserts' }, quantity: 1, prepStatus: 'Preparing', note: 'Birthday sparkler requested', priceAtOrder: 9 },
      ]
    },
    {
      orderId: '102',
      tableId: 'Takeaway 102',
      staffId: 'staff-001',
      status: 'Open',
      createdAt: new Date(Date.now() - 11 * 60 * 1000).toISOString(),
      totalAmount: 0,
      items: [
        { detailId: 'it-6', orderId: '102', product: { productId: 'p6', name: 'Artisan Sourdough Toast', price: 10, category: 'Main' }, quantity: 2, prepStatus: 'Preparing', note: 'Double avocado spread', priceAtOrder: 10 },
        { detailId: 'it-7', orderId: '102', product: { productId: 'p7', name: 'Flat White (Oat)', price: 5, category: 'Drinks' }, quantity: 2, prepStatus: 'Preparing', priceAtOrder: 5 },
      ]
    }
  ],
  
  addOrder: (order) => set((state) => ({ 
    activeOrders: [...state.activeOrders, order] 
  })),
  addItemsToOrder: (tableId, newItems) => set((state) => {
    const existingOrderIndex = state.activeOrders.findIndex(o => o.tableId === tableId && o.status === 'Open');
    
    if (existingOrderIndex !== -1) {
      const updatedOrders = [...state.activeOrders];
      const order = updatedOrders[existingOrderIndex];
      updatedOrders[existingOrderIndex] = {
        ...order,
        items: [...order.items, ...newItems],
        totalAmount: order.totalAmount + newItems.reduce((acc, curr) => acc + (curr.priceAtOrder * curr.quantity), 0)
      };
      return { activeOrders: updatedOrders };
    }
    return state;
  }),

  updateItemStatus: (orderId, detailId, status) => set((state) => ({
    activeOrders: state.activeOrders.map(order => 
      order.orderId === orderId 
        ? { 
            ...order, 
            items: order.items.map(item => 
              item.detailId === detailId ? { ...item, prepStatus: status } : item
            ) 
          }
        : order
    )
  })),

  updateOrderStatus: (orderId, status) => {
    if (status === 'Completed') {
      // Mark as completed but wait 5 seconds before removing from active list
      set((state) => ({
        activeOrders: state.activeOrders.map(o => o.orderId === orderId ? { ...o, status: 'Completed' } : o)
      }));
      
      setTimeout(() => {
        set((state) => ({
          activeOrders: state.activeOrders.filter(o => o.orderId !== orderId)
        }));
      }, 5000);
    }
  },

  serveAllItems: (orderId) => set((state) => ({
    activeOrders: state.activeOrders.map(order => 
      order.orderId === orderId 
        ? { 
            ...order, 
            items: order.items.map(item => ({ ...item, prepStatus: 'Served' })) 
          }
        : order
    )
  })),

  addItemNote: (orderId, detailId, note) => set((state) => ({
    activeOrders: state.activeOrders.map(order => 
      order.orderId === orderId 
        ? { 
            ...order, 
            items: order.items.map(item => 
              item.detailId === detailId ? { ...item, note } : item
            ) 
          }
        : order
    )
  }))
}))
