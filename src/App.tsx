import { useEffect, useState } from 'react';
import { AboutStats } from './components/AboutStats';
import { CartDrawer } from './components/CartDrawer';
import { ChefsSection } from './components/ChefsSection';
import { ComboBanner } from './components/ComboBanner';
import { CustomOrderModal } from './components/CustomOrderModal';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { MenuSection } from './components/MenuSection';
import { Navbar } from './components/Navbar';
import { ServicesBanner } from './components/ServicesBanner';
import { StoryVideoModal } from './components/StoryVideoModal';
import { TestimonialsSection } from './components/TestimonialsSection';
import { COMBO_ITEM, CakeCategory, CakeItem, CartItem } from './data/bakeryData';

const CART_STORAGE_KEY = 'cakezone_cart_v1';

export default function App() {
  const [activeCategory, setActiveCategory] = useState<CakeCategory>('birthday');
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as CartItem[]) : [];
    } catch {
      return [];
    }
  });
  const [cartOpen, setCartOpen] = useState(false);
  const [videoOpen, setVideoOpen] = useState(false);
  const [customOrderOpen, setCustomOrderOpen] = useState(false);
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  const totalItems = cart.reduce((sum, entry) => sum + entry.quantity, 0);

  const handleAddToCart = (item: CakeItem, openDrawer = false) => {
    setCart((prev) => {
      const existing = prev.find((entry) => entry.item.id === item.id);
      if (existing) {
        return prev.map((entry) =>
          entry.item.id === item.id ? { ...entry, quantity: entry.quantity + 1 } : entry
        );
      }
      return [...prev, { item, quantity: 1 }];
    });

    setRecentlyAddedId(item.id);
    window.setTimeout(() => {
      setRecentlyAddedId((curr) => (curr === item.id ? null : curr));
    }, 1200);

    if (openDrawer) {
      setCartOpen(true);
    }
  };

  const handleUpdateQty = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((entry) =>
          entry.item.id === id ? { ...entry, quantity: entry.quantity + delta } : entry
        )
        .filter((entry) => entry.quantity > 0)
    );
  };

  const handleRemoveItem = (id: string) => {
    setCart((prev) => prev.filter((entry) => entry.item.id !== id));
  };

  const handleClearCart = () => setCart([]);

  const scrollToMenu = (category?: CakeCategory) => {
    if (category) {
      setActiveCategory(category);
    }
    const el = document.getElementById('menu');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#2B2825]">
      <Navbar cartCount={totalItems} onOpenCart={() => setCartOpen(true)} />

      <main className="flex-1">
        <Hero
          onOpenVideo={() => setVideoOpen(true)}
          onExploreMenu={() => scrollToMenu()}
        />

        <AboutStats />

        <MenuSection
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          onAddToCart={(item) => handleAddToCart(item)}
          recentlyAddedId={recentlyAddedId}
        />

        <ServicesBanner
          onSelectCategory={(cat) => scrollToMenu(cat)}
          onOpenCustomOrder={() => setCustomOrderOpen(true)}
        />

        <ChefsSection />

        <ComboBanner
          onShopCombo={() => handleAddToCart(COMBO_ITEM, true)}
          onReadMore={() => scrollToMenu('custom')}
        />

        <TestimonialsSection />
      </main>

      <Footer />

      <CartDrawer
        open={cartOpen}
        items={cart}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      <StoryVideoModal open={videoOpen} onClose={() => setVideoOpen(false)} />

      <CustomOrderModal
        open={customOrderOpen}
        onClose={() => setCustomOrderOpen(false)}
      />
    </div>
  );
}
