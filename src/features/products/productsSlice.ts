import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { Product } from '../../types/product';

interface ProductsState {
  items: Product[];
  loading: boolean;
  error: string | null;
}

/** Dummy image URLs - same products shown in Product List and Send Item */
const DUMMY_IMAGES = {
  'prod-1001001': [
    'https://picsum.photos/seed/prod1001001a/400/400',
    'https://picsum.photos/seed/prod1001001b/400/400',
    'https://picsum.photos/seed/prod1001001c/400/400',
  ],
  'prod-1001002': [
    'https://picsum.photos/seed/headphones1/400/400',
    'https://picsum.photos/seed/headphones2/400/400',
    'https://picsum.photos/seed/headphones3/400/400',
  ],
  'prod-1001003': [
    'https://picsum.photos/seed/lamps1/400/400',
    'https://picsum.photos/seed/lamps2/400/400',
  ],
  'prod-1001004': [
    'https://picsum.photos/seed/sports1/400/400',
    'https://picsum.photos/seed/sports2/400/400',
    'https://picsum.photos/seed/sports3/400/400',
  ],
  'prod-1001005': [
    'https://picsum.photos/seed/shoes1/400/400',
    'https://picsum.photos/seed/shoes2/400/400',
    'https://picsum.photos/seed/shoes3/400/400',
  ],
} as const;

const initialState: ProductsState = {
  items: [
    {
      id: 'prod-1001001',
      name: 'Product Name',
      price: 50,
      quantity: 10,
      status: 'active',
      sku: '1234567',
      category: 'Electronics',
      vendor: 'Amazon',
      imageUrl: DUMMY_IMAGES['prod-1001001'][0],
      imageUrls: [...DUMMY_IMAGES['prod-1001001']],
      description: 'High-quality electronics product with reliable performance.',
      colors: ['Green', 'Yellow', 'Red'],
      sizes: ['US-7', 'US-8', 'US-9'],
      createdAt: new Date().toISOString(),
    },
    {
      id: 'prod-1001002',
      name: 'Wireless Headphones',
      price: 79.99,
      quantity: 25,
      status: 'active',
      sku: '2345678',
      category: 'Electronics',
      vendor: 'Amazon',
      imageUrl: DUMMY_IMAGES['prod-1001002'][0],
      imageUrls: [...DUMMY_IMAGES['prod-1001002']],
      description: 'Unleash urban energy with every step. These PUMA kicks fuse street-smart style with athletic performance, built for those who don\'t just walk, but move with purpose. Engineered with responsive cushioning, breathable mesh, and a grippy rubber sole.',
      colors: ['Black', 'White', 'Blue'],
      sizes: ['One Size'],
      createdAt: new Date().toISOString(),
    },
    {
      id: 'prod-1001003',
      name: 'Desk Lamp',
      price: 34.5,
      quantity: 0,
      status: 'inactive',
      sku: '3456789',
      category: 'Home',
      vendor: 'Vendor Co',
      imageUrl: DUMMY_IMAGES['prod-1001003'][0],
      imageUrls: [...DUMMY_IMAGES['prod-1001003']],
      description: 'Modern desk lamp with adjustable brightness.',
      colors: ['Silver', 'White'],
      sizes: ['Standard'],
      createdAt: new Date().toISOString(),
    },
    {
      id: 'prod-1001004',
      name: 'Item Name',
      price: 23,
      quantity: 15,
      status: 'active',
      category: 'Sports',
      vendor: 'Amazon',
      imageUrl: DUMMY_IMAGES['prod-1001004'][0],
      imageUrls: [...DUMMY_IMAGES['prod-1001004']],
      description: 'Versatile sports item for active lifestyles.',
      colors: ['Green', 'Yellow', 'Red'],
      sizes: ['US-7', 'US-8', 'US-9'],
      createdAt: new Date().toISOString(),
    },
    {
      id: 'prod-1001005',
      name: 'Running Shoes',
      price: 89,
      quantity: 8,
      status: 'active',
      category: 'Sports',
      vendor: 'Nike',
      imageUrl: DUMMY_IMAGES['prod-1001005'][0],
      imageUrls: [...DUMMY_IMAGES['prod-1001005']],
      description: 'Lightweight running shoes with responsive cushioning and breathable mesh.',
      colors: ['Blue', 'Red', 'Black'],
      sizes: ['US-7', 'US-8', 'US-9'],
      createdAt: new Date().toISOString(),
    },
  ],
  loading: false,
  error: null,
};

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setProducts: (state, action: PayloadAction<Product[]>) => {
      state.items = action.payload;
      state.error = null;
    },
    addProduct: (state, action: PayloadAction<Product>) => {
      state.items.push(action.payload);
    },
    updateProduct: (state, action: PayloadAction<Product>) => {
      const i = state.items.findIndex((p) => p.id === action.payload.id);
      if (i !== -1) state.items[i] = action.payload;
    },
    removeProduct: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter((p) => p.id !== action.payload);
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
  },
});

export const {
  setProducts,
  addProduct,
  updateProduct,
  removeProduct,
  setLoading,
  setError,
} = productsSlice.actions;
export default productsSlice.reducer;
