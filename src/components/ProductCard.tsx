import { useState, type MouseEvent } from 'react';
import { motion } from 'framer-motion';
import { Eye, Plus, Sparkles, Star } from 'lucide-react';
import { Product, ProductVariant } from '../types/shop';
import { formatToman, toPersianDigits } from '../data/shopData';

interface ProductCardProps {
  product: Product;
  index: number;
  onInspect: (product: Product, variant: ProductVariant) => void;
  onAddToCart: (product: Product, variant: ProductVariant, x?: number, y?: number) => void;
}

export function ProductCard({ product, index, onInspect, onAddToCart }: ProductCardProps) {
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant>(product.variants[0]);
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setMousePos({ x, y });
  };

  return (
    <motion.article
      className="product-card"
      initial={{ opacity: 0, y: 28, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.06, 0.28), ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6 }}
      onMouseMove={handleMouseMove}
    >
      <div
        className="card-spotlight-overlay"
        aria-hidden="true"
        style={{
          background: `radial-gradient(260px circle at ${mousePos.x}% ${mousePos.y}%, rgba(255, 255, 255, 0.09), transparent 70%)`,
        }}
      />

      <div className="product-media-box" onClick={() => onInspect(product, selectedVariant)}>
        <div className="product-top-badges">
          <span className="code-pill">کد {product.code}</span>
          {product.badge && (
            <span className="hot-badge">
              <Sparkles size={11} />
              {product.badge}
            </span>
          )}
        </div>

        <div className="product-ambient-aura" style={{ background: product.glowHex }} />

        <motion.img
          src={product.image}
          alt={product.name}
          className="product-photo"
          loading="lazy"
          whileHover={{ scale: 1.07, rotate: -1 }}
          transition={{ type: 'spring', stiffness: 260, damping: 20 }}
        />

        <span className="quick-eye-chip">
          <Eye size={13} />
          مشاهده سریع
        </span>
      </div>

      <div className="product-info">
        <div className="product-brand-row">
          <span className="brand-pill">{product.brand}</span>
          <span className="rating-text">
            <Star size={12} fill="currentColor" />
            {toPersianDigits(product.rating.toFixed(1))} ({toPersianDigits(product.reviews)})
          </span>
        </div>

        <h3 className="product-name" onClick={() => onInspect(product, selectedVariant)}>
          {product.name}
        </h3>
        <p className="product-sub">{product.subtitle}</p>

        <div className="mini-specs-row">
          {product.specs.slice(0, 2).map((s) => (
            <span key={s.label} className="mini-spec-chip">
              {s.value}
            </span>
          ))}
        </div>

        <div className="variant-row">
          <div className="variant-dots">
            {product.variants.map((v) => {
              const active = v.id === selectedVariant.id;
              return (
                <button
                  key={v.id}
                  type="button"
                  className={`variant-dot-btn ${active ? 'is-active' : ''}`}
                  style={{
                    background: v.accentHex
                      ? `linear-gradient(135deg, ${v.colorHex} 55%, ${v.accentHex} 100%)`
                      : v.colorHex,
                  }}
                  title={v.name}
                  aria-label={v.name}
                  onClick={() => setSelectedVariant(v)}
                />
              );
            })}
          </div>
          <span className="variant-label">{selectedVariant.name}</span>
        </div>

        <div className="product-footer">
          <div className="price-col">
            <span className="price-now">{formatToman(product.price)}</span>
            {product.oldPrice && (
              <span className="price-old">{formatToman(product.oldPrice)}</span>
            )}
          </div>

          <motion.button
            type="button"
            className="add-cart-btn"
            whileTap={{ scale: 0.93 }}
            onClick={(e) => onAddToCart(product, selectedVariant, e.clientX, e.clientY)}
          >
            <Plus size={15} />
            افزودن
          </motion.button>
        </div>
      </div>
    </motion.article>
  );
}
