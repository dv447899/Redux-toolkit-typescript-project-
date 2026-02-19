import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { SortDirection } from '../../types/common';
import type { ProductStatus } from '../../types/product';

/** Product list filtering and sorting - single source in Redux. Selectors derive filtered/sorted lists. */
export type StatusFilter = 'all' | ProductStatus;

interface FiltersState {
  search: string;
  sortBy: string;
  sortDirection: SortDirection;
  category: string;
  statusFilter: StatusFilter;
  page: number;
  perPage: number;
}

const initialState: FiltersState = {
  search: '',
  sortBy: 'name',
  sortDirection: 'asc',
  category: '',
  statusFilter: 'all',
  page: 1,
  perPage: 8,
};

const filtersSlice = createSlice({
  name: 'filters',
  initialState,
  reducers: {
    setSearch: (state, action: PayloadAction<string>) => {
      state.search = action.payload;
      state.page = 1;
    },
    setSortBy: (state, action: PayloadAction<string>) => {
      state.sortBy = action.payload;
    },
    setSortDirection: (state, action: PayloadAction<SortDirection>) => {
      state.sortDirection = action.payload;
    },
    setCategory: (state, action: PayloadAction<string>) => {
      state.category = action.payload;
      state.page = 1;
    },
    setStatusFilter: (state, action: PayloadAction<StatusFilter>) => {
      state.statusFilter = action.payload;
      state.page = 1;
    },
    setPage: (state, action: PayloadAction<number>) => {
      state.page = action.payload;
    },
    setPerPage: (state, action: PayloadAction<number>) => {
      state.perPage = action.payload;
      state.page = 1;
    },
    resetFilters: () => initialState,
  },
});

export const {
  setSearch,
  setSortBy,
  setSortDirection,
  setCategory,
  setStatusFilter,
  setPage,
  setPerPage,
  resetFilters,
} = filtersSlice.actions;
export default filtersSlice.reducer;
