export interface CartItem {
  variantId: string;
  productId: string;
  slug: string;
  name: string;
  price: number;
  image: string;
  colorName: string;
  size: string;
  quantity: number;
}

export interface ShippingOption {
  id: string;
  name: string;
  estimate: string;
  cost: number;
}

export type PaymentMethod = 'transfer-bank' | 'qris-simulasi' | 'ewallet-simulasi';

export interface OrderConfirmation {
  orderNumber: string;
  customerName: string;
  phone: string;
  address: string;
  shipping: ShippingOption;
  paymentMethod: PaymentMethod;
  items: CartItem[];
  subtotal: number;
  total: number;
  createdAt: string;
}