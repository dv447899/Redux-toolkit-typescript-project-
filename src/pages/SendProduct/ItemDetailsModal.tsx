import { useState } from 'react';
import type { Product } from '../../types/product';

const DEFAULT_COLORS = ['Green', 'Yellow', 'Red'];
const DEFAULT_SIZES = ['US-7', 'US-8', 'US-9'];

interface ItemDetailsModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToSend?: (productId: string, quantity: number) => void;
}

const IconVendor = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
    <polyline points="9 22 9 12 15 12 15 22" />
  </svg>
);

const IconBack = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="19" y1="12" x2="5" y2="12" />
    <polyline points="12 19 5 12 12 5" />
  </svg>
);

export default function ItemDetailsModal({
  product,
  onClose,
  onAddToSend,
}: ItemDetailsModalProps): React.JSX.Element | null {
  const [mainImageIndex, setMainImageIndex] = useState(0);
  const [selectedColor, setSelectedColor] = useState<string | null>(null);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);

  if (!product) return null;

  const images = product.imageUrls?.length
    ? product.imageUrls
    : product.imageUrl
      ? [product.imageUrl]
      : [];
  const colors = product.colors?.length ? product.colors : DEFAULT_COLORS;
  const sizes = product.sizes?.length ? product.sizes : DEFAULT_SIZES;
  const displayColor = selectedColor ?? colors[0];
  const displaySize = selectedSize ?? sizes[0];

  const handleSendItem = () => {
    onAddToSend?.(product.id, 1);
    /* Parent closes this modal and opens Send Gift modal - do not call onClose() here or it will close the Send Gift popup */
  };

  return (
    <div className="modal-overlay product-details-overlay" role="dialog" aria-modal="true" aria-labelledby="product-details-title">
      <p id="product-details-title" className="product-details-page-title">Product Details</p>

      <div className="product-details-modal">
        <div className="product-details-modal__head">
          <div>
            <h2 className="product-details-modal__title">Item Details</h2>
            <p className="product-details-modal__subtitle">
              Review product information, pricing, and specifications and other details below.
            </p>
          </div>
          <button
            type="button"
            className="product-details-modal__close"
            onClick={onClose}
            aria-label="Close"
          >
            ×
          </button>
        </div>

        <div className="product-details-modal__body">
          <div className="product-details-modal__col product-details-modal__col--media">
            <div className="product-details-gallery">
              {images.length > 0 && (
                <div className="product-details-gallery__indicators">
                  {images.map((_, i) => (
                    <span
                      key={i}
                      className={`product-details-gallery__indicator ${i === mainImageIndex ? 'product-details-gallery__indicator--active' : ''}`}
                      aria-hidden
                    />
                  ))}
                </div>
              )}
              <div className="product-details-gallery__main">
                {images[mainImageIndex] ? (
                  <img src={images[mainImageIndex]} alt="" />
                ) : (
                  <span className="product-details-gallery__placeholder" aria-hidden />
                )}
              </div>
              {images.length > 1 && (
                <div className="product-details-gallery__thumbs">
                  {images.map((src, i) => (
                    <button
                      key={i}
                      type="button"
                      className={`product-details-gallery__thumb ${i === mainImageIndex ? 'product-details-gallery__thumb--active' : ''}`}
                      onClick={() => setMainImageIndex(i)}
                    >
                      <img src={src} alt="" />
                    </button>
                  ))}
                </div>
              )}
            </div>
            <div className="product-details-vendor">
              <span className="product-details-vendor__icon">
                <IconVendor />
              </span>
              <div>
                <span className="product-details-vendor__label">Vendor Name</span>
                <span className="product-details-vendor__name">{product.vendor ?? 'AKA Vendor'}</span>
              </div>
            </div>
          </div>

          <div className="product-details-modal__col product-details-modal__col--info">
            <h3 className="product-details-item-name">{product.name}</h3>
            <p className="product-details-item-price">${product.price.toFixed(2)}</p>
            <p className="product-details-item-desc">
              {product.description ??
                'Unleash urban energy with every step. These PUMA kicks fuse street-smart style with athletic performance, built for those who don\'t just walk, but move with purpose. Engineered with responsive cushioning, breathable mesh, and a grippy rubber sole, they\'re designed to go the distance.'}
            </p>

            <div className="product-details-options">
              <h4 className="product-details-options__title">Product Options Available</h4>
              <div className="product-details-options__group">
                <span className="product-details-options__label">Select Colors</span>
                <div className="product-details-options__chips">
                  {colors.map((c) => (
                    <button
                      key={c}
                      type="button"
                      className={`product-details-options__chip ${displayColor === c ? 'product-details-options__chip--active' : ''}`}
                      onClick={() => setSelectedColor(c)}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>
              <div className="product-details-options__group">
                <span className="product-details-options__label">Select Size</span>
                <div className="product-details-options__chips">
                  {sizes.map((s) => (
                    <button
                      key={s}
                      type="button"
                      className={`product-details-options__chip ${displaySize === s ? 'product-details-options__chip--active' : ''}`}
                      onClick={() => setSelectedSize(s)}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="product-details-modal__actions">
              <button type="button" className="product-details-btn product-details-btn--back" onClick={onClose}>
                <IconBack />
                Back
              </button>
              {onAddToSend && (
                <button type="button" className="product-details-btn product-details-btn--primary" onClick={handleSendItem}>
                  Send Item
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
