import { useEffect, useRef, useState } from 'react';
import { Check, Globe, Menu, Package, ShoppingBag, Sparkles, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useCart } from '../context/CartContext';
import { CATEGORIES } from '../data/categories';
import './Navbar.scss';

export default function Navbar({ activeCategory, onSelectCategory, onGoHome }) {
  const { lang, setLang, languages, t, localize } = useLanguage();
  const { itemCount, openCart, orders, openOrders } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const langMenuRef = useRef(null);

  useEffect(() => {
    if (!langOpen) return undefined;

    const handlePointerDown = (event) => {
      if (langMenuRef.current && !langMenuRef.current.contains(event.target)) {
        setLangOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setLangOpen(false);
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [langOpen]);

  const handleGoHome = () => {
    setMenuOpen(false);
    setLangOpen(false);
    onGoHome();
  };

  const handleSelectCat = (categoryId) => {
    setMenuOpen(false);
    setLangOpen(false);
    onSelectCategory(categoryId);
  };

  const handleSelectLang = (langId) => {
    setLang(langId);
    setLangOpen(false);
  };

  const handleOpenOrders = () => {
    setMenuOpen(false);
    setLangOpen(false);
    openOrders();
  };

  return (
    <header
      className="vera-navbar"
      data-storefront={Boolean(activeCategory)}
      data-menu-open={menuOpen}
    >
      <div className="vera-navbar__inner">
        <button
          type="button"
          className="vera-navbar__brand"
          onClick={handleGoHome}
          aria-label={t('brandName')}
        >
          <span className="vera-navbar__crest" aria-hidden="true">
            <Sparkles size={15} />
          </span>
          <span className="vera-navbar__brand-text">
            <span className="vera-navbar__logo">VERA</span>
            <span className="vera-navbar__sub">{t('brandName')}</span>
          </span>
        </button>

        <nav className="vera-navbar__nav" aria-label={t('footer.sectionsTitle')}>
          <button
            type="button"
            className="vera-navbar__nav-link"
            data-active={!activeCategory}
            onClick={handleGoHome}
          >
            {t('nav.home')}
          </button>
          {CATEGORIES.map((category) => (
            <button
              key={category.id}
              type="button"
              className="vera-navbar__nav-link"
              data-active={activeCategory === category.id}
              data-deal={category.id === 'deals'}
              onClick={() => handleSelectCat(category.id)}
            >
              {localize(category.shortTitle)}
            </button>
          ))}
        </nav>

        <div className="vera-navbar__actions">
          <div className="vera-navbar__lang-menu" ref={langMenuRef}>
            <button
              type="button"
              className="vera-navbar__lang-trigger"
              data-open={langOpen}
              aria-haspopup="menu"
              aria-expanded={langOpen}
              aria-label={t('nav.language')}
              onClick={() => setLangOpen((prev) => !prev)}
            >
              <Globe size={18} />
            </button>

            <div
              className="vera-navbar__lang-dropdown"
              role="menu"
              data-open={langOpen}
              aria-label={t('nav.language')}
            >
              {languages.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  role="menuitemradio"
                  aria-checked={lang === item.id}
                  className="vera-navbar__lang-option"
                  data-active={lang === item.id}
                  onClick={() => handleSelectLang(item.id)}
                >
                  <span>{item.label}</span>
                  {lang === item.id && <Check size={14} />}
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            className="vera-navbar__orders-btn"
            onClick={handleOpenOrders}
            data-has-orders={orders.length > 0}
            aria-label={t('nav.orders')}
          >
            <Package size={17} />
            <span className="vera-navbar__orders-label">{t('nav.orders')}</span>
            {orders.length > 0 && (
              <span className="vera-navbar__orders-count">{orders.length}</span>
            )}
          </button>

          <button
            type="button"
            className="vera-navbar__cart-btn"
            onClick={openCart}
            data-has-items={itemCount > 0}
            aria-label={t('nav.cart')}
          >
            <ShoppingBag size={17} />
            <span className="vera-navbar__cart-label">{t('nav.cart')}</span>
            <span className="vera-navbar__cart-count">{itemCount}</span>
          </button>

          <button
            type="button"
            className="vera-navbar__menu-toggle"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={t('footer.sectionsTitle')}
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      <div className="vera-navbar__mobile-drawer" data-open={menuOpen}>
        <nav className="vera-navbar__mobile-nav" aria-label={t('footer.sectionsTitle')}>
          <button
            type="button"
            className="vera-navbar__mobile-link"
            data-active={!activeCategory}
            onClick={handleGoHome}
          >
            {t('nav.home')}
          </button>
          {CATEGORIES.map((category) => (
            <button
              key={category.id}
              type="button"
              className="vera-navbar__mobile-link"
              data-active={activeCategory === category.id}
              data-deal={category.id === 'deals'}
              onClick={() => handleSelectCat(category.id)}
            >
              {localize(category.shortTitle)}
            </button>
          ))}
          <button
            type="button"
            className="vera-navbar__mobile-link"
            data-orders="true"
            onClick={handleOpenOrders}
          >
            {t('nav.orders')} {orders.length > 0 ? `(${orders.length})` : ''}
          </button>
        </nav>
      </div>
    </header>
  );
}
