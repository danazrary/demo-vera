import { useMemo, useState } from 'react';
import { ArrowUpDown, Sparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { PRODUCTS } from '../data/products';
import ProductCard from './ProductCard';
import './MixedCatalog.scss';

export function sortProducts(list, sortKey) {
  const copy = [...list];
  switch (sortKey) {
    case 'oldest':
      return copy.sort((a, b) => a.createdAt - b.createdAt);
    case 'lowest':
      return copy.sort((a, b) => a.price - b.price);
    case 'highest':
      return copy.sort((a, b) => b.price - a.price);
    case 'newest':
    default:
      return copy.sort((a, b) => b.createdAt - a.createdAt);
  }
}

export default function MixedCatalog({ onInspectProduct }) {
  const { t } = useLanguage();
  const [filterKey, setFilterKey] = useState('all');
  const [sortKey, setSortKey] = useState('newest');

  const filterPills = [
    { id: 'all', label: t('catalog.filterAll') },
    { id: 'deals', label: t('catalog.filterDeals') },
    { id: 'perfumes', label: t('catalog.filterPerfumes') },
    { id: 'watches', label: t('catalog.filterWatches') },
    { id: 'bags', label: t('catalog.filterBags') },
    { id: 'accessories', label: t('catalog.filterAccessories') },
  ];

  const sortOptions = [
    { id: 'newest', label: t('catalog.sortNewest') },
    { id: 'oldest', label: t('catalog.sortOldest') },
    { id: 'lowest', label: t('catalog.sortLowest') },
    { id: 'highest', label: t('catalog.sortHighest') },
  ];

  const visibleProducts = useMemo(() => {
    const filtered = PRODUCTS.filter((product) => {
      if (filterKey === 'all') return true;
      if (filterKey === 'deals') return product.discountPercent > 0;
      return product.category === filterKey;
    });

    if (filterKey === 'all' && sortKey === 'newest') {
      return filtered;
    }
    return sortProducts(filtered, sortKey);
  }, [filterKey, sortKey]);

  return (
    <section
      id="mixed-catalog"
      className="vera-catalog"
      aria-labelledby="vera-catalog-heading"
    >
      <div className="vera-catalog__header">
        <div>
          <span className="vera-catalog__eyebrow">
            <Sparkles size={14} />
            <span>{t('catalog.eyebrow')}</span>
          </span>
          <h2 id="vera-catalog-heading" className="vera-catalog__title">
            {t('catalog.heading')}
          </h2>
          <p className="vera-catalog__subtitle">{t('catalog.subtitle')}</p>
        </div>

        <div className="vera-catalog__counter">
          <span>{t('catalog.showingCount')}</span>
          <strong>{visibleProducts.length}</strong>
          <span>{t('catalog.itemsLabel')}</span>
        </div>
      </div>

      <div className="vera-catalog__toolbar">
        <div className="vera-catalog__filter-pills" role="group" aria-label={t('catalog.eyebrow')}>
          {filterPills.map((pill) => (
            <button
              key={pill.id}
              type="button"
              aria-pressed={filterKey === pill.id}
              className="vera-catalog__pill"
              data-active={filterKey === pill.id}
              data-deal={pill.id === 'deals'}
              onClick={() => setFilterKey(pill.id)}
            >
              {pill.label}
            </button>
          ))}
        </div>

        <div className="vera-catalog__sort-wrap">
          <span className="vera-catalog__sort-label">
            <ArrowUpDown size={15} />
            <span>{t('catalog.sortLabel')}</span>
          </span>

          <div className="vera-catalog__sort-pills">
            {sortOptions.map((option) => (
              <button
                key={option.id}
                type="button"
                className="vera-catalog__sort-btn"
                data-active={sortKey === option.id}
                onClick={() => setSortKey(option.id)}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="vera-catalog__grid">
        {visibleProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onInspect={onInspectProduct}
          />
        ))}
      </div>
    </section>
  );
}
