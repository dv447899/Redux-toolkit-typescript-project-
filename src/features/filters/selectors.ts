import type { RootState } from '../../app/store';

/** Product list filtering and sorting state - single source in Redux */

export const selectSearch = (state: RootState) => state.filters.search;
export const selectCategory = (state: RootState) => state.filters.category;
export const selectStatusFilter = (state: RootState) => state.filters.statusFilter;
export const selectSortBy = (state: RootState) => state.filters.sortBy;
export const selectSortDirection = (state: RootState) => state.filters.sortDirection;
export const selectPage = (state: RootState) => state.filters.page;
export const selectPerPage = (state: RootState) => state.filters.perPage;

export const selectFilters = (state: RootState) => state.filters;
