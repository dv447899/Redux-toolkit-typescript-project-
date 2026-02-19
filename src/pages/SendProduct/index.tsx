import { useState, useMemo, useEffect } from 'react';
import { useAppSelector, useAppDispatch } from '../../app/hooks';
import { openModal, closeModal } from '../../features/ui/uiSlice';
import { addToGift, clearGift } from '../../features/cart/giftSlice';
import { addOrder } from '../../features/orders/ordersSlice';
import { selectAllProducts } from '../../features/products/selectors';
import type { Product } from '../../types/product';
import type { RecipientDetails } from '../../types/order';
import type { SendItemFilterState } from './SendItemFilters';
import ItemDetailsModal from './ItemDetailsModal';
import SendConnectModal from './SendConnectModal';
import SendItemFilters from './SendItemFilters';
import SendItemCard from './SendItemCard';
import OrderConfirmedPopup from './OrderConfirmedPopup';

const MODAL_ITEM_PREFIX = 'send-item:';
const MODAL_SEND = 'send-connect';
const DEFAULT_PRICE_MAX = 8000;

const defaultFilter: SendItemFilterState = {
  categories: [],
  priceMin: 0,
  priceMax: DEFAULT_PRICE_MAX,
  vendors: [],
};

export default function SendProduct(): React.JSX.Element {
  const dispatch = useAppDispatch();
  const products = useAppSelector(selectAllProducts);
  const cartItems = useAppSelector((s) => s.cart.items);
  const activeModal = useAppSelector((s) => s.ui.activeModal);

  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState<'name' | 'price'>('name');
  const [sortAsc, setSortAsc] = useState(true);
  const [filter, setFilter] = useState<SendItemFilterState>(defaultFilter);
  const [showOrderConfirmed, setShowOrderConfirmed] = useState(false);

  useEffect(() => {
    if (!showOrderConfirmed) return;
    const t = setTimeout(() => setShowOrderConfirmed(false), 3000);
    return () => clearTimeout(t);
  }, [showOrderConfirmed]);

  const categories = useMemo(
    () => Array.from(new Set(products.map((p) => p.category).filter(Boolean) as string[])).sort(),
    [products]
  );
  const vendors = useMemo(
    () => Array.from(new Set(products.map((p) => p.vendor).filter(Boolean) as string[])).sort(),
    [products]
  );

  const filteredProducts = useMemo(() => {
    let list = products.filter((p) => p.status === 'active');
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          (p.vendor?.toLowerCase().includes(q) ?? false)
      );
    }
    if (filter.categories.length > 0) {
      list = list.filter((p) => p.category && filter.categories.includes(p.category));
    }
    if (filter.vendors.length > 0) {
      list = list.filter((p) => p.vendor && filter.vendors.includes(p.vendor));
    }
    list = list.filter((p) => p.price >= filter.priceMin && p.price <= filter.priceMax);
    const dir = sortAsc ? 1 : -1;
    list = [...list].sort((a, b) => {
      if (sortBy === 'price') return (a.price - b.price) * dir;
      return (a.name.localeCompare(b.name)) * dir;
    });
    return list;
  }, [products, search, filter, sortBy, sortAsc]);

  const selectedProductId =
    typeof activeModal === 'string' && activeModal.startsWith(MODAL_ITEM_PREFIX)
      ? activeModal.slice(MODAL_ITEM_PREFIX.length)
      : null;
  const selectedProduct = selectedProductId
    ? products.find((p) => p.id === selectedProductId) ?? null
    : null;

  const handleOpenItem = (productId: string) => {
    dispatch(openModal(`${MODAL_ITEM_PREFIX}${productId}`));
  };

  const firstCartProduct = useMemo(() => {
    if (cartItems.length === 0) return null;
    const first = products.find((p) => p.id === cartItems[0].productId);
    return first ?? null;
  }, [products, cartItems]);

  const handleSendConfirm = (details: RecipientDetails) => {
    dispatch(
      addOrder({
        id: crypto.randomUUID(),
        productIds: cartItems.map((i) => i.productId),
        status: 'pending',
        createdAt: new Date().toISOString(),
        recipient: details,
      })
    );
    dispatch(clearGift());
    dispatch(closeModal());
    setShowOrderConfirmed(true);
  };

  return (
    <div className="page send-item-page">
      <header className="send-item-header">
        <h1 className="send-item-title">Send Item</h1>
        <div className="send-item-header-actions">
          <input
            type="search"
            className="send-item-search"
            placeholder="Search Items..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Search items"
          />
          <button
            type="button"
            className="send-item-sort"
            onClick={() => setSortAsc((a) => !a)}
            aria-label={sortAsc ? 'Sort ascending' : 'Sort descending'}
            title={sortAsc ? 'Sort ascending' : 'Sort descending'}
          >
            Sort
            <span className="send-item-sort-icon">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 19V5" />
                <polyline points={sortAsc ? '5 12 12 5 19 12' : '5 12 12 19 19 12'} />
              </svg>
            </span>
          </button>
        </div>
      </header>

      <div className="send-item-layout">
        <SendItemFilters
          categories={categories}
          vendors={vendors}
          filter={filter}
          onFilterChange={setFilter}
        />
        <main className="send-item-main">
          <div className="send-item-grid">
            {filteredProducts.map((product) => (
              <SendItemCard
                key={product.id}
                product={product}
                onSelect={(p) => handleOpenItem(p.id)}
              />
            ))}
          </div>
          {filteredProducts.length === 0 && (
            <p className="send-item-empty">No items match your filters.</p>
          )}
        </main>
      </div>

      <footer className="send-item-footer">
        <div className="send-item-footer-lang">
          <select className="send-item-lang-select" aria-label="Language" defaultValue="en">
            <option value="en">English</option>
            <option value="es">Spanish</option>
            <option value="fr">French</option>
          </select>
        </div>
      </footer>

      {selectedProductId && (
        <ItemDetailsModal
          product={selectedProduct}
          onClose={() => dispatch(closeModal())}
          onAddToSend={(productId, qty) => {
            dispatch(addToGift({ productId, quantity: qty }));
            dispatch(closeModal());
            dispatch(openModal(MODAL_SEND));
          }}
        />
      )}
      {activeModal === MODAL_SEND && (
        <SendConnectModal
          onClose={() => dispatch(closeModal())}
          onConfirm={handleSendConfirm}
          selectedProduct={firstCartProduct}
        />
      )}

      {showOrderConfirmed && (
        <OrderConfirmedPopup onClose={() => setShowOrderConfirmed(false)} />
      )}
    </div>
  );
}
