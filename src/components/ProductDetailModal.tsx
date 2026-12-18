import React, { useState, useEffect } from 'react';
import { Check, ChevronDown, ChevronUp, Star, X } from 'lucide-react';
import { Product } from '../data/products';
import { STORE_CONFIG } from '../config/storeConfig';
import { isStudioImage } from '../utils/imageHelpers';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToBag: (payload: {
    product: Product;
    quantity: number;
    isSubscription: boolean;
    selectedVariant?: string;
  }) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  onClose,
  onAddToBag,
}) => {
  const [activeImage, setActiveImage] = useState(0);
  const [isSubscription, setIsSubscription] = useState(false);
  const [selectedVariant, setSelectedVariant] = useState<string | undefined>(undefined);
  const [openAccordion, setOpenAccordion] = useState<string>('benefits');

  useEffect(() => {
    if (product) {
      setActiveImage(0);
      setIsSubscription(false);
      setSelectedVariant(product.selectableVariants?.[0]);
      setOpenAccordion('benefits');
    }
  }, [product]);

  if (!product) return null;

  const currentSrc = product.images[activeImage] ?? product.images[0];
  const studio = isStudioImage(currentSrc);
  const unitPrice = isSubscription
    ? Number((product.price * (1 - STORE_CONFIG.subscribeDiscountRate)).toFixed(2))
    : product.price;

  return (
    <div
      className="backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={product.name}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal">
        <button
          type="button"
          className="modal__close"
          onClick={onClose}
          aria-label="Close product details"
        >
          <X size={18} strokeWidth={1.5} />
        </button>

        <div className="pdp__grid">
          <div className="pdp__gallery">
            <div className="pdp__main-frame">
              <img
                src={currentSrc}
                alt={product.name}
                className={`product-card__img ${
                  studio ? 'product-card__img--studio' : 'product-card__img--lifestyle'
                }`}
              />
            </div>

            {product.images.length > 1 && (
              <div className="pdp__thumbs">
                {product.images.map((img, idx) => {
                  const thumbStudio = isStudioImage(img);
                  return (
                    <button
                      key={img}
                      type="button"
                      className={`pdp__thumb ${activeImage === idx ? 'pdp__thumb--active' : ''}`}
                      onClick={() => setActiveImage(idx)}
                      aria-label={`View image ${idx + 1}`}
                    >
                      <img
                        src={img}
                        alt=""
                        style={{
                          width: '100%',
                          height: '100%',
                          objectFit: thumbStudio ? 'contain' : 'cover',
                          padding: thumbStudio ? '0.25rem' : 0,
                          mixBlendMode: thumbStudio ? 'multiply' : 'normal',
                        }}
                      />
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <div className="pdp__info">
            <div className="product-card__meta-row" style={{ marginBottom: '0.45rem' }}>
              <span>{product.categoryLabel} · SKU {product.sku}</span>
              <span className="product-card__rating">
                <Star size={12} fill="currentColor" strokeWidth={1.5} />
                {product.rating.toFixed(1)} ({product.reviewCount} reviews)
              </span>
            </div>

            <h2 className="serif-display" style={{ fontSize: '2.25rem', marginBottom: '0.2rem' }}>
              {product.name}
            </h2>
            <p className="product-card__french" style={{ marginBottom: '0.9rem' }}>
              {product.frenchSub} · {product.size}
            </p>
            <p style={{ fontSize: '0.9rem', color: 'var(--ink-secondary)', margin: '0 0 1.2rem' }}>
              {product.description}
            </p>

            {product.scentNotes && (
              <div
                style={{
                  padding: '0.95rem 1.05rem',
                  backgroundColor: 'var(--bg-canvas)',
                  border: '1px solid var(--line-hairline)',
                  marginBottom: '1.2rem',
                }}
              >
                <div className="eyebrow" style={{ marginBottom: '0.55rem' }}>
                  Olfactory Notes
                </div>
                <div style={{ display: 'grid', gap: '0.3rem', fontSize: '0.8rem' }}>
                  <div>
                    <strong style={{ fontWeight: 500 }}>Top:</strong> {product.scentNotes.top}
                  </div>
                  <div>
                    <strong style={{ fontWeight: 500 }}>Heart:</strong> {product.scentNotes.heart}
                  </div>
                  <div>
                    <strong style={{ fontWeight: 500 }}>Base:</strong> {product.scentNotes.base}
                  </div>
                </div>
              </div>
            )}

            {product.selectableVariants && product.selectableVariants.length > 0 && (
              <div style={{ marginBottom: '1.2rem' }}>
                <div className="eyebrow" style={{ marginBottom: '0.55rem' }}>
                  Choose Your 400ml Body Wash Scent
                </div>
                <div style={{ display: 'grid', gap: '0.5rem' }}>
                  {product.selectableVariants.map((variant) => (
                    <button
                      key={variant}
                      type="button"
                      className={`purchase-option ${
                        selectedVariant === variant ? 'purchase-option--active' : ''
                      }`}
                      style={{ padding: '0.7rem 0.95rem', fontSize: '0.84rem' }}
                      onClick={() => setSelectedVariant(variant)}
                    >
                      <span>{variant}</span>
                      {selectedVariant === variant && <Check size={14} strokeWidth={1.8} />}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="purchase-options" role="radiogroup" aria-label="Purchase frequency">
              <button
                type="button"
                className={`purchase-option ${!isSubscription ? 'purchase-option--active' : ''}`}
                onClick={() => setIsSubscription(false)}
              >
                <div>
                  <div style={{ fontSize: '0.84rem', fontWeight: 500 }}>One-Time Purchase</div>
                  <div style={{ fontSize: '0.73rem', color: 'var(--ink-muted)' }}>
                    Ships within 24 hrs from New York
                  </div>
                </div>
                <div className="price-lockup">
                  <span className="price-lockup__current">${product.price.toFixed(2)}</span>
                  {product.compareAtPrice && (
                    <span className="price-lockup__compare">${product.compareAtPrice}</span>
                  )}
                </div>
              </button>

              <button
                type="button"
                className={`purchase-option ${isSubscription ? 'purchase-option--active' : ''}`}
                onClick={() => setIsSubscription(true)}
              >
                <div>
                  <div style={{ fontSize: '0.84rem', fontWeight: 500 }}>
                    Subscribe &amp; Save 15%
                  </div>
                  <div style={{ fontSize: '0.73rem', color: 'var(--ink-muted)' }}>
                    Auto-delivers every 60 days · Pause or cancel anytime
                  </div>
                </div>
                <div className="price-lockup">
                  <span className="price-lockup__current">
                    ${(product.price * (1 - STORE_CONFIG.subscribeDiscountRate)).toFixed(2)}
                  </span>
                  <span className="price-lockup__compare">${product.price.toFixed(2)}</span>
                </div>
              </button>
            </div>

            <button
              type="button"
              className="btn btn--primary btn--full"
              onClick={() => {
                onAddToBag({
                  product,
                  quantity: 1,
                  isSubscription,
                  selectedVariant,
                });
                onClose();
              }}
            >
              Add to Bag — ${unitPrice.toFixed(2)}
            </button>

            <div style={{ marginTop: '1.6rem' }}>
              {[
                {
                  id: 'benefits',
                  title: 'Key Benefits & Skin Types',
                  content: (
                    <>
                      <ul style={{ margin: '0 0 0.75rem', paddingLeft: '1.1rem', display: 'grid', gap: '0.4rem' }}>
                        {product.benefits.map((b) => (
                          <li key={b}>{b}</li>
                        ))}
                      </ul>
                      <div style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
                        <strong>Best for:</strong> {product.skinTypes}
                      </div>
                    </>
                  ),
                },
                {
                  id: 'ritual',
                  title: 'How to Use',
                  content: (
                    <ol style={{ margin: 0, paddingLeft: '1.15rem', display: 'grid', gap: '0.45rem' }}>
                      {product.howToUse.map((step) => (
                        <li key={step}>{step}</li>
                      ))}
                    </ol>
                  ),
                },
                {
                  id: 'inci',
                  title: 'Ingredients & Full INCI Disclosure',
                  content: (
                    <div>
                      <div style={{ display: 'grid', gap: '0.6rem', marginBottom: '0.85rem' }}>
                        {product.keyIngredients.map((ing) => (
                          <div key={ing.name}>
                            <strong style={{ color: 'var(--ink-primary)', fontWeight: 500 }}>
                              {ing.name} ({ing.role}):
                            </strong>{' '}
                            {ing.detail}
                          </div>
                        ))}
                      </div>
                      <div style={{ fontSize: '0.76rem', color: 'var(--ink-muted)', lineHeight: 1.55 }}>
                        <strong>Full INCI:</strong> {product.fullInci}
                      </div>
                    </div>
                  ),
                },
                {
                  id: 'shipping',
                  title: 'US & Canada Shipping + Guarantee',
                  content: (
                    <p style={{ margin: 0 }}>
                      Orders over ${STORE_CONFIG.freeShippingThreshold} enjoy complimentary US Standard Shipping from our New York warehouse (2–5 business days). Canada delivery arrives in 4–8 business days. Covered by our 30-Day Calm Skin Guarantee.
                    </p>
                  ),
                },
              ].map((section) => {
                const isOpen = openAccordion === section.id;
                return (
                  <div key={section.id} className="accordion-item">
                    <button
                      type="button"
                      className="accordion-trigger"
                      aria-expanded={isOpen}
                      onClick={() => setOpenAccordion(isOpen ? '' : section.id)}
                    >
                      <span>{section.title}</span>
                      {isOpen ? (
                        <ChevronUp size={15} strokeWidth={1.5} />
                      ) : (
                        <ChevronDown size={15} strokeWidth={1.5} />
                      )}
                    </button>
                    {isOpen && <div className="accordion-panel">{section.content}</div>}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
