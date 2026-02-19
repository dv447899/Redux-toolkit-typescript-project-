import type { Id } from './common';

export type ProductStatus = 'active' | 'inactive';

export interface Product {
  id: Id;
  name: string;
  description?: string;
  sku?: string;
  price: number;
  quantity: number;
  category?: string;
  status: ProductStatus;
  processingTime?: string;
  imageUrl?: string;
  imageUrls?: string[];
  vendor?: string;
  colors?: string[];
  sizes?: string[];
  createdAt?: string;
}

export type ProductFormData = Omit<Product, 'id' | 'createdAt'>;

/** Client-side form state for Add Product (includes raw files before conversion) */
export interface AddProductFormState {
  name: string;
  description: string;
  category: string;
  processingTime: string;
  price: string;
  status: ProductStatus;
  quantity: number;
  imageFiles: File[];
}
