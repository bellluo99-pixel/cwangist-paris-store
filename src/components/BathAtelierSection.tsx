import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Product } from '../data/products';
import { isStudioImage } from '../utils/imageHelpers';

interface BathAtelierSectionProps {
  bodyWashes: Product[];
  trioSet?: Product;
  onInspect: (product: Product) => void;
  onAdd: (product: Product) => void;
}

export const BathAtelierSection: React.FC<BathAtelierSectionProps> = ({
  bodyWashes,
  trioSet,
  onInspect,
  onAdd,
}) => {
  return (
    <section id="bath-atelier" className="section section--bordered">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="eyebrow">L&apos;Atelier du Bain · 400ml Fine-Fragrance Washes</span>
            <h2 className="serif-display section-header__title">
              Three Moods of <span className="serif-italic">Quiet Fragrance.</span>
            </h2>
          </div>
          {trioSet && (
            <button
              type="button"
              className="btn btn--outline"
              onClick={() => onAdd(trioSet)}
            >
              <span>Shop All Three — ${trioSet.price} (Save $12)</span>
              <ArrowRight size={14} strokeWidth={1.5} />
            </button>
          )}
        </div>

        <div className="scent-grid">
          {bodyWashes.map((wash) => {
            const img = wash.images[0];
            const studio = isStudioImage(img);
            return (
              <article key={wash.id} className="scent-card">
                <div
                  className="scent-card__media"
                  style={{ cursor: 'pointer' }}
                  onClick={() => onInspect(wash)}
                >
                  <img
                    src={img}
                    alt={wash.name}
                    loading="lazy"
                    className={`product-card__img ${
                      studio ? 'product-card__img--studio' : 'product-card__img--lifestyle'
                    }`}
                  />
                </div>

                <div className="scent-card__body">
                  <div
                    className="scent-card__swatch"
                    style={{ backgroundColor: wash.accentTone }}
                  />
                  <h3
                    className="serif-display"
                    style={{ fontSize: '1.65rem', marginBottom: '0.25rem', cursor: 'pointer' }}
                    onClick={() => onInspect(wash)}
                  >
                    {wash.name}
                  </h3>
                  <p className="product-card__french" style={{ marginBottom: '0.6rem' }}>
                    {wash.frenchSub} · {wash.size}
                  </p>
                  <p style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)', margin: 0 }}>
                    {wash.summary}
                  </p>

                  {wash.scentNotes && (
                    <div className="scent-pyramid" aria-label="Fragrance pyramid">
                      <div className="scent-pyramid__row">
                        <span className="scent-pyramid__label">Top</span>
                        <span>{wash.scentNotes.top}</span>
                      </div>
                      <div className="scent-pyramid__row">
                        <span className="scent-pyramid__label">Heart</span>
                        <span>{wash.scentNotes.heart}</span>
                      </div>
                      <div className="scent-pyramid__row">
                        <span className="scent-pyramid__label">Base</span>
                        <span>{wash.scentNotes.base}</span>
                      </div>
                    </div>
                  )}

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem' }}>
                    <span className="price-lockup__current">${wash.price}</span>
                    <button
                      type="button"
                      className="btn btn--primary btn--sm"
                      onClick={() => onAdd(wash)}
                    >
                      Add to Bag
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
