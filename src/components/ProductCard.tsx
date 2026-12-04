import { useMemo, useState } from 'react';
import { Box, Plus, Star } from 'lucide-react';
import { ColorFinish, Product } from '../types/shop';
import { renderProductSnapshot } from '../three/snapshotRenderer';

interface ProductCardProps {
  product: Product;
  onInspect3D: (product: Product, finish: ColorFinish) => void;
  onAddToCart: (product: Product, finish: ColorFinish) => void;
}

export function ProductCard({ product, onInspect3D, onAddToCart }: ProductCardProps) {
  const [selectedFinish, setSelectedFinish] = useState<ColorFinish>(product.finishes[0]);

  const previewUrl = useMemo(() => {
    try {
      return renderProductSnapshot(product.modelKind, selectedFinish);
    } catch {
      return '';
    }
  }, [product.modelKind, selectedFinish]);

  return (
    <article className="product-card">
      <div className="product-card-media">
        <div className="product-card-topbar">
          <span className="sku-tag">{product.sku}</span>
          {product.badge && <span className="badge-pill">{product.badge}</span>}
        </div>

        <button
          type="button"
          className="product-stage-btn"
          onClick={() => onInspect3D(product, selectedFinish)}
          aria-label={`Inspect ${product.name} in 3D`}
        >
          {previewUrl ? (
            <img
              src={previewUrl}
              alt={`${product.name} — ${selectedFinish.name}`}
              className="product-render-img"
              loading="lazy"
            />
          ) : (
            <div className="product-render-fallback">{product.modelKind.toUpperCase()}</div>
          )}
          <span className="inspect-3d-chip">
            <Box size={14} />
            3D Inspect
          </span>
        </button>
      </div>

      <div className="product-card-body">
        <div className="product-meta-row">
          <span className="brand-kicker">{product.brand}</span>
          <span className="rating-chip">
            <Star size={12} fill="currentColor" />
            {product.rating.toFixed(1)} ({product.reviewCount})
          </span>
        </div>

        <h3 className="product-title">{product.name}</h3>
        <p className="product-subtitle">{product.subtitle}</p>

        <div className="spec-chip-row">
          {product.specs.slice(0, 2).map((spec) => (
            <span key={spec.label} className="spec-chip">
              {spec.value}
            </span>
          ))}
        </div>

        <div className="swatch-row">
          <div className="swatch-dots" role="group" aria-label="Colorways">
            {product.finishes.map((fin) => {
              const active = fin.id === selectedFinish.id;
              return (
                <button
                  key={fin.id}
                  type="button"
                  className={`swatch-btn ${active ? 'is-active' : ''}`}
                  style={{
                    background: `linear-gradient(135deg, ${fin.primaryHex} 55%, ${fin.accentHex} 100%)`,
                  }}
                  title={fin.name}
                  aria-label={fin.name}
                  onClick={() => setSelectedFinish(fin)}
                />
              );
            })}
          </div>
          <span className="swatch-name">{selectedFinish.name}</span>
        </div>

        <div className="product-card-footer">
          <div className="price-stack">
            <span className="price-main">${product.price.toFixed(2)}</span>
            {product.compareAtPrice && (
              <span className="price-compare">${product.compareAtPrice.toFixed(2)}</span>
            )}
          </div>

          <div className="card-actions">
            <button
              type="button"
              className="btn-secondary-sm"
              onClick={() => onInspect3D(product, selectedFinish)}
            >
              3D View
            </button>
            <button
              type="button"
              className="btn-primary-sm"
              onClick={() => onAddToCart(product, selectedFinish)}
            >
              <Plus size={15} />
              Add
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
