import React from 'react';
import { ArrowRight, Check, Minus } from 'lucide-react';
import { Product } from '../data/products';

interface ClayRitualSectionProps {
  clayMask: Product;
  onInspect: (product: Product) => void;
  onAdd: (product: Product) => void;
}

export const ClayRitualSection: React.FC<ClayRitualSectionProps> = ({
  clayMask,
  onInspect,
  onAdd,
}) => {
  return (
    <section id="ritual" className="section section--surface section--bordered">
      <div className="container">
        <div className="spotlight__grid">
          <div className="spotlight__media-stack">
            <img
              src="/images/editorial-clay-texture.jpg"
              alt="Whipped French green mineral clay texture with hydration droplets on limestone"
              className="spotlight__main-img"
              loading="lazy"
            />
            <div className="spotlight__inset-card">
              <img
                src="/images/clay-mask-open-texture.jpg"
                alt="Open jar of CWANGIST PARIS Triple-Action Clay Mask"
                loading="lazy"
              />
              <span>Texture Note · N° 01</span>
              <strong
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontWeight: 500,
                  fontSize: '0.98rem',
                  display: 'block',
                  marginTop: '0.15rem',
                }}
              >
                Cool, Glossy Whipped Mud
              </strong>
            </div>
          </div>

          <div>
            <span className="eyebrow">Le Rituel de 10 Minutes · Flagship Formula</span>
            <h2 className="serif-display section-header__title">
              Why Traditional Clay Cracks—<br />
              <span className="serif-italic">And Ours Never Does.</span>
            </h2>
            <p
              style={{
                color: 'var(--ink-secondary)',
                fontSize: '0.96rem',
                marginTop: '1.15rem',
                maxWidth: '54ch',
              }}
            >
              {clayMask.description}
            </p>

            <div className="ingredient-list">
              {clayMask.keyIngredients.map((ing) => (
                <div key={ing.name} className="ingredient-row">
                  <div>
                    <div className="ingredient-row__name">{ing.name}</div>
                    <span className="ingredient-row__role">{ing.role}</span>
                  </div>
                  <p className="ingredient-row__detail">{ing.detail}</p>
                </div>
              ))}
            </div>

            <div className="comparison-table" aria-label="Formula comparison">
              <div className="comparison-table__head">
                <div className="comparison-table__cell">Experience</div>
                <div className="comparison-table__cell comparison-table__cell--brand">
                  CWANGIST PARIS
                </div>
                <div className="comparison-table__cell">Traditional Clay</div>
              </div>
              {[
                ['Texture After 10 Min', 'Soft, cushioned, stays supple', 'Cracks, flakes & pulls skin'],
                ['Skin Feel Upon Rinse', 'Cool, hydrated, visibly refined', 'Tight, stripped, squeaky-dry'],
                ['Barrier Support', 'Sorbitol 24-hr moisture lock', 'Absorbs essential surface water'],
                ['Suitable Skin Types', 'All skin types incl. combo/dry', 'Often too harsh beyond oily skin'],
              ].map(([label, ours, theirs]) => (
                <div key={label} className="comparison-table__row">
                  <div className="comparison-table__cell" style={{ color: 'var(--ink-secondary)' }}>
                    {label}
                  </div>
                  <div className="comparison-table__cell comparison-table__cell--brand">
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                      <Check size={13} strokeWidth={1.8} />
                      {ours}
                    </span>
                  </div>
                  <div className="comparison-table__cell" style={{ color: 'var(--ink-muted)' }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                      <Minus size={12} strokeWidth={1.5} />
                      {theirs}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.9rem', marginTop: '2rem' }}>
              <button
                type="button"
                className="btn btn--primary"
                onClick={() => onAdd(clayMask)}
              >
                <span>Add Clay Mask — ${clayMask.price}</span>
                <ArrowRight size={14} strokeWidth={1.5} />
              </button>
              <button
                type="button"
                className="btn btn--outline"
                onClick={() => onInspect(clayMask)}
              >
                View Full INCI &amp; Usage
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
