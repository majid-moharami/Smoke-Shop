import { useEffect, useMemo, useRef, useState, type MouseEvent } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import {
  Check,
  Flame,
  MapPin,
  Phone,
  Search,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Truck,
  Wind,
} from 'lucide-react';
import {
  BUYER_HELPERS,
  CATEGORIES,
  PRODUCTS,
  formatToman,
  toPersianDigits,
} from './data/shopData';
import { CartItem, CategoryId, Product, ProductVariant } from './types/shop';
import { SmokeBackdrop, SmokeBackdropHandle } from './components/SmokeBackdrop';
import { ProductCard } from './components/ProductCard';
import { ProductModal } from './components/ProductModal';
import { CartDrawer } from './components/CartDrawer';
import { AgeGateModal } from './components/AgeGateModal';

type SortMode = 'popular' | 'cheap' | 'expensive';

const HERO_IDS = ['xros-pro', 'aegis-l200', 'geekbar-pulse', 'zippo-winston'];

export function App() {
  const [ageConfirmed, setAgeConfirmed] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem('smoke_club_age_ok') === '1';
    } catch {
      return false;
    }
  });

  const smokeRef = useRef<SmokeBackdropHandle | null>(null);

  // Hero auto-rotating showcase
  const heroItems = useMemo(
    () => HERO_IDS.map((id) => PRODUCTS.find((p) => p.id === id)!).filter(Boolean),
    []
  );
  const [heroIdx, setHeroIdx] = useState(0);
  const [heroPaused, setHeroPaused] = useState(false);

  useEffect(() => {
    if (heroPaused) return;
    const timer = window.setInterval(() => {
      setHeroIdx((prev) => (prev + 1) % heroItems.length);
    }, 5200);
    return () => window.clearInterval(timer);
  }, [heroPaused, heroItems.length]);

  const activeHero = heroItems[heroIdx];

  // Mouse-follow 3D tilt for hero product showcase
  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const smoothRotateX = useSpring(useTransform(tiltY, [-0.5, 0.5], [9, -9]), {
    stiffness: 180,
    damping: 20,
  });
  const smoothRotateY = useSpring(useTransform(tiltX, [-0.5, 0.5], [-10, 10]), {
    stiffness: 180,
    damping: 20,
  });

  const handleHeroPointerMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    tiltX.set((e.clientX - rect.left) / rect.width - 0.5);
    tiltY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const resetHeroTilt = () => {
    tiltX.set(0);
    tiltY.set(0);
    setHeroPaused(false);
  };

  // Catalog state
  const [activeCat, setActiveCat] = useState<CategoryId>('all');
  const [sortBy, setSortBy] = useState<SortMode>('popular');
  const [searchQuery, setSearchQuery] = useState('');

  // Modal, Cart & Toast
  const [modalTarget, setModalTarget] = useState<{
    product: Product;
    variant: ProductVariant;
  } | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 2600);
    return () => window.clearTimeout(t);
  }, [toast]);

  const confirmAge = () => {
    setAgeConfirmed(true);
    try {
      sessionStorage.setItem('smoke_club_age_ok', '1');
    } catch {
      // ignore storage failure
    }
    smokeRef.current?.burst(window.innerWidth * 0.5, window.innerHeight * 0.5);
  };

  const addToCart = (product: Product, variant: ProductVariant, x?: number, y?: number) => {
    setCart((prev) => {
      const existing = prev.find(
        (i) => i.product.id === product.id && i.variant.id === variant.id
      );
      if (existing) {
        return prev.map((i) =>
          i.product.id === product.id && i.variant.id === variant.id
            ? { ...i, quantity: i.quantity + 1 }
            : i
        );
      }
      return [...prev, { product, variant, quantity: 1 }];
    });
    smokeRef.current?.burst(x, y);
    setToast(`«${product.name}» به سبد خرید اضافه شد`);
  };

  const updateCartQty = (productId: string, variantId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((i) =>
          i.product.id === productId && i.variant.id === variantId
            ? { ...i, quantity: i.quantity + delta }
            : i
        )
        .filter((i) => i.quantity > 0)
    );
  };

  const removeCartItem = (productId: string, variantId: string) => {
    setCart((prev) =>
      prev.filter((i) => !(i.product.id === productId && i.variant.id === variantId))
    );
  };

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim();
    const list = PRODUCTS.filter((p) => {
      if (activeCat !== 'all' && p.category !== activeCat) return false;
      if (!q) return true;
      return (
        p.name.includes(q) ||
        p.brand.includes(q) ||
        p.subtitle.includes(q) ||
        p.code.includes(q)
      );
    });
    if (sortBy === 'cheap') return [...list].sort((a, b) => a.price - b.price);
    if (sortBy === 'expensive') return [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [activeCat, searchQuery, sortBy]);

  const totalBagCount = cart.reduce((s, i) => s + i.quantity, 0);

  return (
    <div className="app-wrapper">
      {/* Live Interactive Canvas Smoke + Floating Embers */}
      <SmokeBackdrop ref={smokeRef} />

      {/* Subtle Moving Ambient Aurora Blobs */}
      <div className="ambient-orbs" aria-hidden="true">
        <div className="orb orb-copper" />
        <div className="orb orb-slate" />
      </div>

      {!ageConfirmed && <AgeGateModal onConfirm={confirmAge} />}

      {/* Infinite Scrolling Guarantee Marquee */}
      <div className="marquee-bar">
        <div className="marquee-track">
          <span>
            ارسال اکسپرس ۱ ساعته تهران • ضمانت ۱۰۰٪ اصالت کالا و اسکرچ‌کد • قیمت رقابتی بازار و ترب •
            مشاوره رایگان انتخاب پاد و سالت • فروش فقط به افراد بالای ۱۸ سال •
          </span>
          <span aria-hidden="true">
            ارسال اکسپرس ۱ ساعته تهران • ضمانت ۱۰۰٪ اصالت کالا و اسکرچ‌کد • قیمت رقابتی بازار و ترب •
            مشاوره رایگان انتخاب پاد و سالت • فروش فقط به افراد بالای ۱۸ سال •
          </span>
        </div>
      </div>

      {/* Minimal Glassmorphic Header */}
      <header className="site-header">
        <div className="container header-inner">
          <a href="#top" className="logo-link">
            <motion.span
              className="logo-badge"
              whileHover={{ rotate: 8, scale: 1.06 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              <Flame size={19} />
            </motion.span>
            <div className="logo-texts">
              <strong>اسموک کلاب</strong>
              <span>مرجع تخصصی ویپ، پاد و دخانیات</span>
            </div>
          </a>

          <nav className="nav-links" aria-label="منوی اصلی">
            <a href="#top">ویترین ویژه</a>
            <a href="#catalog">فروشگاه محصولات</a>
            <a href="#guide">راهنمای انتخاب</a>
          </nav>

          <div className="header-right">
            <label className="search-field">
              <Search size={15} />
              <input
                type="search"
                value={searchQuery}
                placeholder="جستجوی پاد، ویپ، سالت، سیگار..."
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  if (e.target.value && activeCat !== 'all') setActiveCat('all');
                }}
              />
            </label>

            <motion.button
              type="button"
              className="header-cart-btn"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setCartOpen(true)}
            >
              <ShoppingBag size={17} />
              <span>سبد خرید</span>
              {totalBagCount > 0 && (
                <motion.span
                  key={totalBagCount}
                  className="cart-count-chip"
                  initial={{ scale: 0.6 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 450, damping: 18 }}
                >
                  {toPersianDigits(totalBagCount)}
                </motion.span>
              )}
            </motion.button>
          </div>
        </div>
      </header>

      <main id="top" className="main-content">
        {/* HERO SECTION */}
        <section className="hero-section">
          <div className="container hero-grid">
            <motion.div
              className="hero-text-col"
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <motion.div
                className="hero-pill"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1 }}
              >
                <Sparkles size={14} />
                تنوع کامل برندهای اصلی بازار ایران با اسکرچ‌کد معتبر
              </motion.div>

              <h1 className="hero-heading">
                دنیای واقعی
                <span className="text-ember"> ویپ، پاد سیستم </span>
                و دخانیات اصیل
              </h1>

              <p className="hero-lead">
                انتخاب مستقیم از پرفروش‌ترین دستگاه‌های ویپرسو، یوول، گیگ‌ویپ، ووپو، سالت‌های نستی و
                اکسسوری‌های کلاسیک با قیمت روز بازار و ارسال فوری.
              </p>

              <div className="hero-actions">
                <motion.a
                  href="#catalog"
                  className="btn-ember-lg"
                  whileHover={{ scale: 1.03, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                >
                  <ShoppingBag size={18} />
                  مشاهده محصولات فروشگاه
                </motion.a>

                <motion.button
                  type="button"
                  className="btn-smoke-ghost"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={(e) => smokeRef.current?.burst(e.clientX, e.clientY)}
                >
                  <Wind size={18} />
                  افکت دود در فضا
                </motion.button>
              </div>

              <div className="hero-trust-row">
                <div className="trust-chip">
                  <ShieldCheck size={16} />
                  <span>ضمانت ۱۰۰٪ اصالت</span>
                </div>
                <div className="trust-chip">
                  <Truck size={16} />
                  <span>ارسال سریع تهران و شهرستان</span>
                </div>
              </div>
            </motion.div>

            {/* Interactive Floating Spotlight Card */}
            <div
              className="hero-spotlight-col"
              onMouseEnter={() => setHeroPaused(true)}
              onMouseMove={handleHeroPointerMove}
              onMouseLeave={resetHeroTilt}
            >
              <motion.div
                className="spotlight-card"
                style={{
                  rotateX: smoothRotateX,
                  rotateY: smoothRotateY,
                  transformPerspective: 1000,
                }}
              >
                <div
                  className="spotlight-glow"
                  style={{ background: activeHero.glowHex }}
                  aria-hidden="true"
                />

                <div className="spotlight-topbar">
                  <span className="spotlight-brand">{activeHero.brand}</span>
                  <span className="spotlight-badge">{activeHero.badge ?? 'پیشنهاد ویژه'}</span>
                </div>

                <div className="spotlight-stage">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeHero.id}
                      className="spotlight-img-wrap"
                      initial={{ opacity: 0, scale: 0.9, y: 18 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.92, y: -16 }}
                      transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <motion.img
                        src={activeHero.image}
                        alt={activeHero.name}
                        className="spotlight-img"
                        animate={{ y: [0, -10, 0] }}
                        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                      />
                    </motion.div>
                  </AnimatePresence>
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeHero.id}
                    className="spotlight-footer"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.25 }}
                  >
                    <div>
                      <h2 className="spotlight-title">{activeHero.name}</h2>
                      <span className="spotlight-price">{formatToman(activeHero.price)}</span>
                    </div>

                    <motion.button
                      type="button"
                      className="spotlight-cta"
                      whileTap={{ scale: 0.95 }}
                      onClick={() =>
                        setModalTarget({ product: activeHero, variant: activeHero.variants[0] })
                      }
                    >
                      بررسی و خرید
                    </motion.button>
                  </motion.div>
                </AnimatePresence>

                <div className="spotlight-dots" role="tablist" aria-label="محصولات ویترین">
                  {heroItems.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={idx === heroIdx}
                      className={`spot-dot ${idx === heroIdx ? 'is-active' : ''}`}
                      onClick={() => setHeroIdx(idx)}
                      aria-label={item.name}
                    />
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* SIMPLE & ANIMATED PRODUCT CATALOG */}
        <section id="catalog" className="catalog-section">
          <div className="container">
            <motion.div
              className="catalog-header"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45 }}
            >
              <div>
                <span className="section-kicker">موجودی به‌روز فروشگاه</span>
                <h2 className="section-title">محصولات پرفروش بازار ایران</h2>
              </div>

              <select
                className="sort-dropdown"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortMode)}
                aria-label="مرتب‌سازی"
              >
                <option value="popular">مرتب‌سازی: پرفروش‌ترین</option>
                <option value="cheap">ارزان‌ترین به گران‌ترین</option>
                <option value="expensive">گران‌ترین به ارزان‌ترین</option>
              </select>
            </motion.div>

            {/* Animated layoutId Category Tabs */}
            <div className="category-bar" role="tablist" aria-label="دسته‌بندی محصولات">
              {CATEGORIES.map((cat) => {
                const active = activeCat === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    className={`cat-pill ${active ? 'is-active' : ''}`}
                    onClick={() => setActiveCat(cat.id)}
                  >
                    {active && (
                      <motion.span
                        layoutId="active-cat-pill"
                        className="cat-pill-bg"
                        transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                      />
                    )}
                    <span className="cat-pill-text">{cat.label}</span>
                  </button>
                );
              })}
            </div>

            {filteredProducts.length === 0 ? (
              <div className="empty-state">
                <p>محصولی با این عبارت پیدا نشد.</p>
                <button
                  type="button"
                  className="btn-smoke-ghost"
                  onClick={() => {
                    setActiveCat('all');
                    setSearchQuery('');
                  }}
                >
                  نمایش همه محصولات
                </button>
              </div>
            ) : (
              <div className="products-grid">
                {filteredProducts.map((product, index) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    index={index}
                    onInspect={(p, v) => setModalTarget({ product: p, variant: v })}
                    onAddToCart={addToCart}
                  />
                ))}
              </div>
            )}
          </div>
        </section>

        {/* SIMPLE 3-CARD BUYER GUIDE */}
        <section id="guide" className="guide-section">
          <div className="container">
            <motion.div
              className="guide-header"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45 }}
            >
              <span className="section-kicker">انتخاب سریع و هوشمند</span>
              <h2 className="section-title">کدام دستگاه مناسب شماست؟</h2>
            </motion.div>

            <div className="guide-cards-grid">
              {BUYER_HELPERS.map((item, idx) => {
                const targetProduct = PRODUCTS.find((p) => p.id === item.productId)!;
                return (
                  <motion.div
                    key={item.id}
                    className="guide-card"
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45, delay: idx * 0.08 }}
                    whileHover={{ y: -5 }}
                  >
                    <h3>{item.title}</h3>
                    <p className="guide-card-desc">{item.desc}</p>
                    <div className="guide-card-tip">{item.suggestion}</div>
                    <button
                      type="button"
                      className="guide-open-btn"
                      onClick={() =>
                        setModalTarget({
                          product: targetProduct,
                          variant: targetProduct.variants[0],
                        })
                      }
                    >
                      مشاهده دستگاه پیشنهادی
                    </button>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      {/* SIMPLE PERSIAN FOOTER */}
      <footer className="site-footer">
        <div className="container">
          <div className="footer-warning">
            هشدار: محصولات حاوی نیکوتین اعتیادآور هستند و فروش آن‌ها به افراد زیر ۱۸ سال ممنوع است.
          </div>

          <div className="footer-row">
            <div className="footer-brand">
              <strong>اسموک کلاب</strong>
              <span>عرضه مستقیم ویپ، پاد سیستم، سالت نیکوتین و اکسسوری با اسکرچ‌کد معتبر</span>
            </div>

            <div className="footer-contacts">
              <span>
                <MapPin size={15} /> تهران، خیابان ولیعصر، پاساژ تخصصی دخانیات — همه‌روزه ۱۰ الی ۲۲
              </span>
              <span>
                <Phone size={15} /> ۰۲۱-۸۸۴۵۹۱۲۰ · پشتیبانی واتساپ و تلگرام
              </span>
            </div>
          </div>
        </div>
      </footer>

      <ProductModal
        product={modalTarget?.product ?? null}
        initialVariant={modalTarget?.variant ?? null}
        onClose={() => setModalTarget(null)}
        onAddToCart={addToCart}
      />

      <CartDrawer
        open={cartOpen}
        items={cart}
        onClose={() => setCartOpen(false)}
        onUpdateQty={updateCartQty}
        onRemove={removeCartItem}
      />

      <AnimatePresence>
        {toast && (
          <motion.div
            className="toast-banner"
            initial={{ opacity: 0, y: 24, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.94 }}
            role="status"
          >
            <Check size={16} />
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
