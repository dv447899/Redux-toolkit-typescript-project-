import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { OrderItem } from '../../types/order';

interface GiftState {
  items: OrderItem[];
}

const initialState: GiftState = {
  items: [],
};

const giftSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToGift: (state, action: PayloadAction<OrderItem>) => {
      const existing = state.items.find(
        (i) => i.productId === action.payload.productId
      );
      if (existing) {
        existing.quantity += action.payload.quantity;
      } else {
        state.items.push(action.payload);
      }
    },
    removeFromGift: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter((i) => i.productId !== action.payload);
    },
    updateGiftQuantity: (
      state,
      action: PayloadAction<{ productId: string; quantity: number }>
    ) => {
      const item = state.items.find(
        (i) => i.productId === action.payload.productId
      );
      if (item) item.quantity = action.payload.quantity;
    },
    clearGift: () => initialState,
  },
});

export const {
  addToGift,
  removeFromGift,
  updateGiftQuantity,
  clearGift,
} = giftSlice.actions;
export default giftSlice.reducer;
