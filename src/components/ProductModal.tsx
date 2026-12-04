import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, ShieldCheck, ShoppingBag, Star, X } from 'lucide-react';
import { Product, ProductVariant } from '../types/shop';
import { formatToman, toPersianDigits } from '../data/shopData';

interface ProductModalProps {
  product: Product | null;
  initialVariant: ProductVariant | null;
  onClose: () => void;
  onAddToCart: (product: Product, variant: ProductVariant, x?: number, y?: number) => void;
}

export function ProductModal({
  product,
  initialVariant,
  onClose,
  onAddToCart,
}: ProductModalProps) {
  const [variant, setVariant] = useState<ProductVariant | null>(initialVariant);

  useEffect(() => {
    setVariant(initialVariant);
  }, [initialVariant]);

  useEffect(() => {
    if (!product) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [product, onClose]);

  return (
    <AnimatePresence>
      {product && variant && (
        <motion.div
          className="modal-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
        >
          <motion.div
            className="quick-modal"
            initial={{ opacity: 0, scale: 0.92, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 18 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="modal-x-btn"
              onClick={onClose}
              aria-label="بستن پنجره"
            >
              <X size={20} />
            </button>

            <div className="modal-photo-pane">
              <div className="modal-aura" style={{ background: product.glowHex }} />
              <motion.img
                src={product.image}
                alt={product.name}
                className="modal-photo"
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
              />
              <span className="modal-nic-chip">{product.nicotineTag}</span>
            </div>

            <div className="modal-details-pane">
              <div className="modal-top-meta">
                <span className="brand-pill">{product.brand}</span>
                <span className="rating-text">
                  <Star size={13} fill="currentColor" />
                  {toPersianDigits(product.rating.toFixed(1))} ({toPersianDigits(product.reviews)} نظر)
                </span>
              </div>

              <h2 className="modal-title">{product.name}</h2>
              <p className="modal-desc">{product.description}</p>

              <div className="modal-price-bar">
                <div>
                  <span className="modal-price">{formatToman(product.price)}</span>
                  {product.oldPrice && (
                    <span className="modal-old-price">{formatToman(product.oldPrice)}</span>
                  )}
                </div>
                <span className="stock-ok-pill">
                  <CheckCircle2 size={13} />
                  موجود در انبار
                </span>
              </div>

              <div className="modal-block">
                <div className="modal-block-label">
                  انتخاب رنگ / طعم: <strong>{variant.name}</strong>
                </div>
                <div className="modal-variants-list">
                  {product.variants.map((v) => (
                    <button
                      key={v.id}
                      type="button"
                      className={`modal-var-btn ${v.id === variant.id ? 'is-active' : ''}`}
                      onClick={() => setVariant(v)}
                    >
                      <span
                        className="var-color-circle"
                        style={{
                          background: v.accentHex
                            ? `linear-gradient(135deg, ${v.colorHex} 55%, ${v.accentHex} 100%)`
                            : v.colorHex,
                        }}
                      />
                      {v.name}
                    </button>
                  ))}
                </div>
              </div>

              <div className="modal-block">
                <div className="modal-block-label">مشخصات فنی کالا</div>
                <div className="modal-specs-grid">
                  {product.specs.map((s) => (
                    <div key={s.label} className="modal-spec-cell">
                      <span>{s.label}</span>
                      <strong>{s.value}</strong>
                    </div>
                  ))}
                </div>
              </div>

              <div className="modal-guarantees">
                <span>
                  <ShieldCheck size={14} />
                  ضمانت اصالت و اسکرچ‌کد معتبر
                </span>
              </div>

              <motion.button
                type="button"
                className="modal-buy-btn"
                whileTap={{ scale: 0.97 }}
                onClick={(e) => {
                  onAddToCart(product, variant, e.clientX, e.clientY);
                  onClose();
                }}
              >
                <ShoppingBag size={18} />
                افزودن به سبد خرید — {formatToman(product.price)}
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
