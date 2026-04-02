export type CategoryType = 'Salad' | 'Pasta' | 'Soups' | 'Main' | 'Drinks' | 'Desserts';

export interface IProduct {
  productId: string;
  name: string;
  price: number;
  category: CategoryType;
  image?: string;
  description?: string;
}
