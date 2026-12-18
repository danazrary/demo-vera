import { useState } from 'react';
import { LanguageProvider } from './context/LanguageContext';
import { CartProvider } from './context/CartContext';
import Navbar from './components/Navbar';
import MultiHeroSection from './components/MultiHeroSection';
import CategoryShowcase from './components/CategoryShowcase';
import MixedCatalog from './components/MixedCatalog';
import CategoryStorefront from './components/CategoryStorefront';
import ProductDetailModal from './components/ProductDetailModal';
import CartDrawer from './components/CartDrawer';
import OrdersModal from './components/OrdersModal';
import Footer from './components/Footer';
import './App.scss';

function StoreShell() {
  const [activeCategory, setActiveCategory] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);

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
          <CategoryStorefront
            categoryId={activeCategory}
            onSelectCategory={handleSelectCategory}
            onGoHome={handleGoHome}
            onInspectProduct={setSelectedProduct}
          />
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

      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />

      <CartDrawer />
      <OrdersModal />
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
