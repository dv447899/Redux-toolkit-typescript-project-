import { useState } from 'react';
import type { Product } from '../../types/product';

interface SendItemCardProps {
  product: Product;
  onSelect: (product: Product) => void;
}

export default function SendItemCard({ product, onSelect }: SendItemCardProps): React.JSX.Element {
  const [imageIndex, setImageIndex] = useState(0);
  const images = product.imageUrls?.length
    ? product.imageUrls
    : product.imageUrl
      ? [product.imageUrl]
      : [];

  return (
    <article
      className="send-item-card"
      onClick={() => onSelect(product)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(product);
        }
      }}
      role="button"
      tabIndex={0}
    >
      <div className="send-item-card__image-wrap">
        <div className="send-item-card__image">
          {images[imageIndex] ? (
            <img src={images[imageIndex]} alt="" />
          ) : (
            <span className="send-item-card__placeholder" aria-hidden />
          )}
        </div>
        {images.length > 1 && (
          <div className="send-item-card__dots">
            {images.map((_, i) => (
              <button
                key={i}
                type="button"
                className={`send-item-card__dot ${i === imageIndex ? 'send-item-card__dot--active' : ''}`}
                onClick={(e) => {
                  e.stopPropagation();
                  setImageIndex(i);
                }}
                aria-label={`Image ${i + 1}`}
              />
            ))}
          </div>
        )}
      </div>
      <div className="send-item-card__body">
        <h3 className="send-item-card__name">{product.name}</h3>
        <p className="send-item-card__price">${product.price.toFixed(2)}</p>
        <p className="send-item-card__vendor">
          <span className="send-item-card__vendor-label">Vendor</span>
          <span className="send-item-card__vendor-name">{product.vendor ?? '—'}</span>
        </p>
      </div>
    </article>
  );
}
