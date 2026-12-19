import { Suspense, lazy, useEffect, useState } from 'react';
import { LanguageProvider } from './context/LanguageContext';
import { CartProvider, useCart } from './context/CartContext';
import Navbar from './components/Navbar';
import MultiHeroSection from './components/MultiHeroSection';
import CategoryShowcase from './components/CategoryShowcase';
import MixedCatalog from './components/MixedCatalog';
import Footer from './components/Footer';
import './App.scss';

const CategoryStorefront = lazy(() => import('./components/CategoryStorefront'));
const ProductDetailModal = lazy(() => import('./components/ProductDetailModal'));
const CartDrawer = lazy(() => import('./components/CartDrawer'));
const OrdersModal = lazy(() => import('./components/OrdersModal'));

function StoreShell() {
  const [activeCategory, setActiveCategory] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const { isOpen: isCartOpen, isOrdersOpen } = useCart();
  const [hasOpenedCart, setHasOpenedCart] = useState(false);

  useEffect(() => {
    if (isCartOpen) {
      setHasOpenedCart(true);
    }
  }, [isCartOpen]);

  const handleSelectCategory = (categoryId) => {
    setActiveCategory(categoryId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleGoHome = () => {
    setActiveCategory(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleScrollToCatalog = () => {
    const el = document.getElementById('mixed-catalog');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="vera-app">
      <Navbar
        activeCategory={activeCategory}
        onSelectCategory={handleSelectCategory}
        onGoHome={handleGoHome}
      />

      <main className="vera-main">
        {activeCategory ? (
          <Suspense fallback={null}>
            <CategoryStorefront
              categoryId={activeCategory}
              onSelectCategory={handleSelectCategory}
              onGoHome={handleGoHome}
              onInspectProduct={setSelectedProduct}
            />
          </Suspense>
        ) : (
          <>
            <MultiHeroSection
              onSelectCategory={handleSelectCategory}
              onScrollToCatalog={handleScrollToCatalog}
            />
            <CategoryShowcase
              onSelectCategory={handleSelectCategory}
              onScrollToCatalog={handleScrollToCatalog}
            />
            <MixedCatalog onInspectProduct={setSelectedProduct} />
          </>
        )}
      </main>

      <Footer
        onSelectCategory={handleSelectCategory}
        onGoHome={handleGoHome}
      />

      <Suspense fallback={null}>
        {selectedProduct && (
          <ProductDetailModal
            product={selectedProduct}
            onClose={() => setSelectedProduct(null)}
          />
        )}
        {hasOpenedCart && <CartDrawer />}
        {isOrdersOpen && <OrdersModal />}
      </Suspense>
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <CartProvider>
        <StoreShell />
      </CartProvider>
    </LanguageProvider>
  );
}
