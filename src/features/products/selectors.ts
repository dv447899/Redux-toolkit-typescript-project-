import type { RootState } from '../../app/store';
import type { ProductStatus } from '../../types/product';

export const selectAllProducts = (state: RootState) => state.products.items;

export const selectFilteredProducts = (state: RootState) => {
  const { items } = state.products;
  const { search, category, statusFilter, sortBy, sortDirection } = state.filters;
  let list = [...items];
  if (search.trim()) {
    const q = search.trim().toLowerCase();
    list = list.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        (p.sku?.toLowerCase().includes(q) ?? false)
    );
  }
  if (category) {
    list = list.filter((p) => (p.category ?? '') === category);
  }
  if (statusFilter !== 'all') {
    list = list.filter((p) => p.status === statusFilter);
  }
  const dir = sortDirection === 'asc' ? 1 : -1;
  list.sort((a, b) => {
    const av = a[sortBy as keyof typeof a];
    const bv = b[sortBy as keyof typeof b];
    if (typeof av === 'string' && typeof bv === 'string')
      return av.localeCompare(bv) * dir;
    if (typeof av === 'number' && typeof bv === 'number') return (av - bv) * dir;
    return 0;
  });
  return list;
};

export const selectProductCounts = (state: RootState) => {
  const items = state.products.items;
  return {
    all: items.length,
    active: items.filter((p) => p.status === 'active').length,
    inactive: items.filter((p) => p.status === 'inactive').length,
  };
};

export const selectPaginatedProducts = (state: RootState) => {
  const list = selectFilteredProducts(state);
  const { page, perPage } = state.filters;
  const start = (page - 1) * perPage;
  return list.slice(start, start + perPage);
};

export const selectTotalFiltered = (state: RootState) =>
  selectFilteredProducts(state).length;

export const selectProductsLoading = (state: RootState) => state.products.loading;
export const selectProductsError = (state: RootState) => state.products.error;
