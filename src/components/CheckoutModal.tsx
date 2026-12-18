import React, { useState } from 'react';
import { CheckCircle2, Lock, X } from 'lucide-react';
import { CartItem } from './CartDrawer';
import { STORE_CONFIG } from '../config/storeConfig';

interface CheckoutModalProps {
  isOpen: boolean;
  items: CartItem[];
  promoCode: string;
  onClose: () => void;
  onOrderComplete: () => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  items,
  promoCode,
  onClose,
  onOrderComplete,
}) => {
  const [submittedOrderId, setSubmittedOrderId] = useState<string | null>(null);
  const [form, setForm] = useState({
    email: '',
    fullName: '',
    address: '',
    city: '',
    state: 'NY',
    postal: '',
    country: 'United States',
  });

  if (!isOpen) return null;

  const subtotal = Math.round(
    items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0) * 100
  ) / 100;
  const discount =
    promoCode.toUpperCase() === 'PARIS10' ? Math.round(subtotal * 0.1 * 100) / 100 : 0;
  const afterDiscount = Math.max(0, Math.round((subtotal - discount) * 100) / 100);
  const shipping =
    afterDiscount >= STORE_CONFIG.freeShippingThreshold ? 0 : STORE_CONFIG.standardShippingRate;
  const total = Math.round((afterDiscount + shipping) * 100) / 100;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (STORE_CONFIG.checkout.mode === 'stripe' && STORE_CONFIG.checkout.stripePaymentLinkFallback) {
      window.location.href = STORE_CONFIG.checkout.stripePaymentLinkFallback;
      return;
    }
    const orderNum = `CWG-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedOrderId(orderNum);
    onOrderComplete();
  };

  return (
    <div
      className="backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Checkout"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          setSubmittedOrderId(null);
          onClose();
        }
      }}
    >
      <div className="modal modal--narrow">
        <button
          type="button"
          className="modal__close"
          onClick={() => {
            setSubmittedOrderId(null);
            onClose();
          }}
          aria-label="Close checkout"
        >
          <X size={18} strokeWidth={1.5} />
        </button>

        {submittedOrderId ? (
          <div style={{ textAlign: 'center', padding: '1.5rem 0.5rem' }}>
            <CheckCircle2
              size={38}
              strokeWidth={1.3}
              style={{ color: 'var(--accent-clay)', margin: '0 auto 1rem' }}
            />
            <span className="eyebrow">Order Confirmed · {submittedOrderId}</span>
            <h2 className="serif-display" style={{ fontSize: '2.2rem', margin: '0.65rem 0' }}>
              Merci, {form.fullName || 'Guest'}.
            </h2>
            <p style={{ fontSize: '0.9rem', color: 'var(--ink-secondary)', marginBottom: '1.5rem' }}>
              Your CWANGIST PARIS ritual order has been recorded in preview mode. Connect your
              live Stripe Payment Link or Shopify Checkout domain in{' '}
              <code>src/config/storeConfig.ts</code> to accept live US &amp; Canada cards, Apple Pay,
              and Shop Pay.
            </p>
            <button
              type="button"
              className="btn btn--primary"
              onClick={() => {
                setSubmittedOrderId(null);
                onClose();
              }}
            >
              Return to Storefront
            </button>
          </div>
        ) : (
          <>
            <span className="eyebrow">
              <Lock size={11} strokeWidth={1.6} /> Secure North America Checkout
            </span>
            <h2 className="serif-display" style={{ fontSize: '2.1rem', margin: '0.45rem 0 1.25rem' }}>
              Shipping &amp; Summary
            </h2>

            <div
              style={{
                padding: '1rem',
                backgroundColor: 'var(--bg-canvas)',
                border: '1px solid var(--line-hairline)',
                marginBottom: '1.35rem',
                fontSize: '0.82rem',
              }}
            >
              {items.map((item) => (
                <div
                  key={item.key}
                  style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.35rem' }}
                >
                  <span>
                    {item.product.name} × {item.quantity}
                    {item.selectedVariant ? ` (${item.selectedVariant})` : ''}
                  </span>
                  <span>${(item.unitPrice * item.quantity).toFixed(2)}</span>
                </div>
              ))}
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  paddingTop: '0.6rem',
                  marginTop: '0.5rem',
                  borderTop: '1px solid var(--line-hairline)',
                  fontWeight: 500,
                }}
              >
                <span>Total (incl. {shipping === 0 ? 'Free Shipping' : `$${shipping.toFixed(2)} Shipping`})</span>
                <span>${total.toFixed(2)} USD</span>
              </div>
            </div>

            <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '0.85rem' }}>
              <input
                required
                type="email"
                placeholder="Email for tracking updates"
                className="input-field"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
              <input
                required
                type="text"
                placeholder="Full Name"
                className="input-field"
                value={form.fullName}
                onChange={(e) => setForm({ ...form, fullName: e.target.value })}
              />
              <input
                required
                type="text"
                placeholder="Street Address, Apt / Suite"
                className="input-field"
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
              />
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 90px 115px', gap: '0.65rem' }}>
                <input
                  required
                  type="text"
                  placeholder="City"
                  className="input-field"
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                />
                <input
                  required
                  type="text"
                  placeholder="State"
                  className="input-field"
                  value={form.state}
                  onChange={(e) => setForm({ ...form, state: e.target.value })}
                />
                <input
                  required
                  type="text"
                  placeholder="ZIP / Postal"
                  className="input-field"
                  value={form.postal}
                  onChange={(e) => setForm({ ...form, postal: e.target.value })}
                />
              </div>
              <select
                className="input-field"
                value={form.country}
                onChange={(e) => setForm({ ...form, country: e.target.value })}
              >
                <option value="United States">United States (Ships from NY · 2–5 days)</option>
                <option value="Canada">Canada (4–8 business days)</option>
              </select>

              <button type="submit" className="btn btn--primary btn--full" style={{ marginTop: '0.5rem' }}>
                Complete Order — ${total.toFixed(2)} USD
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
};
