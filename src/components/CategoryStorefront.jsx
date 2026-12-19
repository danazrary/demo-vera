import { useEffect, useMemo, useState } from 'react';
import { ArrowUpDown, Clock, RotateCcw, SlidersHorizontal, Sparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { CATEGORIES } from '../data/categories';
import { PRODUCTS } from '../data/products';
import ProductCard from './ProductCard';
import { sortProducts } from './MixedCatalog';
import { buildUnsplashUrl } from '../utils/imageUrl';
import './CategoryStorefront.scss';

const INITIAL_FILTERS = {
  genderType: 'all',
  brand: 'all',
  material: 'all',
  styleType: 'all',
  strap: 'all',
  audience: 'all',
  scentFamily: 'all',
  bottleSize: 'all',
  accessoryType: 'all',
  gender: 'all',
  discountTier: 'all',
};

function useWeekendCountdown() {
  const [remainingMs, setRemainingMs] = useState(() => {
    const target = new Date();
    target.setDate(target.getDate() + 2);
    target.setHours(23, 59, 59, 999);
    return target.getTime() - Date.now();
  });

  useEffect(() => {
    const timer = window.setInterval(() => {
      setRemainingMs((prev) => (prev > 1000 ? prev - 1000 : 172800000));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const totalSeconds = Math.max(0, Math.floor(remainingMs / 1000));
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  const pad = (n) => String(n).padStart(2, '0');
  return {
    days: pad(days),
    hours: pad(hours),
    minutes: pad(minutes),
    seconds: pad(seconds),
  };
}

export default function CategoryStorefront({
  categoryId,
  onSelectCategory,
  onGoHome,
  onInspectProduct,
}) {
  const { t, localize } = useLanguage();
  const [filters, setFilters] = useState(INITIAL_FILTERS);
  const [sortKey, setSortKey] = useState('newest');
  const countdown = useWeekendCountdown();

  useEffect(() => {
    setFilters(INITIAL_FILTERS);
    setSortKey('newest');
  }, [categoryId]);

  const category = useMemo(
    () => CATEGORIES.find((c) => c.id === categoryId) || CATEGORIES[0],
    [categoryId]
  );

  const filterGroups = useMemo(() => {
    switch (category.id) {
      case 'bags':
        return [
          {
            key: 'genderType',
            label: t('storefront.groups.genderType'),
            options: [
              { id: 'all', label: t('storefront.allOption') },
              { id: 'men', label: t('storefront.options.menBags') },
              { id: 'women', label: t('storefront.options.womenBags') },
              { id: 'travel', label: t('storefront.options.travelBags') },
            ],
          },
          {
            key: 'brand',
            label: t('storefront.groups.brand'),
            options: [
              { id: 'all', label: t('storefront.allOption') },
              { id: 'VERA Atelier', label: 'VERA Atelier' },
              { id: 'Milano', label: 'Milano' },
              { id: 'Paris Line', label: 'Paris Line' },
            ],
          },
          {
            key: 'material',
            label: t('storefront.groups.material'),
            options: [
              { id: 'all', label: t('storefront.allOption') },
              { id: 'genuine-leather', label: t('storefront.options.genuineLeather') },
              { id: 'suede', label: t('storefront.options.suede') },
            ],
          },
        ];
      case 'watches':
        return [
          {
            key: 'styleType',
            label: t('storefront.groups.styleType'),
            options: [
              { id: 'all', label: t('storefront.allOption') },
              { id: 'men', label: t('storefront.options.menWatches') },
              { id: 'women', label: t('storefront.options.womenWatches') },
              { id: 'classic', label: t('storefront.options.classic') },
              { id: 'chronograph', label: t('storefront.options.chronograph') },
            ],
          },
          {
            key: 'brand',
            label: t('storefront.groups.brand'),
            options: [
              { id: 'all', label: t('storefront.allOption') },
              { id: 'Orion Swiss', label: 'Orion Swiss' },
              { id: 'VERA Chrono', label: 'VERA Chrono' },
              { id: 'Aurelia', label: 'Aurelia' },
            ],
          },
          {
            key: 'strap',
            label: t('storefront.groups.strap'),
            options: [
              { id: 'all', label: t('storefront.allOption') },
              { id: 'steel', label: t('storefront.options.steel') },
              { id: 'leather', label: t('storefront.options.leather') },
            ],
          },
        ];
      case 'perfumes':
        return [
          {
            key: 'audience',
            label: t('storefront.groups.audience'),
            options: [
              { id: 'all', label: t('storefront.allOption') },
              { id: 'men', label: t('storefront.options.men') },
              { id: 'women', label: t('storefront.options.women') },
            ],
          },
          {
            key: 'scentFamily',
            label: t('storefront.groups.scentFamily'),
            options: [
              { id: 'all', label: t('storefront.allOption') },
              { id: 'oud-oriental', label: t('storefront.options.oudOriental') },
              { id: 'floral-french', label: t('storefront.options.floralFrench') },
              { id: 'fresh', label: t('storefront.options.fresh') },
            ],
          },
          {
            key: 'bottleSize',
            label: t('storefront.groups.bottleSize'),
            options: [
              { id: 'all', label: t('storefront.allOption') },
              { id: '50ml', label: '50ml' },
              { id: '100ml', label: '100ml' },
            ],
          },
        ];
      case 'accessories':
        return [
          {
            key: 'accessoryType',
            label: t('storefront.groups.accessoryType'),
            options: [
              { id: 'all', label: t('storefront.allOption') },
              { id: 'sunglasses', label: t('storefront.options.sunglasses') },
              { id: 'leather-belt', label: t('storefront.options.leatherBelt') },
              { id: 'wallet', label: t('storefront.options.wallet') },
              { id: 'bracelet', label: t('storefront.options.bracelet') },
            ],
          },
          {
            key: 'gender',
            label: t('storefront.groups.gender'),
            options: [
              { id: 'all', label: t('storefront.allOption') },
              { id: 'men', label: t('storefront.options.men') },
              { id: 'women', label: t('storefront.options.women') },
            ],
          },
        ];
      case 'deals':
      default:
        return [
          {
            key: 'discountTier',
            label: t('storefront.groups.discountTier'),
            options: [
              { id: 'all', label: t('storefront.allOption') },
              { id: 'tier20', label: t('storefront.options.tier20') },
              { id: 'tier30plus', label: t('storefront.options.tier30Plus') },
            ],
          },
        ];
    }
  }, [category.id, t]);

  const filteredProducts = useMemo(() => {
    const base = PRODUCTS.filter((item) =>
      category.id === 'deals' ? item.discountPercent > 0 : item.category === category.id
    );

    const matched = base.filter((item) => {
      if (category.id === 'bags') {
        if (filters.genderType !== 'all' && item.attributes.genderType !== filters.genderType) {
          return false;
        }
        if (filters.brand !== 'all' && item.brand !== filters.brand) return false;
        if (filters.material !== 'all' && item.attributes.material !== filters.material) {
          return false;
        }
      }

      if (category.id === 'watches') {
        if (
          filters.styleType !== 'all' &&
          !item.attributes.styleType?.includes(filters.styleType)
        ) {
          return false;
        }
        if (filters.brand !== 'all' && item.brand !== filters.brand) return false;
        if (filters.strap !== 'all' && item.attributes.strap !== filters.strap) return false;
      }

      if (category.id === 'perfumes') {
        if (filters.audience !== 'all' && item.attributes.audience !== filters.audience) {
          return false;
        }
        if (
          filters.scentFamily !== 'all' &&
          item.attributes.scentFamily !== filters.scentFamily
        ) {
          return false;
        }
        if (
          filters.bottleSize !== 'all' &&
          !item.attributes.bottleSizes?.includes(filters.bottleSize)
        ) {
          return false;
        }
      }

      if (category.id === 'accessories') {
        if (
          filters.accessoryType !== 'all' &&
          item.attributes.accessoryType !== filters.accessoryType
        ) {
          return false;
        }
        if (filters.gender !== 'all' && item.attributes.gender !== filters.gender) return false;
      }

      if (category.id === 'deals') {
        if (
          filters.discountTier === 'tier20' &&
          (item.discountPercent < 20 || item.discountPercent >= 30)
        ) {
          return false;
        }
        if (filters.discountTier === 'tier30plus' && item.discountPercent < 30) {
          return false;
        }
      }

      return true;
    });

    return sortProducts(matched, sortKey);
  }, [category.id, filters, sortKey]);

  const sortOptions = [
    { id: 'newest', label: t('catalog.sortNewest') },
    { id: 'oldest', label: t('catalog.sortOldest') },
    { id: 'lowest', label: t('catalog.sortLowest') },
    { id: 'highest', label: t('catalog.sortHighest') },
  ];

  const hasActiveSubfilter = Object.values(filters).some((value) => value !== 'all');

  const updateFilter = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <section className="vera-storefront" data-category={category.id}>
      <div className="vera-storefront__topbar">
        <button type="button" className="vera-storefront__back-btn" onClick={onGoHome}>
          {t('storefront.backHome')}
        </button>

        <div className="vera-storefront__switcher">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              className="vera-storefront__switch-pill"
              data-active={cat.id === category.id}
              onClick={() => onSelectCategory(cat.id)}
            >
              {localize(cat.shortTitle)}
            </button>
          ))}
        </div>
      </div>

      <div className="vera-storefront__split-hero">
        <div className="vera-storefront__hero-copy">
          <span className="vera-storefront__eyebrow">
            <Sparkles size={14} />
            <span>{localize(category.title)}</span>
          </span>

          <h1 className="vera-storefront__heading">
            {localize(category.editorialHeading)}
          </h1>

          <p className="vera-storefront__desc">
            {localize(category.editorialDescription)}
          </p>

          {category.id === 'deals' && (
            <div className="vera-storefront__countdown">
              <div className="vera-storefront__countdown-head">
                <Clock size={16} />
                <span>{t('storefront.countdownTitle')}</span>
              </div>
              <div className="vera-storefront__countdown-grid">
                <div className="vera-storefront__time-box">
                  <strong>{countdown.days}</strong>
                  <span>{t('storefront.days')}</span>
                </div>
                <div className="vera-storefront__time-box">
                  <strong>{countdown.hours}</strong>
                  <span>{t('storefront.hours')}</span>
                </div>
                <div className="vera-storefront__time-box">
                  <strong>{countdown.minutes}</strong>
                  <span>{t('storefront.minutes')}</span>
                </div>
                <div className="vera-storefront__time-box">
                  <strong>{countdown.seconds}</strong>
                  <span>{t('storefront.seconds')}</span>
                </div>
              </div>
            </div>
          )}

          <div className="vera-storefront__highlights">
            {category.highlights.map((spec, idx) => (
              <div key={idx} className="vera-storefront__highlight-card">
                <span className="vera-storefront__highlight-label">
                  {localize(spec.title)}
                </span>
                <strong className="vera-storefront__highlight-value">
                  {localize(spec.value)}
                </strong>
              </div>
            ))}
          </div>
        </div>

        <div className="vera-storefront__hero-visual">
          <img
            src={category.heroImage}
            srcSet={`${buildUnsplashUrl(category.heroImage, 750, 75)} 750w, ${buildUnsplashUrl(category.heroImage, 1200, 80)} 1200w`}
            sizes="(max-width: 64rem) 100vw, 50vw"
            alt={localize(category.title)}
            className="vera-storefront__hero-img"
            fetchPriority="high"
            decoding="async"
          />
          <div className="vera-storefront__hero-badge">
            <span>VERA</span>
            <strong>{localize(category.title)}</strong>
          </div>
        </div>
      </div>

      <div className="vera-storefront__controls">
        <div className="vera-storefront__filters-panel">
          <div className="vera-storefront__filters-head">
            <div className="vera-storefront__filters-title">
              <SlidersHorizontal size={16} />
              <span>{t('storefront.subfiltersTitle')}</span>
            </div>

            {hasActiveSubfilter && (
              <button
                type="button"
                className="vera-storefront__reset-btn"
                onClick={() => setFilters(INITIAL_FILTERS)}
              >
                <RotateCcw size={14} />
                <span>{t('catalog.resetFilters')}</span>
              </button>
            )}
          </div>

          <div className="vera-storefront__filter-groups">
            {filterGroups.map((group) => (
              <div key={group.key} className="vera-storefront__filter-group">
                <span className="vera-storefront__group-label">{group.label}</span>
                <div className="vera-storefront__group-pills">
                  {group.options.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      className="vera-storefront__filter-pill"
                      data-active={filters[group.key] === opt.id}
                      onClick={() => updateFilter(group.key, opt.id)}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="vera-storefront__sort-bar">
          <div className="vera-storefront__count">
            <span>{t('catalog.showingCount')}</span>
            <strong>{filteredProducts.length}</strong>
            <span>{t('catalog.itemsLabel')}</span>
          </div>

          <div className="vera-storefront__sort-controls">
            <span className="vera-storefront__sort-label">
              <ArrowUpDown size={15} />
              <span>{t('catalog.sortLabel')}</span>
            </span>

            <div className="vera-storefront__sort-pills">
              {sortOptions.map((option) => (
                <button
                  key={option.id}
                  type="button"
                  className="vera-storefront__sort-btn"
                  data-active={sortKey === option.id}
                  onClick={() => setSortKey(option.id)}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {filteredProducts.length > 0 ? (
        <div className="vera-storefront__grid">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onInspect={onInspectProduct}
            />
          ))}
        </div>
      ) : (
        <div className="vera-storefront__empty">
          <p>{t('catalog.noResults')}</p>
          <button
            type="button"
            className="vera-storefront__empty-btn"
            onClick={() => setFilters(INITIAL_FILTERS)}
          >
            <RotateCcw size={16} />
            <span>{t('catalog.resetFilters')}</span>
          </button>
        </div>
      )}
    </section>
  );
}
