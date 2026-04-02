import { IProduct } from './IProduct';

export type PrepStatus = 'Pending' | 'Preparing' | 'Ready' | 'Served';

export interface IOrderDetail {
  detailId: string;
  orderId: string;
  product: IProduct;
  quantity: number;
  prepStatus: PrepStatus;
  note?: string;
  priceAtOrder: number;
}

export interface IOrder {
  orderId: string;
  tableId: string;
  staffId: string;
  items: IOrderDetail[];
  totalAmount: number;
  status: 'Open' | 'Completed' | 'Cancelled';
  createdAt: string;
}
