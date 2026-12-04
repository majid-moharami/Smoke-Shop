import { useEffect, useRef, useState } from 'react';
import { Flame, Layers, RotateCcw, RotateCw, ShoppingBag, Wind, X } from 'lucide-react';
import { ColorFinish, Product } from '../types/shop';
import { Scene3DCanvas, Scene3DHandle } from './Scene3DCanvas';

interface Product3DModalProps {
  product: Product;
  initialFinish: ColorFinish;
  initialExploded?: boolean;
  onClose: () => void;
  onAddToCart: (product: Product, finish: ColorFinish) => void;
}

export function Product3DModal({
  product,
  initialFinish,
  initialExploded = false,
  onClose,
  onAddToCart,
}: Product3DModalProps) {
  const [finish, setFinish] = useState<ColorFinish>(initialFinish);
  const [autoSpin, setAutoSpin] = useState(true);
  const [exploded, setExploded] = useState(initialExploded);
  const sceneRef = useRef<Scene3DHandle | null>(null);

  useEffect(() => {
    setFinish(initialFinish);
  }, [initialFinish]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="inspector-modal" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="modal-close-btn"
          onClick={onClose}
          aria-label="Close 3D Inspector"
        >
          <X size={20} />
        </button>

        <div className="inspector-stage">
          <div className="inspector-hud-top">
            <span className="hud-badge">{product.sku} · REAL-SCALE 3D CLONE</span>
            <div className="hud-controls">
              <button
                type="button"
                className={`hud-btn ${exploded ? 'is-active' : ''}`}
                onClick={() => setExploded((v) => !v)}
              >
                <Layers size={14} />
                {exploded ? 'Assemble' : 'Explode Parts'}
              </button>
              <button
                type="button"
                className={`hud-btn ${autoSpin ? 'is-active' : ''}`}
                onClick={() => setAutoSpin((v) => !v)}
              >
                <RotateCw size={14} />
                Spin
              </button>
              <button
                type="button"
                className="hud-btn"
                onClick={() => sceneRef.current?.resetCamera()}
              >
                <RotateCcw size={14} />
                Reset
              </button>
            </div>
          </div>

          <Scene3DCanvas
            ref={sceneRef}
            modelKind={product.modelKind}
            finish={finish}
            autoSpin={autoSpin}
            exploded={exploded}
            cameraDistance={5.1}
            className="inspector-canvas"
          />

          <div className="inspector-hud-bottom">
            <span className="hud-hint">Drag to orbit 360° · Scroll to zoom</span>
            <button
              type="button"
              className="puff-trigger-btn"
              onClick={() => sceneRef.current?.pulseVapor()}
            >
              {product.modelKind === 'cigarette' ? <Flame size={15} /> : <Wind size={15} />}
              {product.modelKind === 'cigarette' ? 'Take a Drag' : 'Test Draw / Puff'}
            </button>
          </div>
        </div>

        <div className="inspector-sidebar">
          <span className="brand-kicker-light">{product.brand}</span>
          <h2 className="inspector-title">{product.name}</h2>
          <p className="inspector-desc">{product.description}</p>

          <div className="inspector-price-row">
            <span className="inspector-price">${product.price.toFixed(2)}</span>
            {product.compareAtPrice && (
              <span className="inspector-compare">${product.compareAtPrice.toFixed(2)}</span>
            )}
            <span className="stock-pill">In Stock · Ships Today</span>
          </div>

          <div className="inspector-section">
            <div className="section-label">
              Finish / Variant: <strong>{finish.name}</strong>
            </div>
            <div className="finish-pill-grid">
              {product.finishes.map((fin) => (
                <button
                  key={fin.id}
                  type="button"
                  className={`finish-pill ${fin.id === finish.id ? 'is-active' : ''}`}
                  onClick={() => setFinish(fin)}
                >
                  <span
                    className="finish-dot"
                    style={{
                      background: `linear-gradient(135deg, ${fin.primaryHex} 50%, ${fin.accentHex} 100%)`,
                    }}
                  />
                  {fin.name}
                </button>
              ))}
            </div>
          </div>

          <div className="inspector-section">
            <div className="section-label">3D Modelled Hardware Anatomy</div>
            <div className="callout-list">
              {product.callouts.map((c) => (
                <div key={c.part} className="callout-item">
                  <div className="callout-head">
                    <strong>{c.part}</strong>
                    <span>{c.spec}</span>
                  </div>
                  <p>{c.note}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="inspector-section">
            <div className="section-label">Specifications</div>
            <div className="spec-table">
              {product.specs.map((s) => (
                <div key={s.label} className="spec-row">
                  <span>{s.label}</span>
                  <strong>{s.value}</strong>
                </div>
              ))}
            </div>
          </div>

          <button
            type="button"
            className="btn-primary-full"
            onClick={() => {
              onAddToCart(product, finish);
              onClose();
            }}
          >
            <ShoppingBag size={17} />
            Add to Bag — ${product.price.toFixed(2)}
          </button>
        </div>
      </div>
    </div>
  );
}
