import { AnimatePresence, motion } from 'framer-motion';
import { Minus, Plus, ShieldCheck, ShoppingBag, Trash2, Truck, X } from 'lucide-react';
import { CartItem } from '../types/shop';
import { formatToman, toPersianDigits } from '../data/shopData';

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (productId: string, variantId: string, delta: number) => void;
  onRemove: (productId: string, variantId: string) => void;
}

const FREE_SHIPPING_THRESHOLD = 5000000;

export function CartDrawer({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemove,
}: CartDrawerProps) {
  const subtotal = items.reduce((sum, i) => sum + i.product.price * i.quantity, 0);
  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const progress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);
  const totalCount = items.reduce((s, i) => s + i.quantity, 0);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="drawer-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
        >
          <motion.aside
            className="cart-panel"
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', stiffness: 330, damping: 32 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="cart-panel-header">
              <div className="cart-panel-title">
                <ShoppingBag size={18} />
                <h3>سبد خرید شما</h3>
                <span className="cart-badge-pill">{toPersianDigits(totalCount)}</span>
              </div>
              <button
                type="button"
                className="cart-close-icon"
                onClick={onClose}
                aria-label="بستن سبد خرید"
              >
                <X size={20} />
              </button>
            </div>

            <div className="cart-shipping-bar">
              <div className="shipping-row">
                <Truck size={15} />
                {remaining === 0 ? (
                  <span>تبریک! سفارش شما شامل <strong>ارسال رایگان اکسپرس</strong> است</span>
                ) : (
                  <span>
                    تا ارسال رایگان: <strong>{formatToman(remaining)}</strong> مانده
                  </span>
                )}
              </div>
              <div className="shipping-track">
                <motion.div
                  className="shipping-fill"
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.35 }}
                />
              </div>
            </div>

            <div className="cart-items-body">
              {items.length === 0 ? (
                <div className="cart-empty-box">
                  <ShoppingBag size={40} strokeWidth={1.4} />
                  <p>سبد خرید شما هنوز خالی است</p>
                  <span>از بین پاد سیستم‌ها، ویپ‌ها یا سالت‌های فروشگاه انتخاب کنید.</span>
                </div>
              ) : (
                <AnimatePresence initial={false}>
                  {items.map((item) => (
                    <motion.div
                      key={`${item.product.id}-${item.variant.id}`}
                      className="cart-row"
                      layout
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: -30 }}
                    >
                      <img src={item.product.image} alt={item.product.name} className="cart-thumb" />
                      <div className="cart-row-info">
                        <span className="cart-row-brand">{item.product.brand}</span>
                        <div className="cart-row-name">{item.product.name}</div>
                        <div className="cart-row-variant">{item.variant.name}</div>

                        <div className="cart-row-bottom">
                          <div className="qty-box">
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.product.id, item.variant.id, 1)}
                              aria-label="افزایش تعداد"
                            >
                              <Plus size={13} />
                            </button>
                            <span>{toPersianDigits(item.quantity)}</span>
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.product.id, item.variant.id, -1)}
                              aria-label="کاهش تعداد"
                            >
                              <Minus size={13} />
                            </button>
                          </div>

                          <strong className="cart-row-price">
                            {formatToman(item.product.price * item.quantity)}
                          </strong>

                          <button
                            type="button"
                            className="cart-trash-btn"
                            onClick={() => onRemove(item.product.id, item.variant.id)}
                            aria-label="حذف از سبد"
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              )}
            </div>

            <div className="cart-panel-footer">
              <div className="cart-total-row">
                <span>جمع کل قابل پرداخت</span>
                <strong>{formatToman(subtotal)}</strong>
              </div>
              <div className="cart-ui-notice">
                <ShieldCheck size={15} />
                <span>پیش‌نمایش رابط کاربری فروشگاه — اتصال به درگاه پرداخت در مرحله بعد فعال می‌شود.</span>
              </div>
              <button
                type="button"
                className="modal-buy-btn"
                disabled={items.length === 0}
                onClick={onClose}
              >
                ادامه و تایید پیش‌فاکتور
              </button>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
