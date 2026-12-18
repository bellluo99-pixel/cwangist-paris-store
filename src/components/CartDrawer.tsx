import React, { useState } from 'react';
import { ArrowRight, Plus, Trash2, X } from 'lucide-react';
import { Product, PRODUCTS } from '../data/products';
import { STORE_CONFIG } from '../config/storeConfig';
import { isStudioImage } from '../utils/imageHelpers';

export interface CartItem {
  key: string;
  product: Product;
  quantity: number;
  isSubscription: boolean;
  selectedVariant?: string;
  unitPrice: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  promoCode: string;
  onApplyPromo: (code: string) => void;
  onClose: () => void;
  onUpdateQty: (key: string, delta: number) => void;
  onRemove: (key: string) => void;
  onQuickAddProduct: (product: Product) => void;
  onCheckout: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  items,
  promoCode,
  onApplyPromo,
  onClose,
  onUpdateQty,
  onRemove,
  onQuickAddProduct,
  onCheckout,
}) => {
  const [promoInput, setPromoInput] = useState(promoCode);
  const [promoMessage, setPromoMessage] = useState('');

  if (!isOpen) return null;

  const subtotal = Math.round(
    items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0) * 100
  ) / 100;
  const promoActive = promoCode.toUpperCase() === 'PARIS10';
  const discount = promoActive ? Math.round(subtotal * 0.1 * 100) / 100 : 0;
  const discountedSubtotal = Math.max(0, Math.round((subtotal - discount) * 100) / 100);
  const remainingForFreeShipping = Math.max(
    0,
    STORE_CONFIG.freeShippingThreshold - discountedSubtotal
  );
  const progressPct = Math.min(
    100,
    (discountedSubtotal / STORE_CONFIG.freeShippingThreshold) * 100
  );

  const inCartIds = new Set(items.map((i) => i.product.id));
  const upsellProduct =
    !inCartIds.has('rose-body-wash')
      ? PRODUCTS.find((p) => p.id === 'rose-body-wash')
      : !inCartIds.has('clay-mask')
        ? PRODUCTS.find((p) => p.id === 'clay-mask')
        : PRODUCTS.find((p) => p.id === 'terre-body-wash' && !inCartIds.has(p.id));

  const handlePromoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = promoInput.trim().toUpperCase();
    if (cleaned === 'PARIS10') {
      onApplyPromo('PARIS10');
      setPromoMessage('Code PARIS10 applied (10% off).');
    } else if (cleaned === '') {
      onApplyPromo('');
      setPromoMessage('');
    } else {
      setPromoMessage('Try welcome code PARIS10 for 10% off your first ritual.');
    }
  };

  return (
    <div
      className="backdrop backdrop--drawer"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <aside className="drawer">
        <div className="drawer__header">
          <div>
            <h2 className="serif-display" style={{ fontSize: '1.6rem' }}>
              Your Bag
            </h2>
            <span style={{ fontSize: '0.72rem', color: 'var(--ink-muted)' }}>
              {items.reduce((acc, i) => acc + i.quantity, 0)} item(s) · Ships from NY
            </span>
          </div>
          <button type="button" onClick={onClose} aria-label="Close bag" style={{ padding: '0.4rem' }}>
            <X size={20} strokeWidth={1.5} />
          </button>
        </div>

        <div className="drawer__shipping-bar">
          {remainingForFreeShipping > 0 ? (
            <span>
              Add <strong>${remainingForFreeShipping.toFixed(2)}</strong> more to unlock{' '}
              <strong>Complimentary US Shipping</strong>.
            </span>
          ) : (
            <span style={{ color: 'var(--accent-clay)', fontWeight: 500 }}>
              You&apos;ve unlocked Complimentary US Standard Shipping.
            </span>
          )}
          <div className="progress-track">
            <div className="progress-fill" style={{ width: `${progressPct}%` }} />
          </div>
        </div>

        <div className="drawer__body">
          {items.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '3.5rem 1rem' }}>
              <p className="serif-display" style={{ fontSize: '1.6rem', marginBottom: '0.6rem' }}>
                Your ritual bag is empty.
              </p>
              <p style={{ fontSize: '0.86rem', color: 'var(--ink-muted)', marginBottom: '1.5rem' }}>
                Begin with our cooling Triple-Action Clay Mask or pair it with a 400ml Amino Acid Body Wash.
              </p>
              <button type="button" className="btn btn--primary" onClick={onClose}>
                Explore Collection
              </button>
            </div>
          ) : (
            <>
              {items.map((item) => {
                const img = item.product.images[0];
                const studio = isStudioImage(img);
                return (
                  <div key={item.key} className="cart-item">
                    <div className="cart-item__thumb">
                      <img
                        src={img}
                        alt={item.product.name}
                        style={{
                          width: '100%',
                          height: '100%',
                          objectFit: studio ? 'contain' : 'cover',
                          padding: studio ? '0.35rem' : 0,
                          mixBlendMode: studio ? 'multiply' : 'normal',
                        }}
                      />
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                      <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.5rem' }}>
                          <strong style={{ fontFamily: 'var(--font-serif)', fontSize: '1.15rem', fontWeight: 500 }}>
                            {item.product.name}
                          </strong>
                          <button
                            type="button"
                            onClick={() => onRemove(item.key)}
                            aria-label={`Remove ${item.product.name}`}
                            style={{ color: 'var(--ink-muted)' }}
                          >
                            <Trash2 size={14} strokeWidth={1.5} />
                          </button>
                        </div>
                        <div style={{ fontSize: '0.73rem', color: 'var(--ink-muted)' }}>
                          {item.product.size}
                          {item.selectedVariant ? ` · ${item.selectedVariant}` : ''}
                        </div>
                        {item.isSubscription && (
                          <div
                            style={{
                              display: 'inline-block',
                              marginTop: '0.3rem',
                              fontSize: '0.64rem',
                              letterSpacing: '0.12em',
                              textTransform: 'uppercase',
                              color: 'var(--accent-clay)',
                              backgroundColor: 'var(--accent-clay-soft)',
                              padding: '0.15rem 0.45rem',
                            }}
                          >
                            Subscribe &amp; Save 15% · Every 60 Days
                          </div>
                        )}
                      </div>

                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          marginTop: '0.75rem',
                        }}
                      >
                        <div className="qty-control">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.key, -1)}
                            aria-label="Decrease quantity"
                          >
                            −
                          </button>
                          <span>{item.quantity}</span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.key, 1)}
                            aria-label="Increase quantity"
                          >
                            +
                          </button>
                        </div>
                        <span style={{ fontFamily: 'var(--font-serif)', fontSize: '1.15rem' }}>
                          ${(item.unitPrice * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}

              {upsellProduct && (
                <div
                  style={{
                    marginTop: '1.25rem',
                    padding: '1rem',
                    backgroundColor: 'var(--bg-canvas)',
                    border: '1px solid var(--line-hairline)',
                  }}
                >
                  <div className="eyebrow" style={{ marginBottom: '0.65rem' }}>
                    Complete Your Ritual
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <img
                        src={upsellProduct.images[0]}
                        alt={upsellProduct.name}
                        style={{
                          width: '50px',
                          height: '58px',
                          objectFit: isStudioImage(upsellProduct.images[0]) ? 'contain' : 'cover',
                          backgroundColor: 'var(--bg-plinth)',
                        }}
                      />
                      <div>
                        <div style={{ fontFamily: 'var(--font-serif)', fontSize: '1.05rem' }}>
                          {upsellProduct.name}
                        </div>
                        <div style={{ fontSize: '0.74rem', color: 'var(--ink-muted)' }}>
                          ${upsellProduct.price} · {upsellProduct.size}
                        </div>
                      </div>
                    </div>
                    <button
                      type="button"
                      className="btn btn--outline btn--sm"
                      onClick={() => onQuickAddProduct(upsellProduct)}
                    >
                      <Plus size={12} /> Add
                    </button>
                  </div>
                </div>
              )}
            </>
          )}
        </div>

        {items.length > 0 && (
          <div className="drawer__footer">
            <form onSubmit={handlePromoSubmit} style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.65rem' }}>
              <input
                type="text"
                value={promoInput}
                onChange={(e) => setPromoInput(e.target.value)}
                placeholder="Promo code (try PARIS10)"
                className="input-field"
                style={{ padding: '0.65rem 0.85rem', fontSize: '0.78rem' }}
              />
              <button type="submit" className="btn btn--outline btn--sm">
                Apply
              </button>
            </form>
            {promoMessage && (
              <div style={{ fontSize: '0.73rem', color: 'var(--accent-clay)', marginBottom: '0.85rem' }}>
                {promoMessage}
              </div>
            )}

            <div style={{ display: 'grid', gap: '0.35rem', fontSize: '0.84rem', marginBottom: '1rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--ink-secondary)' }}>
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              {promoActive && (
                <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--accent-clay)' }}>
                  <span>Welcome Privilege (PARIS10)</span>
                  <span>−${discount.toFixed(2)}</span>
                </div>
              )}
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--ink-secondary)' }}>
                <span>US Standard Shipping</span>
                <span>
                  {remainingForFreeShipping === 0
                    ? 'Complimentary'
                    : `$${STORE_CONFIG.standardShippingRate.toFixed(2)}`}
                </span>
              </div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  paddingTop: '0.65rem',
                  marginTop: '0.35rem',
                  borderTop: '1px solid var(--line-hairline)',
                  fontFamily: 'var(--font-serif)',
                  fontSize: '1.35rem',
                }}
              >
                <span>Estimated Total</span>
                <span>
                  $
                  {(
                    discountedSubtotal +
                    (remainingForFreeShipping === 0 ? 0 : STORE_CONFIG.standardShippingRate)
                  ).toFixed(2)}{' '}
                  USD
                </span>
              </div>
            </div>

            <button
              type="button"
              className="btn btn--primary btn--full"
              onClick={onCheckout}
            >
              <span>Proceed to Checkout</span>
              <ArrowRight size={14} strokeWidth={1.5} />
            </button>
          </div>
        )}
      </aside>
    </div>
  );
};
