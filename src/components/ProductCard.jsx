import { Eye, Plus } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useCart } from '../context/CartContext';
import { CATEGORIES } from '../data/categories';
import './ProductCard.scss';

export default function ProductCard({ product, onInspect }) {
  const { t, localize, formatPrice } = useLanguage();
  const { addToCart, openCart } = useCart();

  const categoryObj = CATEGORIES.find((c) => c.id === product.category);
  const categoryLabel = categoryObj ? localize(categoryObj.shortTitle) : product.category;

  const handleQuickAdd = (event) => {
    event.stopPropagation();
    addToCart(product, {
      color: product.colors[0],
      size: product.sizes[0],
      quantity: 1,
    });
    openCart();
  };

  return (
    <article
      className="vera-product-card"
      onClick={() => onInspect(product)}
    >
      <div className="vera-product-card__media" data-cutout={Boolean(product.isCutout)}>
        <img
          src={product.image}
          alt={localize(product.name)}
          className="vera-product-card__img"
          loading="lazy"
          decoding="async"
        />

        <div className="vera-product-card__badges">
          <span className="vera-product-card__cat-pill">{categoryLabel}</span>
          {product.discountPercent > 0 && (
            <span className="vera-product-card__deal-pill">
              -{product.discountPercent}% {t('catalog.saveBadge')}
            </span>
          )}
        </div>

        <div className="vera-product-card__hover-bar">
          <span className="vera-product-card__inspect-chip">
            <Eye size={14} />
            <span>{t('catalog.inspectBtn')}</span>
          </span>
        </div>
      </div>

      <div className="vera-product-card__body">
        <div className="vera-product-card__meta-row">
          <span className="vera-product-card__brand">{product.brand}</span>
          <div className="vera-product-card__swatches" aria-hidden="true">
            {product.colors.map((colorKey) => (
              <span
                key={colorKey}
                className="vera-product-card__swatch-dot"
                data-swatch={colorKey}
              />
            ))}
          </div>
        </div>

        <h3 className="vera-product-card__title">
          <button
            type="button"
            className="vera-product-card__title-btn"
            onClick={(e) => {
              e.stopPropagation();
              onInspect(product);
            }}
          >
            {localize(product.name)}
          </button>
        </h3>
        <p className="vera-product-card__subtitle">{localize(product.subtitle)}</p>

        <div className="vera-product-card__footer">
          <div className="vera-product-card__pricing">
            <span className="vera-product-card__price">{formatPrice(product.price)}</span>
            {product.originalPrice && (
              <span className="vera-product-card__old-price">
                {formatPrice(product.originalPrice)}
              </span>
            )}
          </div>

          <button
            type="button"
            className="vera-product-card__add-btn"
            onClick={handleQuickAdd}
            aria-label={t('catalog.quickAdd')}
          >
            <Plus size={16} />
            <span>{t('catalog.quickAdd')}</span>
          </button>
        </div>
      </div>
    </article>
  );
}
