import { ArrowDown, Sparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { CATEGORIES } from '../data/categories';
import { PRODUCTS } from '../data/products';
import { buildUnsplashUrl } from '../utils/imageUrl';
import './CategoryShowcase.scss';

export default function CategoryShowcase({ onSelectCategory, onScrollToCatalog }) {
  const { t, localize } = useLanguage();

  const getCategoryCount = (categoryId) => {
    if (categoryId === 'deals') {
      return PRODUCTS.filter((item) => item.discountPercent > 0).length;
    }
    return PRODUCTS.filter((item) => item.category === categoryId).length;
  };

  return (
    <section className="vera-showcase" aria-labelledby="vera-showcase-heading">
      <div className="vera-showcase__header">
        <span className="vera-showcase__eyebrow">
          <Sparkles size={14} />
          <span>{t('showcase.eyebrow')}</span>
        </span>
        <h2 id="vera-showcase-heading" className="vera-showcase__title">
          {t('showcase.heading')}
        </h2>
        <p className="vera-showcase__subtitle">{t('showcase.subtitle')}</p>
      </div>

      <div className="vera-showcase__grid">
        {CATEGORIES.map((category, index) => {
          const count = getCategoryCount(category.id);
          return (
            <button
              key={category.id}
              type="button"
              className="vera-showcase__card"
              data-category={category.id}
              data-featured={index < 2}
              onClick={() => onSelectCategory(category.id)}
            >
              <img
                src={category.cardImage}
                srcSet={`${buildUnsplashUrl(category.cardImage, 480, 75)} 480w, ${buildUnsplashUrl(category.cardImage, 750, 75)} 750w`}
                sizes="(max-width: 48rem) 50vw, 33vw"
                alt={localize(category.title)}
                className="vera-showcase__card-img"
                loading="lazy"
                decoding="async"
              />
              <div className="vera-showcase__card-scrim" aria-hidden="true" />
              <div className="vera-showcase__card-body">
                <div className="vera-showcase__card-top">
                  <span className="vera-showcase__count-pill">
                    {count} {t('showcase.itemsUnit')}
                  </span>
                  {category.id === 'deals' && (
                    <span className="vera-showcase__deal-pill">20% – 35%</span>
                  )}
                </div>

                <div className="vera-showcase__card-bottom">
                  <h3 className="vera-showcase__card-title">
                    {localize(category.title)}
                  </h3>
                  <p className="vera-showcase__card-tagline">
                    {localize(category.tagline)}
                  </p>
                  <span className="vera-showcase__card-cta">
                    {t('showcase.enterStore')}
                  </span>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      <div className="vera-showcase__cue-wrap">
        <button
          type="button"
          className="vera-showcase__scroll-cue"
          onClick={onScrollToCatalog}
        >
          <span>{t('showcase.scrollCue')}</span>
          <span className="vera-showcase__cue-icon" aria-hidden="true">
            <ArrowDown size={16} />
          </span>
        </button>
      </div>
    </section>
  );
}
