import type { Id } from './common';

export interface Order {
  id: Id;
  productIds: Id[];
  status: 'pending' | 'sent' | 'delivered';
  createdAt: string;
  recipient?: RecipientDetails;
}

export interface OrderItem {
  productId: Id;
  quantity: number;
}

export interface RecipientDetails {
  email: string;
  name: string;
  company?: string;
  addressLine1: string;
  addressLine2?: string;
  country: string;
  zipCode: string;
  city: string;
  state?: string;
}
