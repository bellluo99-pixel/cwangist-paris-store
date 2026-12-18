import React, { useState } from 'react';
import { Plus, Star } from 'lucide-react';
import { Product, ProductCategory } from '../data/products';
import { isStudioImage } from '../utils/imageHelpers';

interface CollectionSectionProps {
  products: Product[];
  onInspectProduct: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
}

const FILTER_OPTIONS: { key: 'all' | ProductCategory; label: string }[] = [
  { key: 'all', label: 'All Essentials' },
  { key: 'face', label: 'Face Care' },
  { key: 'body', label: 'Bath Atelier' },
  { key: 'sets', label: 'Ritual Sets' },
];

export const CollectionSection: React.FC<CollectionSectionProps> = ({
  products,
  onInspectProduct,
  onQuickAdd,
}) => {
  const [activeFilter, setActiveFilter] = useState<'all' | ProductCategory>('all');

  const filtered =
    activeFilter === 'all'
      ? products
      : products.filter((item) => item.category === activeFilter);

  return (
    <>
      <section className="pillars" aria-label="Formulation pillars">
        <div className="container">
          <div className="pillars__grid">
            <div className="pillar-cell">
              <div className="pillar-cell__num">01 / Purify</div>
              <h2 className="pillar-cell__title">Non-Drying Mineral Clay</h2>
              <p className="pillar-cell__desc">
                Fine green clay &amp; mineral mud lift excess oil and congestion without cracking or stripping your skin pH.
              </p>
            </div>
            <div className="pillar-cell">
              <div className="pillar-cell__num">02 / Cushion</div>
              <h2 className="pillar-cell__title">24-Hr Sorbitol Hydration</h2>
              <p className="pillar-cell__desc">
                Humectant-rich moisture locking delivers an immediate icy-cool calm and a soft, supple finish after rinsing.
              </p>
            </div>
            <div className="pillar-cell">
              <div className="pillar-cell__num">03 / Parfumerie</div>
              <h2 className="pillar-cell__title">Amino Acid Bath Atelier</h2>
              <p className="pillar-cell__desc">
                Sulfate-free amino acid cleansers layered with understated French-inspired fine-fragrance accords.
              </p>
            </div>
            <div className="pillar-cell">
              <div className="pillar-cell__num">04 / Standard</div>
              <h2 className="pillar-cell__title">North America Ready</h2>
              <p className="pillar-cell__desc">
                Transparent INCI disclosures, cruelty-free standards, and fast fulfillment from our New York warehouse.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="collection" className="section section--bordered">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="eyebrow">La Collection · Core Essentials</span>
              <h2 className="serif-display section-header__title">
                Thoughtful Care, <span className="serif-italic">Distilled.</span>
              </h2>
            </div>
            <p className="section-header__sub">
              Six focused essentials across facial mineral care, fine-fragrance amino acid bath, and curated ritual sets—each formulated for daily calm.
            </p>
          </div>

          <div className="filter-tabs" role="tablist" aria-label="Filter collection">
            {FILTER_OPTIONS.map((opt) => (
              <button
                key={opt.key}
                type="button"
                role="tab"
                aria-selected={activeFilter === opt.key}
                className={`filter-tab ${activeFilter === opt.key ? 'filter-tab--active' : ''}`}
                onClick={() => setActiveFilter(opt.key)}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <div className="product-grid">
            {filtered.map((product) => {
              const primaryImage = product.images[0];
              const studio = isStudioImage(primaryImage);

              return (
                <article key={product.id} className="product-card">
                  <div
                    className="product-card__media"
                    onClick={() => onInspectProduct(product)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') onInspectProduct(product);
                    }}
                  >
                    {product.badge && (
                      <span className="product-card__badge">{product.badge}</span>
                    )}
                    <img
                      src={primaryImage}
                      alt={product.name}
                      loading="lazy"
                      className={`product-card__img ${
                        studio ? 'product-card__img--studio' : 'product-card__img--lifestyle'
                      }`}
                    />
                  </div>

                  <div className="product-card__body">
                    <div className="product-card__meta-row">
                      <span>{product.categoryLabel}</span>
                      <span className="product-card__rating">
                        <Star size={11} fill="currentColor" strokeWidth={1.5} />
                        {product.rating.toFixed(1)} ({product.reviewCount})
                      </span>
                    </div>

                    <h3
                      className="product-card__title"
                      onClick={() => onInspectProduct(product)}
                    >
                      {product.name}
                    </h3>
                    <p className="product-card__french">{product.frenchSub}</p>
                    <p className="product-card__tagline">{product.tagline}</p>

                    <div className="product-card__footer">
                      <div className="product-card__price-row">
                        <div className="price-lockup">
                          <span className="price-lockup__current">${product.price}</span>
                          {product.compareAtPrice && (
                            <span className="price-lockup__compare">
                              ${product.compareAtPrice}
                            </span>
                          )}
                        </div>
                        <div className="price-lockup__size">{product.size}</div>
                      </div>

                      <div className="product-card__actions">
                        <button
                          type="button"
                          className="btn btn--outline btn--sm"
                          onClick={() => onInspectProduct(product)}
                        >
                          Details
                        </button>
                        <button
                          type="button"
                          className="btn btn--primary btn--sm"
                          onClick={() => {
                            if (product.selectableVariants?.length) {
                              onInspectProduct(product);
                            } else {
                              onQuickAdd(product);
                            }
                          }}
                          aria-label={`Add ${product.name} to bag`}
                        >
                          <Plus size={13} strokeWidth={1.6} />
                          <span>{product.selectableVariants?.length ? 'Select' : 'Add'}</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};
