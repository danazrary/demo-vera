import { useEffect, useRef, useState } from 'react';
import {
  Check,
  Minus,
  Plus,
  Rotate3d,
  RotateCcw,
  ShoppingBag,
  Sparkles,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useCart } from '../context/CartContext';
import { CATEGORIES } from '../data/categories';
import './ProductDetailModal.scss';

const ZOOM_STEPS = [1, 1.75, 2.5];

export default function ProductDetailModal({ product, onClose }) {
  const { t, localize, formatPrice } = useLanguage();
  const { addToCart, openCart } = useCart();

  const [selectedColor, setSelectedColor] = useState('obsidian');
  const [selectedSize, setSelectedSize] = useState('M');
  const [quantity, setQuantity] = useState(1);
  const [zoomLevel, setZoomLevel] = useState(1);
  const stageRef = useRef(null);

  const applyStageVars = ({ tiltX = 0, tiltY = 0, zoom = 1, panX = 0, panY = 0 }) => {
    const el = stageRef.current;
    if (!el) return;
    el.style.setProperty('--tilt-x', `${tiltX}deg`);
    el.style.setProperty('--tilt-y', `${tiltY}deg`);
    el.style.setProperty('--zoom-scale', String(zoom));
    el.style.setProperty('--pan-x', `${panX}%`);
    el.style.setProperty('--pan-y', `${panY}%`);
  };

  useEffect(() => {
    if (!product) {
      delete document.body.dataset.modalOpen;
      return undefined;
    }

    setSelectedColor(product.colors[0] || 'obsidian');
    setSelectedSize(product.sizes[0] || 'M');
    setQuantity(1);
    setZoomLevel(1);
    applyStageVars({ tiltX: 0, tiltY: 0, zoom: 1, panX: 0, panY: 0 });
    document.body.dataset.modalOpen = 'true';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      delete document.body.dataset.modalOpen;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [product, onClose]);

  useEffect(() => {
    applyStageVars({
      tiltX: 0,
      tiltY: 0,
      zoom: zoomLevel,
      panX: 0,
      panY: 0,
    });
  }, [zoomLevel]);

  if (!product) return null;

  const categoryObj = CATEGORIES.find((c) => c.id === product.category);
  const categoryLabel = categoryObj ? localize(categoryObj.title) : product.category;
  const isZoomed = zoomLevel > 1;

  const handlePointerMove = (event) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const relX = (event.clientX - rect.left) / rect.width - 0.5;
    const relY = (event.clientY - rect.top) / rect.height - 0.5;

    if (isZoomed) {
      const panX = Math.max(-28, Math.min(28, -relX * 56)).toFixed(2);
      const panY = Math.max(-28, Math.min(28, -relY * 56)).toFixed(2);
      el.style.setProperty('--tilt-x', '0deg');
      el.style.setProperty('--tilt-y', '0deg');
      el.style.setProperty('--pan-x', `${panX}%`);
      el.style.setProperty('--pan-y', `${panY}%`);
      return;
    }

    const tiltY = (relX * 20).toFixed(2);
    const tiltX = (-relY * 20).toFixed(2);
    el.style.setProperty('--tilt-x', `${tiltX}deg`);
    el.style.setProperty('--tilt-y', `${tiltY}deg`);
  };

  const handlePointerLeave = () => {
    applyStageVars({
      tiltX: 0,
      tiltY: 0,
      zoom: zoomLevel,
      panX: 0,
      panY: 0,
    });
  };

  const handleZoomIn = (event) => {
    event.stopPropagation();
    setZoomLevel((current) => {
      const next = ZOOM_STEPS.find((step) => step > current);
      return next ?? ZOOM_STEPS[ZOOM_STEPS.length - 1];
    });
  };

  const handleZoomOut = (event) => {
    event.stopPropagation();
    setZoomLevel((current) => {
      const lower = [...ZOOM_STEPS].reverse().find((step) => step < current);
      return lower ?? 1;
    });
  };

  const handleZoomReset = (event) => {
    event.stopPropagation();
    setZoomLevel(1);
  };

  const handleToggleImageZoom = () => {
    setZoomLevel((current) => (current > 1 ? 1 : 2));
  };

  const handleAddToCart = () => {
    addToCart(product, {
      color: selectedColor,
      size: selectedSize,
      quantity,
    });
    onClose();
    openCart();
  };

  return (
    <div
      className="vera-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="vera-modal-title"
      onClick={onClose}
    >
      <div
        className="vera-modal"
        data-swatch={selectedColor}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="vera-modal__topbar">
          <span className="vera-modal__topbar-brand">
            {product.brand} • {categoryLabel}
          </span>
          <button
            type="button"
            className="vera-modal__close"
            onClick={onClose}
            aria-label={t('modal.close')}
          >
            <X size={19} />
          </button>
        </div>

        <div className="vera-modal__scroll-body">
          <div
            ref={stageRef}
            className="vera-modal__studio-stage"
            data-swatch={selectedColor}
            data-cutout={Boolean(product.isCutout)}
            data-zoomed={isZoomed}
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
          >
            <div className="vera-modal__studio-badges">
              <span className="vera-modal__studio-pill">
                <Sparkles size={14} />
                <span>{t('modal.studioBadge')}</span>
              </span>

              {product.discountPercent > 0 && (
                <span className="vera-modal__deal-badge">
                  -{product.discountPercent}% {t('catalog.saveBadge')}
                </span>
              )}
            </div>

            <div className="vera-modal__spotlight" aria-hidden="true" />

            <button
              type="button"
              className="vera-modal__float-rig"
              onClick={handleToggleImageZoom}
              aria-label={isZoomed ? t('modal.zoomOut') : t('modal.zoomIn')}
            >
              <img
                src={product.image}
                alt={localize(product.name)}
                className="vera-modal__cutout-img"
                decoding="async"
              />
            </button>

            <div className="vera-modal__pedestal-shadow" aria-hidden="true" />

            <div className="vera-modal__stage-footer">
              <div className="vera-modal__drag-hint">
                <Rotate3d size={15} />
                <span>{isZoomed ? t('modal.zoomHint') : t('modal.dragHint')}</span>
              </div>

              <div
                className="vera-modal__zoom-controls"
                role="group"
                aria-label={t('modal.zoomIn')}
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  type="button"
                  className="vera-modal__zoom-btn"
                  onClick={handleZoomOut}
                  disabled={zoomLevel <= 1}
                  aria-label={t('modal.zoomOut')}
                >
                  <ZoomOut size={15} />
                </button>

                <span className="vera-modal__zoom-readout">{zoomLevel}×</span>

                <button
                  type="button"
                  className="vera-modal__zoom-btn"
                  onClick={handleZoomIn}
                  disabled={zoomLevel >= ZOOM_STEPS[ZOOM_STEPS.length - 1]}
                  aria-label={t('modal.zoomIn')}
                >
                  <ZoomIn size={15} />
                </button>

                {isZoomed && (
                  <button
                    type="button"
                    className="vera-modal__zoom-btn"
                    onClick={handleZoomReset}
                    aria-label={t('modal.zoomReset')}
                  >
                    <RotateCcw size={14} />
                  </button>
                )}
              </div>
            </div>
          </div>

          <div className="vera-modal__details">
            <div className="vera-modal__header">
              <div className="vera-modal__kicker">
                <span>{product.brand}</span>
                <span>•</span>
                <span>{categoryLabel}</span>
              </div>

              <h2 id="vera-modal-title" className="vera-modal__title">
                {localize(product.name)}
              </h2>

              <p className="vera-modal__subtitle">{localize(product.subtitle)}</p>

              <div className="vera-modal__price-row">
                <strong className="vera-modal__price">
                  {formatPrice(product.price)}
                </strong>
                {product.originalPrice && (
                  <span className="vera-modal__old-price">
                    {formatPrice(product.originalPrice)}
                  </span>
                )}
              </div>
            </div>

            <p className="vera-modal__description">{localize(product.description)}</p>

            <div className="vera-modal__option-block">
              <div className="vera-modal__option-head">
                <span className="vera-modal__option-label">{t('modal.colorLabel')}</span>
                <strong className="vera-modal__option-current">
                  {t(`colors.${selectedColor}`)}
                </strong>
              </div>

              <div className="vera-modal__swatch-row">
                {product.colors.map((colorKey) => (
                  <button
                    key={colorKey}
                    type="button"
                    className="vera-modal__swatch-btn"
                    data-swatch={colorKey}
                    data-active={selectedColor === colorKey}
                    aria-label={t(`colors.${colorKey}`)}
                    onClick={() => setSelectedColor(colorKey)}
                  >
                    {selectedColor === colorKey && <Check size={14} />}
                  </button>
                ))}
              </div>
            </div>

            <div className="vera-modal__option-block">
              <div className="vera-modal__option-head">
                <span className="vera-modal__option-label">{t('modal.sizeLabel')}</span>
                <strong className="vera-modal__option-current">{selectedSize}</strong>
              </div>

              <div className="vera-modal__size-row">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    className="vera-modal__size-btn"
                    data-active={selectedSize === size}
                    onClick={() => setSelectedSize(size)}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <div className="vera-modal__specs">
              <h3 className="vera-modal__specs-title">{t('modal.specsTitle')}</h3>
              <div className="vera-modal__specs-grid">
                <div className="vera-modal__spec-item">
                  <span>{t('modal.specMaterial')}</span>
                  <strong>{localize(product.specs.material)}</strong>
                </div>
                <div className="vera-modal__spec-item">
                  <span>{t('modal.specOrigin')}</span>
                  <strong>{localize(product.specs.origin)}</strong>
                </div>
                <div className="vera-modal__spec-item">
                  <span>{t('modal.specWarranty')}</span>
                  <strong>{localize(product.specs.warranty)}</strong>
                </div>
                <div className="vera-modal__spec-item">
                  <span>{t('modal.specDelivery')}</span>
                  <strong>{localize(product.specs.delivery)}</strong>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="vera-modal__action-bar">
          <div
            className="vera-modal__stepper"
            role="group"
            aria-label={t('modal.quantityLabel')}
          >
            <button
              type="button"
              className="vera-modal__step-btn"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              aria-label="Decrease quantity"
            >
              <Minus size={16} />
            </button>
            <span className="vera-modal__step-val">{quantity}</span>
            <button
              type="button"
              className="vera-modal__step-btn"
              onClick={() => setQuantity((q) => q + 1)}
              aria-label="Increase quantity"
            >
              <Plus size={16} />
            </button>
          </div>

          <button
            type="button"
            className="vera-modal__add-cta"
            onClick={handleAddToCart}
          >
            <ShoppingBag size={18} />
            <span>{t('modal.addToCart')}</span>
            <span className="vera-modal__cta-total">
              • {formatPrice(product.price * quantity)}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
