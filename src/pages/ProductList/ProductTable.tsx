import { useState } from 'react';
import { useAppSelector, useAppDispatch } from '../../app/hooks';
import { selectPaginatedProducts } from '../../features/products/selectors';
import { updateProduct } from '../../features/products/productsSlice';
import type { Product } from '../../types/product';

interface ProductTableProps {
  onEdit?: (product: Product) => void;
  onDelete?: (id: string) => void;
}

const IconDots = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <circle cx="12" cy="6" r="1.5" />
    <circle cx="12" cy="12" r="1.5" />
    <circle cx="12" cy="18" r="1.5" />
  </svg>
);

export default function ProductTable({
  onEdit,
  onDelete,
}: ProductTableProps): React.JSX.Element {
  const products = useAppSelector(selectPaginatedProducts);
  const dispatch = useAppDispatch();
  const [menuOpenId, setMenuOpenId] = useState<string | null>(null);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleSelectAll = () => {
    if (selectedIds.size === products.length) setSelectedIds(new Set());
    else setSelectedIds(new Set(products.map((p) => p.id)));
  };

  const toggleStatus = (p: Product) => {
    dispatch(
      updateProduct({
        ...p,
        status: p.status === 'active' ? 'inactive' : 'active',
      })
    );
    setMenuOpenId(null);
  };

  if (products.length === 0) {
    return (
      <div className="product-list product-list--empty">
        <p>No products match your filters. Try changing filters or add a new product.</p>
      </div>
    );
  }

  return (
    <div className="product-list">
      <table className="product-table">
        <thead>
          <tr>
            <th className="product-table__th product-table__th--check">
              <input
                type="checkbox"
                checked={products.length > 0 && selectedIds.size === products.length}
                onChange={toggleSelectAll}
                aria-label="Select all"
              />
            </th>
            <th className="product-table__th">Product</th>
            <th className="product-table__th">Product ID</th>
            <th className="product-table__th">Status</th>
            <th className="product-table__th product-table__th--menu" />
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <tr key={product.id} className="product-table__row">
              <td className="product-table__td product-table__td--check">
                <input
                  type="checkbox"
                  checked={selectedIds.has(product.id)}
                  onChange={() => toggleSelect(product.id)}
                  aria-label={`Select ${product.name}`}
                />
              </td>
              <td className="product-table__td product-table__td--product">
                <div className="product-table__thumb">
                  {(product.imageUrl ?? product.imageUrls?.[0]) ? (
                    <img src={product.imageUrl ?? product.imageUrls?.[0]} alt="" />
                  ) : null}
                </div>
                <div className="product-table__product-info">
                  <span className="product-table__name">{product.name}</span>
                  <span className="product-table__price">${product.price.toFixed(2)}</span>
                </div>
              </td>
              <td className="product-table__td product-table__td--id">
                {product.sku ?? product.id.slice(0, 7)}
              </td>
              <td className="product-table__td product-table__td--status">
                <span className={`product-table__badge product-table__badge--${product.status}`}>
                  {product.status === 'active' ? 'Active' : 'Inactive'}
                </span>
              </td>
              <td className="product-table__td product-table__td--menu">
                <div className="product-table__menu-wrap">
                  <button
                    type="button"
                    className="product-table__menu-btn"
                    onClick={() => setMenuOpenId(menuOpenId === product.id ? null : product.id)}
                    aria-label="Open menu"
                  >
                    <IconDots />
                  </button>
                  {menuOpenId === product.id && (
                    <div className="product-table__dropdown">
                      <button type="button" onClick={() => onEdit?.(product)}>
                        Edit
                      </button>
                      <button type="button" onClick={() => toggleStatus(product)}>
                        {product.status === 'active' ? 'Mark Inactive' : 'Mark Active'}
                      </button>
                      {onDelete && (
                        <button type="button" onClick={() => onDelete(product.id)}>
                          Delete
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
