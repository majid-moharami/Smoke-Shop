import { Minus, Plus, ShieldCheck, ShoppingBag, Trash2, Truck, X } from 'lucide-react';
import { CartItem } from '../types/shop';

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (productId: string, finishId: string, delta: number) => void;
  onRemove: (productId: string, finishId: string) => void;
}

const FREE_SHIPPING_THRESHOLD = 75;

export function CartDrawer({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemove,
}: CartDrawerProps) {
  if (!open) return null;

  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const progress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);

  return (
    <div className="drawer-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <aside className="cart-drawer" onClick={(e) => e.stopPropagation()}>
        <div className="cart-header">
          <div className="cart-title-wrap">
            <ShoppingBag size={18} />
            <h3>Your Order Bag</h3>
            <span className="cart-count-pill">
              {items.reduce((s, i) => s + i.quantity, 0)}
            </span>
          </div>
          <button type="button" className="icon-close-btn" onClick={onClose} aria-label="Close Bag">
            <X size={20} />
          </button>
        </div>

        <div className="shipping-meter">
          <div className="shipping-meter-text">
            <Truck size={15} />
            {remaining === 0 ? (
              <span>Unlocked <strong>Free Express Shipping</strong></span>
            ) : (
              <span>
                Add <strong>${remaining.toFixed(2)}</strong> more for free express shipping
              </span>
            )}
          </div>
          <div className="shipping-bar-track">
            <div className="shipping-bar-fill" style={{ width: `${progress}%` }} />
          </div>
        </div>

        <div className="cart-items-scroll">
          {items.length === 0 ? (
            <div className="cart-empty">
              <ShoppingBag size={36} strokeWidth={1.5} />
              <p>Your bag is currently empty.</p>
              <span>Explore the 3D showcase or catalog to add hardware and packs.</span>
            </div>
          ) : (
            items.map((item) => (
              <div key={`${item.product.id}-${item.finish.id}`} className="cart-item">
                <div className="cart-item-swatch" style={{ background: item.finish.primaryHex }}>
                  <span style={{ background: item.finish.accentHex }} />
                </div>
                <div className="cart-item-info">
                  <div className="cart-item-brand">{item.product.brand}</div>
                  <div className="cart-item-name">{item.product.name}</div>
                  <div className="cart-item-variant">
                    {item.finish.name} · <span>{item.product.sku}</span>
                  </div>
                  <div className="cart-item-controls">
                    <div className="qty-stepper">
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.product.id, item.finish.id, -1)}
                        aria-label="Decrease quantity"
                      >
                        <Minus size={13} />
                      </button>
                      <span>{item.quantity}</span>
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.product.id, item.finish.id, 1)}
                        aria-label="Increase quantity"
                      >
                        <Plus size={13} />
                      </button>
                    </div>
                    <strong className="cart-item-price">
                      ${(item.product.price * item.quantity).toFixed(2)}
                    </strong>
                    <button
                      type="button"
                      className="remove-item-btn"
                      onClick={() => onRemove(item.product.id, item.finish.id)}
                      aria-label="Remove item"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="cart-footer">
          <div className="cart-subtotal-row">
            <span>Subtotal</span>
            <strong>${subtotal.toFixed(2)}</strong>
          </div>
          <div className="cart-preview-note">
            <ShieldCheck size={15} />
            <span>
              Storefront UI Preview — Adult ID verification &amp; payment gateway connect in the next phase.
            </span>
          </div>
          <button
            type="button"
            className="btn-primary-full"
            disabled={items.length === 0}
            onClick={onClose}
          >
            Continue Browsing Storefront
          </button>
        </div>
      </aside>
    </div>
  );
}
