import type { Product } from '../types/product';

interface ProductCardProps {
  product: Product;
  onSelect?: (product: Product) => void;
  action?: React.ReactNode;
}

export default function ProductCard({
  product,
  onSelect,
  action,
}: ProductCardProps): React.JSX.Element {
  return (
    <div
      className="product-card"
      role={onSelect ? 'button' : undefined}
      onClick={onSelect ? () => onSelect(product) : undefined}
      onKeyDown={
        onSelect
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') onSelect(product);
            }
          : undefined
      }
      tabIndex={onSelect ? 0 : undefined}
    >
      <div className="product-card__name">{product.name}</div>
      <div className="product-card__meta">
        {product.sku && <span>SKU: {product.sku}</span>}
        <span>${product.price.toFixed(2)}</span>
        <span>Qty: {product.quantity}</span>
      </div>
      {action && <div className="product-card__action">{action}</div>}
    </div>
  );
}
