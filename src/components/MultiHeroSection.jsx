import { useEffect, useState } from 'react';
import { ArrowDown, ArrowUpLeft, ArrowUpRight, Sparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { CATEGORIES, HERO_SLIDES } from '../data/categories';
import './MultiHeroSection.scss';

export default function MultiHeroSection({ onSelectCategory, onScrollToCatalog }) {
  const { t, localize, dir } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return undefined;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const slidesText = t('hero.slides');
  const activeSlide = HERO_SLIDES[activeIndex];
  const activeSlideText = Array.isArray(slidesText) ? slidesText[activeIndex] : {};
  const ActionArrow = dir === 'rtl' ? ArrowUpLeft : ArrowUpRight;

  return (
    <section
      className="vera-hero"
      data-slide={activeIndex}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="vera-hero__backdrop" aria-hidden="true">
        {HERO_SLIDES.map((slide, idx) => (
          <img
            key={slide.id}
            src={slide.image}
            alt=""
            className="vera-hero__bg-img"
            data-active={idx === activeIndex}
          />
        ))}
        <div className="vera-hero__scrim" />
      </div>

      <div className="vera-hero__content-grid">
        <div className="vera-hero__editorial">
          <div className="vera-hero__seasonal-pill">
            <Sparkles size={14} />
            <span>{t('hero.seasonalBadge')}</span>
          </div>

          <span className="vera-hero__slide-tag">{activeSlideText.badge}</span>

          <h1 className="vera-hero__headline">{activeSlideText.title}</h1>

          <p className="vera-hero__subtitle">{activeSlideText.subtitle}</p>

          <div className="vera-hero__cta-row">
            <button
              type="button"
              className="vera-hero__cta-primary"
              onClick={() => onSelectCategory(activeSlide.categoryId)}
            >
              <span>{activeSlideText.cta || t('hero.exploreCategory')}</span>
              <ActionArrow size={18} />
            </button>

            <button
              type="button"
              className="vera-hero__cta-secondary"
              onClick={onScrollToCatalog}
            >
              <span>{t('hero.exploreAll')}</span>
              <ArrowDown size={16} />
            </button>
          </div>
        </div>

        <div className="vera-hero__stage">
          <div className="vera-hero__feature-frame">
            {HERO_SLIDES.map((slide, idx) => {
              const cat = CATEGORIES.find((c) => c.id === slide.categoryId);
              return (
                <img
                  key={slide.id}
                  src={slide.image}
                  alt={cat ? localize(cat.title) : ''}
                  className="vera-hero__feature-img"
                  data-active={idx === activeIndex}
                />
              );
            })}
            <button
              type="button"
              className="vera-hero__stage-badge"
              onClick={() => onSelectCategory(activeSlide.categoryId)}
            >
              <span>0{activeIndex + 1} / 0{HERO_SLIDES.length}</span>
              <strong>{activeSlideText.badge}</strong>
            </button>
          </div>

          <div className="vera-hero__thumbs" role="tablist" aria-label={t('hero.slideLabel')}>
            {HERO_SLIDES.map((slide, idx) => {
              const cat = CATEGORIES.find((c) => c.id === slide.categoryId);
              const label = cat ? localize(cat.shortTitle) : '';
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeIndex}
                  className="vera-hero__thumb-card"
                  data-active={idx === activeIndex}
                  onClick={() => setActiveIndex(idx)}
                >
                  <img
                    src={slide.image}
                    alt={label}
                    className="vera-hero__thumb-img"
                  />
                  <span className="vera-hero__thumb-overlay">
                    <span className="vera-hero__thumb-num">0{idx + 1}</span>
                    <span className="vera-hero__thumb-name">{label}</span>
                  </span>
                  <span className="vera-hero__thumb-bar" aria-hidden="true" />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
