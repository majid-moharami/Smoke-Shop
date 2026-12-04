import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Box,
  Check,
  Flame,
  Layers,
  MapPin,
  Phone,
  RotateCcw,
  RotateCw,
  Search,
  ShieldCheck,
  ShoppingBag,
  SlidersHorizontal,
  Wind,
} from 'lucide-react';
import {
  CATEGORIES,
  HERO_SHOWCASE,
  NICOTINE_FILTERS,
  PAIRING_GUIDES,
  PRODUCTS,
} from './data/shopData';
import {
  CartItem,
  CategoryId,
  ColorFinish,
  NicotineLevel,
  Product,
} from './types/shop';
import { Scene3DCanvas, Scene3DHandle } from './components/Scene3DCanvas';
import { ProductCard } from './components/ProductCard';
import { Product3DModal } from './components/Product3DModal';
import { CartDrawer } from './components/CartDrawer';
import { AgeGateModal } from './components/AgeGateModal';
import { renderProductSnapshot } from './three/snapshotRenderer';

type SortOption = 'featured' | 'price-asc' | 'price-desc';

export function App() {
  const [ageConfirmed, setAgeConfirmed] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem('ash_coil_age_ok') === '1';
    } catch {
      return false;
    }
  });

  // Hero 3D Stage State
  const [heroIdx, setHeroIdx] = useState(0);
  const currentHero = HERO_SHOWCASE[heroIdx];
  const [heroFinish, setHeroFinish] = useState<ColorFinish>(HERO_SHOWCASE[0].finishes[0]);
  const [heroAutoSpin, setHeroAutoSpin] = useState(true);
  const [heroExploded, setHeroExploded] = useState(false);
  const heroSceneRef = useRef<Scene3DHandle | null>(null);

  // Catalog Filters
  const [activeCategory, setActiveCategory] = useState<CategoryId>('all');
  const [activeNicotine, setActiveNicotine] = useState<NicotineLevel>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  // Pairing Guide
  const [activeGuideId, setActiveGuideId] = useState<string>(PAIRING_GUIDES[0].id);

  // Modal & Cart Drawer
  const [modalTarget, setModalTarget] = useState<{
    product: Product;
    finish: ColorFinish;
    exploded?: boolean;
  } | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  useEffect(() => {
    if (!toastMsg) return;
    const timer = window.setTimeout(() => setToastMsg(null), 2400);
    return () => window.clearTimeout(timer);
  }, [toastMsg]);

  const handleConfirmAge = () => {
    setAgeConfirmed(true);
    try {
      sessionStorage.setItem('ash_coil_age_ok', '1');
    } catch {
      // ignore storage errors
    }
  };

  const selectHeroModel = (idx: number) => {
    setHeroIdx(idx);
    setHeroFinish(HERO_SHOWCASE[idx].finishes[0]);
    setHeroExploded(false);
  };

  const addToCart = (product: Product, finish: ColorFinish) => {
    setCart((prev) => {
      const existing = prev.find(
        (item) => item.product.id === product.id && item.finish.id === finish.id
      );
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id && item.finish.id === finish.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, finish, quantity: 1 }];
    });
    setToastMsg(`Added ${product.name} (${finish.name})`);
  };

  const updateCartQty = (productId: string, finishId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.product.id === productId && item.finish.id === finishId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (productId: string, finishId: string) => {
    setCart((prev) =>
      prev.filter((item) => !(item.product.id === productId && item.finish.id === finishId))
    );
  };

  const handleAddHeroToCart = () => {
    const match = PRODUCTS.find((p) => p.modelKind === currentHero.modelKind) ?? PRODUCTS[0];
    addToCart(match, heroFinish);
  };

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      if (activeCategory !== 'all' && p.category !== activeCategory) return false;
      if (activeNicotine !== 'all' && p.nicotineLevel !== activeNicotine) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q)
      );
    });

    if (sortBy === 'price-asc') return [...list].sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') return [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [activeCategory, activeNicotine, searchQuery, sortBy]);

  // Pre-rendered 3D snapshots for the 3-column Hardware Anatomy Showcase
  const anatomyShowcase = useMemo(() => {
    const targets = [
      PRODUCTS.find((p) => p.id === 'prod-red-king')!,
      PRODUCTS.find((p) => p.id === 'prod-xros-pod')!,
      PRODUCTS.find((p) => p.id === 'prod-centaurus-mod')!,
    ];
    return targets.map((product) => {
      let imgUrl = '';
      try {
        imgUrl = renderProductSnapshot(product.modelKind, product.finishes[0]);
      } catch {
        imgUrl = '';
      }
      return { product, imgUrl };
    });
  }, []);

  const activeGuide = PAIRING_GUIDES.find((g) => g.id === activeGuideId) ?? PAIRING_GUIDES[0];
  const guideProducts = PRODUCTS.filter((p) => activeGuide.productIds.includes(p.id));
  const totalBagCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="site-shell">
      {!ageConfirmed && <AgeGateModal onConfirm={handleConfirmAge} />}

      {/* Top Compliance Ticker */}
      <div className="compliance-bar">
        <div className="container compliance-inner">
          <span>21+ ADULT USE ONLY · WARNING: NICOTINE IS AN ADDICTIVE CHEMICAL</span>
          <span className="compliance-right">
            SAME-DAY DISPATCH BEFORE 4PM · FREE EXPRESS SHIPPING OVER $75
          </span>
        </div>
      </div>

      {/* Storefront Sticky Navigation */}
      <header className="store-header">
        <div className="container header-row">
          <a href="#top" className="brand-mark">
            <span className="brand-square">A&amp;C</span>
            <div className="brand-copy">
              <strong>ASH &amp; COIL</strong>
              <span>TOBACCO · PODS · VAPOR</span>
            </div>
          </a>

          <nav className="header-nav" aria-label="Primary">
            <a href="#stage-3d">3D Studio</a>
            <a href="#anatomy">Cloned Models</a>
            <a href="#catalog">Shop Stock</a>
            <a href="#pairing">Nic &amp; Coil Guide</a>
          </nav>

          <div className="header-actions">
            <label className="header-search">
              <Search size={15} />
              <input
                type="search"
                value={searchQuery}
                placeholder="Search pods, mods, 84mm packs..."
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  if (e.target.value && activeCategory !== 'all') {
                    setActiveCategory('all');
                  }
                }}
              />
            </label>

            <span className="age-verified-pill" title="21+ Verified Session">
              <ShieldCheck size={14} />
              21+
            </span>

            <button
              type="button"
              className="bag-btn"
              onClick={() => setCartOpen(true)}
              aria-label="Open order bag"
            >
              <ShoppingBag size={16} />
              <span>Bag</span>
              {totalBagCount > 0 && <span className="bag-badge">{totalBagCount}</span>}
            </button>
          </div>
        </div>
      </header>

      <main id="top">
        {/* HERO 3D HARDWARE STAGE */}
        <section id="stage-3d" className="hero-stage-section">
          <div className="container hero-grid">
            <div className="hero-controls-col">
              <div className="hero-model-tabs" role="tablist" aria-label="Featured 3D Hardware">
                {HERO_SHOWCASE.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={idx === heroIdx}
                    className={`hero-tab-btn ${idx === heroIdx ? 'is-active' : ''}`}
                    onClick={() => selectHeroModel(idx)}
                  >
                    {item.tabLabel}
                  </button>
                ))}
              </div>

              <div className="hero-tag-row">
                <span className="hero-kicker">{currentHero.tag}</span>
                <span className="hero-spec-mono">{currentHero.specBadge}</span>
              </div>

              <h1 className="hero-title">{currentHero.title}</h1>
              <p className="hero-subtitle">{currentHero.subtitle}</p>

              <div className="hero-finish-block">
                <div className="hero-finish-label">
                  VARIANT / FINISH: <strong>{heroFinish.name}</strong>
                </div>
                <div className="hero-finish-list">
                  {currentHero.finishes.map((fin) => (
                    <button
                      key={fin.id}
                      type="button"
                      className={`hero-finish-chip ${fin.id === heroFinish.id ? 'is-active' : ''}`}
                      onClick={() => setHeroFinish(fin)}
                    >
                      <span
                        className="chip-dot"
                        style={{
                          background: `linear-gradient(135deg, ${fin.primaryHex} 55%, ${fin.accentHex} 100%)`,
                        }}
                      />
                      {fin.name}
                    </button>
                  ))}
                </div>
              </div>

              <div className="hero-cta-row">
                <button type="button" className="btn-copper" onClick={handleAddHeroToCart}>
                  <ShoppingBag size={17} />
                  Add to Bag — ${currentHero.price.toFixed(2)}
                </button>

                <button
                  type="button"
                  className={`btn-outline-dark ${heroExploded ? 'is-active' : ''}`}
                  onClick={() => setHeroExploded((v) => !v)}
                >
                  <Layers size={16} />
                  {heroExploded ? 'Assemble Parts' : currentHero.explodeHint}
                </button>

                <button
                  type="button"
                  className="btn-outline-dark"
                  onClick={() => heroSceneRef.current?.pulseVapor()}
                >
                  {currentHero.modelKind === 'cigarette' ? (
                    <Flame size={16} />
                  ) : (
                    <Wind size={16} />
                  )}
                  {currentHero.puffLabel}
                </button>
              </div>

              <div className="hero-metrics-grid">
                {currentHero.highlights.map((h) => (
                  <div key={h.label} className="hero-metric-cell">
                    <span>{h.label}</span>
                    <strong>{h.value}</strong>
                  </div>
                ))}
              </div>
            </div>

            <div className="hero-viewport-col">
              <div className="viewport-frame">
                <div className="viewport-hud-top">
                  <span className="viewport-live-tag">
                    <span className="live-dot" />
                    REAL-TIME WEBGL STUDIO
                  </span>
                  <div className="viewport-hud-btns">
                    <button
                      type="button"
                      className={`hud-btn ${heroAutoSpin ? 'is-active' : ''}`}
                      onClick={() => setHeroAutoSpin((v) => !v)}
                    >
                      <RotateCw size={13} />
                      Auto-Orbit
                    </button>
                    <button
                      type="button"
                      className="hud-btn"
                      onClick={() => heroSceneRef.current?.resetCamera()}
                    >
                      <RotateCcw size={13} />
                      Reset
                    </button>
                  </div>
                </div>

                <Scene3DCanvas
                  ref={heroSceneRef}
                  modelKind={currentHero.modelKind}
                  finish={heroFinish}
                  autoSpin={heroAutoSpin}
                  exploded={heroExploded}
                  cameraDistance={5.2}
                  className="hero-3d-canvas"
                />

                <div className="viewport-hud-bottom">
                  <span>Drag 360° · Scroll to Zoom</span>
                  <span>
                    {currentHero.modelKind === 'cigarette'
                      ? 'Cork Filter · Laid Paper · Hinged Foil Pack'
                      : currentHero.modelKind === 'pod'
                      ? 'Detachable PCTG Pod · Gold Pogo Pins · Airflow Slider'
                      : 'Knurled AFC · Pyrex Mesh Tank · 510 Plate · OLED'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3-COLUMN CLONED REAL HARDWARE ANATOMY */}
        <section id="anatomy" className="anatomy-section">
          <div className="container">
            <div className="section-header-row">
              <div>
                <span className="section-eyebrow">CLONED REAL-WORLD HARDWARE</span>
                <h2 className="section-heading">Inspect Every Part Before You Buy</h2>
              </div>
              <p className="section-lead">
                True-proportion 3D clones of our flagship cigarette pack, anodized pod stick, and
                dual-cell sub-ohm kit. Open any model in Explode View to verify coils, pins, and seals.
              </p>
            </div>

            <div className="anatomy-grid">
              {anatomyShowcase.map(({ product, imgUrl }) => (
                <div key={product.id} className="anatomy-card">
                  <div className="anatomy-media">
                    <span className="anatomy-sku">{product.sku}</span>
                    {imgUrl && (
                      <img src={imgUrl} alt={product.name} className="anatomy-img" />
                    )}
                  </div>
                  <div className="anatomy-body">
                    <span className="brand-kicker">{product.brand}</span>
                    <h3>{product.name}</h3>
                    <ul className="anatomy-callouts">
                      {product.callouts.map((c) => (
                        <li key={c.part}>
                          <div className="callout-title-row">
                            <strong>{c.part}</strong>
                            <span>{c.spec}</span>
                          </div>
                          <p>{c.note}</p>
                        </li>
                      ))}
                    </ul>
                    <div className="anatomy-footer">
                      <button
                        type="button"
                        className="btn-dark-sm"
                        onClick={() =>
                          setModalTarget({
                            product,
                            finish: product.finishes[0],
                            exploded: true,
                          })
                        }
                      >
                        <Layers size={14} />
                        Launch 3D Explode View
                      </button>
                      <button
                        type="button"
                        className="btn-link-sm"
                        onClick={() => addToCart(product, product.finishes[0])}
                      >
                        Add ${product.price.toFixed(2)}
                        <ArrowUpRight size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FULL SMOKE SHOP RETAIL CATALOG */}
        <section id="catalog" className="catalog-section">
          <div className="container">
            <div className="catalog-top">
              <div>
                <span className="section-eyebrow">STOREFRONT INVENTORY</span>
                <h2 className="section-heading">Shop Cigarettes, Pods, Mods &amp; Liquids</h2>
              </div>
              <span className="catalog-count">
                Showing <strong>{filteredProducts.length}</strong> of {PRODUCTS.length} items
              </span>
            </div>

            <div className="filter-toolbar">
              <div className="category-tabs" role="tablist" aria-label="Product categories">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={activeCategory === cat.id}
                    className={`cat-tab-btn ${activeCategory === cat.id ? 'is-active' : ''}`}
                    onClick={() => setActiveCategory(cat.id)}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>

              <div className="secondary-filters">
                <div className="nic-pills">
                  <span className="filter-icon-label">
                    <SlidersHorizontal size={14} />
                    Strength:
                  </span>
                  {NICOTINE_FILTERS.map((nf) => (
                    <button
                      key={nf.id}
                      type="button"
                      className={`nic-pill ${activeNicotine === nf.id ? 'is-active' : ''}`}
                      onClick={() => setActiveNicotine(nf.id)}
                    >
                      {nf.label}
                    </button>
                  ))}
                </div>

                <select
                  className="sort-select"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  aria-label="Sort products"
                >
                  <option value="featured">Sort: Featured</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                </select>
              </div>
            </div>

            {filteredProducts.length === 0 ? (
              <div className="empty-catalog">
                <Box size={32} />
                <h3>No matching stock found</h3>
                <p>Clear your strength filter or search query to view all hardware and packs.</p>
                <button
                  type="button"
                  className="btn-dark-sm"
                  onClick={() => {
                    setActiveCategory('all');
                    setActiveNicotine('all');
                    setSearchQuery('');
                  }}
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="catalog-grid">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onInspect3D={(prod, finish) =>
                      setModalTarget({ product: prod, finish, exploded: false })
                    }
                    onAddToCart={addToCart}
                  />
                ))}
              </div>
            )}
          </div>
        </section>

        {/* PRACTICAL COIL, WATTAGE & NICOTINE PAIRING GUIDE */}
        <section id="pairing" className="pairing-section">
          <div className="container pairing-grid">
            <div className="pairing-left">
              <span className="section-eyebrow-dark">COUNTERTOP BUYER GUIDE</span>
              <h2>Match Your Draw, Resistance &amp; Nicotine Strength</h2>
              <p className="pairing-intro">
                Not sure whether you need a 0.8Ω nic-salt pod or a 0.15Ω sub-ohm tank? Select how
                you smoke or vape to see the exact hardware pairing.
              </p>

              <div className="guide-selector-list">
                {PAIRING_GUIDES.map((g) => (
                  <button
                    key={g.id}
                    type="button"
                    className={`guide-option-btn ${g.id === activeGuide.id ? 'is-active' : ''}`}
                    onClick={() => setActiveGuideId(g.id)}
                  >
                    <strong>{g.title}</strong>
                    <span>{g.subtitle}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="pairing-right">
              <div className="guide-result-card">
                <div className="guide-specs-strip">
                  <div>
                    <span>COIL / DRAW</span>
                    <strong>{activeGuide.recommendedResistance}</strong>
                  </div>
                  <div>
                    <span>POWER</span>
                    <strong>{activeGuide.recommendedWattage}</strong>
                  </div>
                  <div>
                    <span>NICOTINE</span>
                    <strong>{activeGuide.recommendedNicotine}</strong>
                  </div>
                </div>

                <p className="guide-rationale">{activeGuide.rationale}</p>

                <div className="guide-rec-list">
                  {guideProducts.map((prod) => (
                    <div key={prod.id} className="guide-rec-row">
                      <div>
                        <span className="guide-rec-brand">{prod.brand}</span>
                        <strong>{prod.name}</strong>
                        <span className="guide-rec-price">${prod.price.toFixed(2)}</span>
                      </div>
                      <div className="guide-rec-actions">
                        <button
                          type="button"
                          className="hud-btn"
                          onClick={() =>
                            setModalTarget({
                              product: prod,
                              finish: prod.finishes[0],
                              exploded: false,
                            })
                          }
                        >
                          3D View
                        </button>
                        <button
                          type="button"
                          className="btn-copper-sm"
                          onClick={() => addToCart(prod, prod.finishes[0])}
                        >
                          Add
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* AUTHENTIC STOREFRONT FOOTER + NICOTINE WARNING */}
      <footer className="store-footer">
        <div className="container">
          <div className="fda-warning-banner">
            <strong>WARNING:</strong> Products sold by ASH &amp; COIL contain nicotine. Nicotine is an
            addictive chemical. Must be 21+ with valid government-issued photo ID upon delivery or pickup.
          </div>

          <div className="footer-cols">
            <div className="footer-brand-col">
              <div className="brand-mark">
                <span className="brand-square">A&amp;C</span>
                <div className="brand-copy">
                  <strong>ASH &amp; COIL</strong>
                  <span>TOBACCO · PODS · VAPOR</span>
                </div>
              </div>
              <p>
                Authorized distributor of tobacco packs, refillable pod kits, sub-ohm regulated mods,
                and lab-tested e-liquids with interactive 3D pre-purchase inspection.
              </p>
            </div>

            <div className="footer-info-col">
              <h4>Shop Departments</h4>
              <a href="#catalog" onClick={() => setActiveCategory('cigarettes')}>
                Cigarettes &amp; Hard Packs
              </a>
              <a href="#catalog" onClick={() => setActiveCategory('pods')}>
                Refillable Pod Systems
              </a>
              <a href="#catalog" onClick={() => setActiveCategory('vapes')}>
                Sub-Ohm Box Mods
              </a>
              <a href="#catalog" onClick={() => setActiveCategory('disposables')}>
                Smart Disposables
              </a>
            </div>

            <div className="footer-info-col">
              <h4>Storefront &amp; Support</h4>
              <span className="footer-meta-line">
                <MapPin size={14} /> 418 Market St, Suite 102 · Open 9AM – 10PM
              </span>
              <span className="footer-meta-line">
                <Phone size={14} /> (555) 014-8820 · Trade &amp; Wholesale
              </span>
              <span className="footer-meta-line">
                <ShieldCheck size={14} /> Batch QR Authenticity Guaranteed
              </span>
            </div>
          </div>

          <div className="footer-bottom-bar">
            <span>© {new Date().getFullYear()} ASH &amp; COIL Smoke Shop. UI Showcase Preview.</span>
            <span>Interactive 3D Models rendered client-side via WebGL</span>
          </div>
        </div>
      </footer>

      {modalTarget && (
        <Product3DModal
          product={modalTarget.product}
          initialFinish={modalTarget.finish}
          initialExploded={modalTarget.exploded}
          onClose={() => setModalTarget(null)}
          onAddToCart={addToCart}
        />
      )}

      <CartDrawer
        open={cartOpen}
        items={cart}
        onClose={() => setCartOpen(false)}
        onUpdateQty={updateCartQty}
        onRemove={removeFromCart}
      />

      {toastMsg && (
        <div className="toast-pill" role="status">
          <Check size={15} />
          {toastMsg}
        </div>
      )}
    </div>
  );
}
