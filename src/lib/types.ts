
export type ProductVariant = {
  name: string;
  stock: number;
};

export type Product = {
  id: string;
  name: string;
  description: string;
  cost: number;
  price: number;
  stock: number;
  category: string;
  imageId: string;
  barcode: string;
  variants?: ProductVariant[];
};

export type CartItem = {
  productId: string;
  quantity: number;
  variant?: string;
};

export type OrderItem = {
  productId: string;
  quantity: number;
  price: number;
  variant?: string;
};

export type Order = {
  id: string;
  userId: string | null;
  items: OrderItem[];
  total: number;
  status: 'pending' | 'paid' | 'cancelled' | 'expired';
  createdAt: number;
  expiresAt: number;
  qrCodeValue?: string;
};

export type UserProfile = {
  id: string;
  email: string;
  name?: string;
  orders: string[];
  favorites: string[];
};

export type Category = {
  id: string;
  name: string;
}
