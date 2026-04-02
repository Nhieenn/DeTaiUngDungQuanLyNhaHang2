import { create } from 'zustand'

export type TableStatus = 'empty' | 'occupied' | 'bill-printed' | 'reserved';

export interface ITable {
  id: string;
  status: TableStatus;
  amount?: string;
  guests?: number;
  time?: string;
  reservedName?: string;
}

interface TableState {
  tables: ITable[];
  updateTableStatus: (id: string, status: TableStatus, amount?: string, guests?: number) => void;
  resetTable: (id: string) => void;
}

export const useTableStore = create<TableState>((set) => ({
  tables: [
    { id: '04', status: 'occupied', amount: '64.50', guests: 3, time: '45M' },
    { id: '08', status: 'empty' },
    { id: '02', status: 'bill-printed', amount: '120.00', guests: 2, time: '1H 20M' },
    { id: '10', status: 'reserved', guests: 4, reservedName: 'Smith Party', time: '7:30 PM' },
    { id: '01', status: 'empty' },
    { id: '03', status: 'occupied', amount: '24.00', guests: 2, time: '12M' },
    { id: '05', status: 'empty' },
    { id: '12', status: 'empty' },
    { id: '07', status: 'empty' },
    { id: '06', status: 'empty' },
    { id: '11', status: 'empty' },
    { id: '09', status: 'empty' },
  ],

  updateTableStatus: (id, status, amount, guests) => set((state) => ({
    tables: state.tables.map(table => 
      table.id === id 
        ? { ...table, status, amount: amount || table.amount, guests: guests || table.guests, time: status === 'occupied' ? 'Now' : table.time }
        : table
    )
  })),

  resetTable: (id) => set((state) => ({
    tables: state.tables.map(table => 
      table.id === id 
        ? { id, status: 'empty' }
        : table
    )
  })),
}))
