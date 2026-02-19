import { useState, useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { openModal, closeModal } from '../../features/ui/uiSlice';
import {
  addProduct,
  removeProduct,
  updateProduct,
} from '../../features/products/productsSlice';
import {
  setCategory,
  setStatusFilter,
  setPage,
  setPerPage,
} from '../../features/filters/filtersSlice';
import {
  selectCategory,
  selectStatusFilter,
  selectPage,
  selectPerPage,
} from '../../features/filters/selectors';
import {
  selectProductCounts,
  selectTotalFiltered,
} from '../../features/products/selectors';
import type { Product, ProductFormData } from '../../types/product';
import SearchBar from '../../components/SearchBar';
import SortDropdown from '../../components/SortDropdown';
import ProductTable from './ProductTable';
import AddProductModal from './AddProductModal';
import SuccessPopup from './SuccessPopup';

const MODAL_ADD = 'add-product';
const CATEGORIES = ['All Categories', 'Electronics', 'Home', 'Sports', 'Other'];

export default function ProductList(): React.JSX.Element {
  const dispatch = useAppDispatch();
  const activeModal = useAppSelector((s) => s.ui.activeModal);
  const counts = useAppSelector(selectProductCounts);
  const totalFiltered = useAppSelector(selectTotalFiltered);
  const category = useAppSelector(selectCategory);
  const statusFilter = useAppSelector(selectStatusFilter);
  const page = useAppSelector(selectPage);
  const perPage = useAppSelector(selectPerPage);
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);

  const totalPages = Math.max(1, Math.ceil(totalFiltered / perPage));

  useEffect(() => {
    if (!showSuccessPopup) return;
    const t = setTimeout(() => setShowSuccessPopup(false), 3000);
    return () => clearTimeout(t);
  }, [showSuccessPopup]);

  const handleAddProduct = (data: ProductFormData) => {
    const product: Product = {
      ...data,
      id: crypto.randomUUID(),
      status: data.status ?? 'active',
      createdAt: new Date().toISOString(),
    };
    dispatch(addProduct(product));
    setShowSuccessPopup(true);
  };

  const handleDelete = (id: string) => {
    dispatch(removeProduct(id));
  };

  const handleEdit = (product: Product) => {
    dispatch(updateProduct(product));
    // Could open an edit modal with product data
  };

  return (
    <div className="page product-list-page">
      <header className="product-list-header">
        <h1 className="product-list-title">Product List</h1>
        <div className="product-list-header-right">
          <select
            className="product-list-category"
            value={category}
            onChange={(e) =>
              dispatch(
                setCategory(e.target.value === 'All Categories' ? '' : e.target.value)
              )
            }
            aria-label="Category filter"
          >
            {CATEGORIES.map((c) => (
              <option key={c} value={c === 'All Categories' ? '' : c}>
                {c}
              </option>
            ))}
          </select>
        </div>
      </header>

      <div className="product-list-tabs">
        <button
          type="button"
          className={`product-list-tab ${statusFilter === 'all' ? 'product-list-tab--active' : ''}`}
          onClick={() => dispatch(setStatusFilter('all'))}
        >
          All {counts.all}
        </button>
        <button
          type="button"
          className={`product-list-tab ${statusFilter === 'active' ? 'product-list-tab--active' : ''}`}
          onClick={() => dispatch(setStatusFilter('active'))}
        >
          Active {counts.active}
        </button>
        <button
          type="button"
          className={`product-list-tab ${statusFilter === 'inactive' ? 'product-list-tab--active' : ''}`}
          onClick={() => dispatch(setStatusFilter('inactive'))}
        >
          Inactive {counts.inactive}
        </button>
      </div>

      <div className="product-list-toolbar">
        <SearchBar />
        <button type="button" className="product-list-toolbar-btn" aria-label="Filter">
          Filter
        </button>
        <div className="product-list-bulk">
          <button type="button" className="product-list-bulk-btn">
            ✓ Bulk Action
          </button>
        </div>
        <SortDropdown />
        <button type="button" className="product-list-toolbar-btn">
          Support
        </button>
        <button
          type="button"
          className="product-list-add-btn"
          onClick={() => dispatch(openModal(MODAL_ADD))}
        >
          + Add Product
        </button>
      </div>

      <div className="product-list-table-scroll">
        <ProductTable onEdit={handleEdit} onDelete={handleDelete} />
      </div>

      <div className="product-list-pagination">
        <button
          type="button"
          className="product-list-pagination-btn"
          disabled={page <= 1}
          onClick={() => dispatch(setPage(page - 1))}
          aria-label="Previous page"
        >
          &lt;
        </button>
        {Array.from({ length: Math.min(5, totalPages) }, (_, i) => i + 1).map(
          (n) => (
            <button
              key={n}
              type="button"
              className={`product-list-pagination-num ${page === n ? 'product-list-pagination-num--active' : ''}`}
              onClick={() => dispatch(setPage(n))}
            >
              {n}
            </button>
          )
        )}
        {totalPages > 5 && (
          <>
            <span className="product-list-pagination-ellipsis">...</span>
            <button
              type="button"
              className={`product-list-pagination-num ${page === totalPages ? 'product-list-pagination-num--active' : ''}`}
              onClick={() => dispatch(setPage(totalPages))}
            >
              {totalPages}
            </button>
          </>
        )}
        <button
          type="button"
          className="product-list-pagination-btn"
          disabled={page >= totalPages}
          onClick={() => dispatch(setPage(page + 1))}
          aria-label="Next page"
        >
          &gt;
        </button>
        <span className="product-list-pagination-total">
          Total {totalFiltered} Products
        </span>
        <select
          className="product-list-per-page"
          value={perPage}
          onChange={(e) => dispatch(setPerPage(Number(e.target.value)))}
          aria-label="Items per page"
        >
          <option value={4}>4 / page</option>
          <option value={8}>8 / page</option>
          <option value={12}>12 / page</option>
          <option value={20}>20 / page</option>
        </select>
      </div>

      {/* <footer className="app-footer">
        <span>©2025 Send365. All Right Reserved</span>
        <a href="#privacy">Privacy Policy</a>
        <span>Version 2.8.1</span>
      </footer> */}

      {activeModal === MODAL_ADD && (
        <AddProductModal
          onClose={() => dispatch(closeModal())}
          onSubmit={handleAddProduct}
        />
      )}

      {showSuccessPopup && (
        <SuccessPopup onClose={() => setShowSuccessPopup(false)} />
      )}
    </div>
  );
}
