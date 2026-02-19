import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { Order } from '../../types/order';

interface OrdersState {
  list: Order[];
  loading: boolean;
  error: string | null;
}

const initialState: OrdersState = {
  list: [],
  loading: false,
  error: null,
};

const ordersSlice = createSlice({
  name: 'orders',
  initialState,
  reducers: {
    setOrders: (state, action: PayloadAction<Order[]>) => {
      state.list = action.payload;
      state.error = null;
    },
    addOrder: (state, action: PayloadAction<Order>) => {
      state.list.push(action.payload);
    },
    updateOrderStatus: (
      state,
      action: PayloadAction<{ id: string; status: Order['status'] }>
    ) => {
      const order = state.list.find((o) => o.id === action.payload.id);
      if (order) order.status = action.payload.status;
    },
    setOrdersLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setOrdersError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
  },
});

export const {
  setOrders,
  addOrder,
  updateOrderStatus,
  setOrdersLoading,
  setOrdersError,
} = ordersSlice.actions;
export default ordersSlice.reducer;
