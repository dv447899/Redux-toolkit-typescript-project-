import type { RootState } from '../../app/store';

export const selectOrdersList = (state: RootState) => state.orders.list;
export const selectOrdersLoading = (state: RootState) => state.orders.loading;
export const selectOrdersError = (state: RootState) => state.orders.error;
