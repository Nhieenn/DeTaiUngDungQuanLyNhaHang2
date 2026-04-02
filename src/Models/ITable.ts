export type TableStatus = 'empty' | 'occupied' | 'billing' | 'reserved';

export interface ITable {
  tableId: string;
  status: TableStatus;
  capacity: number;
  currentOrderId?: string; // Links to IOrder
}
