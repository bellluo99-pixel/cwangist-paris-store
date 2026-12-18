import React, { useEffect, useState } from 'react';
import { PRODUCTS, Product } from './data/products';
import { STORE_CONFIG } from './config/storeConfig';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { CollectionSection } from './components/CollectionSection';
import { ClayRitualSection } from './components/ClayRitualSection';
import { BathAtelierSection } from './components/BathAtelierSection';
import { PhilosophyAndReviews } from './components/PhilosophyAndReviews';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CartDrawer, CartItem } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { WholesaleModal } from './components/WholesaleModal';

const CART_STORAGE_KEY = 'cwangist_paris_cart_v1';

export const App: React.FC = () => {
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as CartItem[]) : [];
    } catch {
      return [];
    }
  });
  const [bagOpen, setBagOpen] = useState(false);
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [wholesaleOpen, setWholesaleOpen] = useState(false);
  const [promoCode, setPromoCode] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveProduct(null);
        setBagOpen(false);
        setCheckoutOpen(false);
        setWholesaleOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const addToBag = ({
    product,
    quantity = 1,
    isSubscription = false,
    selectedVariant,
  }: {
    product: Product;
    quantity?: number;
    isSubscription?: boolean;
    selectedVariant?: string;
  }) => {
    const unitPrice = isSubscription
      ? Number((product.price * (1 - STORE_CONFIG.subscribeDiscountRate)).toFixed(2))
      : product.price;
    const key = `${product.id}::${isSubscription ? 'sub' : 'once'}::${selectedVariant ?? 'default'}`;

    setCart((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [
        ...prev,
        {
          key,
          product,
          quantity,
          isSubscription,
          selectedVariant,
          unitPrice,
        },
      ];
    });
    setBagOpen(true);
  };

  const quickAdd = (product: Product) => {
    addToBag({
      product,
      quantity: 1,
      isSubscription: false,
      selectedVariant: product.selectableVariants?.[0],
    });
  };

  const updateQty = (key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeItem = (key: string) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  };

  const flagship = PRODUCTS[0];
  const bodyWashes = PRODUCTS.filter((p) => p.category === 'body');
  const trioSet = PRODUCTS.find((p) => p.id === 'bath-atelier-trio');
  const bagCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <>
      <Navbar
        bagCount={bagCount}
        onOpenBag={() => setBagOpen(true)}
        onOpenWholesale={() => setWholesaleOpen(true)}
      />

      <main>
        <Hero
          flagship={flagship}
          onQuickAdd={quickAdd}
          onInspectProduct={setActiveProduct}
        />

        <CollectionSection
          products={PRODUCTS}
          onInspectProduct={setActiveProduct}
          onQuickAdd={quickAdd}
        />

        <ClayRitualSection
          clayMask={flagship}
          onInspect={setActiveProduct}
          onAdd={quickAdd}
        />

        <BathAtelierSection
          bodyWashes={bodyWashes}
          trioSet={trioSet}
          onInspect={setActiveProduct}
          onAdd={quickAdd}
        />

        <PhilosophyAndReviews onOpenWholesale={() => setWholesaleOpen(true)} />
      </main>

      <ProductDetailModal
        product={activeProduct}
        onClose={() => setActiveProduct(null)}
        onAddToBag={addToBag}
      />

      <CartDrawer
        isOpen={bagOpen}
        items={cart}
        promoCode={promoCode}
        onApplyPromo={setPromoCode}
        onClose={() => setBagOpen(false)}
        onUpdateQty={updateQty}
        onRemove={removeItem}
        onQuickAddProduct={quickAdd}
        onCheckout={() => {
          setBagOpen(false);
          setCheckoutOpen(true);
        }}
      />

      <CheckoutModal
        isOpen={checkoutOpen}
        items={cart}
        promoCode={promoCode}
        onClose={() => setCheckoutOpen(false)}
        onOrderComplete={() => setCart([])}
      />

      <WholesaleModal
        isOpen={wholesaleOpen}
        onClose={() => setWholesaleOpen(false)}
      />
    </>
  );
};

export default App;
