import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Star } from 'lucide-react';
import { REVIEWS } from '../data/products';
import { STORE_CONFIG } from '../config/storeConfig';

interface PhilosophyAndReviewsProps {
  onOpenWholesale: () => void;
}

export const PhilosophyAndReviews: React.FC<PhilosophyAndReviewsProps> = ({
  onOpenWholesale,
}) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <>
      <section id="philosophy" className="editorial-banner">
        <img
          src="/images/editorial-atelier.jpg"
          alt="Sunlit Parisian limestone bathroom vanity with ceramic bowl and organic linen"
          className="editorial-banner__bg"
          loading="lazy"
        />
        <div className="editorial-banner__scrim" />
        <div className="container">
          <div className="editorial-banner__content">
            <span className="eyebrow eyebrow--inverse">Maison Philosophy · Quiet Restraint</span>
            <h2 className="serif-display editorial-banner__title">
              Less Noise on the Shelf. <br />
              <span className="serif-italic">More Calm on the Skin.</span>
            </h2>
            <p className="editorial-banner__copy">
              CWANGIST PARIS was created around a single conviction: effective cleansing
              should never feel abrasive. By pairing mineral-rich clay and gentle amino acid
              surfactants with thoughtful moisture-binding humectants, every formula restores
              clarity while honoring your barrier.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
              <a href="#collection" className="btn btn--inverse">
                Shop Core Rituals
              </a>
              <button
                type="button"
                className="btn btn--inverse-outline"
                onClick={onOpenWholesale}
              >
                Partner With Us
              </button>
            </div>
          </div>
        </div>
      </section>

      <section id="reviews" className="section section--bordered">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="eyebrow">Verified North America Community · 4.9 / 5.0</span>
              <h2 className="serif-display section-header__title">
                Quietly Earned <span className="serif-italic">Devotion.</span>
              </h2>
            </div>
            <p className="section-header__sub">
              Real feedback from customers across New York, Los Angeles, Chicago, and Toronto who replaced harsh masks and drying washes with CWANGIST PARIS.
            </p>
          </div>

          <div className="reviews-grid">
            {REVIEWS.map((review) => (
              <article key={review.id} className="review-card">
                <div>
                  <div className="review-card__stars" aria-label={`${review.rating} out of 5 stars`}>
                    {Array.from({ length: review.rating }).map((_, idx) => (
                      <Star key={idx} size={13} fill="currentColor" strokeWidth={1.5} />
                    ))}
                  </div>
                  <h3 className="review-card__title">&ldquo;{review.title}&rdquo;</h3>
                  <p className="review-card__body">{review.body}</p>
                </div>

                <div className="review-card__footer">
                  <div>
                    <strong style={{ color: 'var(--ink-primary)', fontWeight: 500 }}>
                      {review.author}
                    </strong>{' '}
                    · {review.location} · {review.skinType}
                  </div>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', color: 'var(--accent-clay)' }}>
                    <CheckCircle2 size={13} strokeWidth={1.6} />
                    Verified · {review.productName}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="wholesale" className="section section--deep">
        <div className="container">
          <div className="wholesale__grid">
            <div>
              <span className="eyebrow eyebrow--inverse">
                North America Retail · Boutiques &amp; Spas
              </span>
              <h2
                className="serif-display section-header__title"
                style={{ color: 'var(--ink-inverse)' }}
              >
                Bring CWANGIST PARIS <br />
                <span className="serif-italic">to Your Counter.</span>
              </h2>
              <p
                style={{
                  color: 'var(--ink-inverse-muted)',
                  maxWidth: '48ch',
                  margin: '1.2rem 0 2rem',
                  fontSize: '0.95rem',
                }}
              >
                We partner with independent apothecaries, wellness boutiques, licensed
                estheticians, and regional beauty retailers across the United States and Canada.
                Request our wholesale line sheet, tester program, and backbar sizes.
              </p>
              <button
                type="button"
                className="btn btn--inverse"
                onClick={onOpenWholesale}
              >
                <span>Request Wholesale Line Sheet</span>
                <ArrowRight size={14} strokeWidth={1.5} />
              </button>
            </div>

            <div className="wholesale__facts">
              <div className="wholesale__fact-card">
                <strong>New York Dispatch</strong>
                <span>Domestic 3PL fulfillment with fast 2–5 day US transit and low opening MOQs.</span>
              </div>
              <div className="wholesale__fact-card">
                <strong>Retail-Ready Compliance</strong>
                <span>FDA MoCRA aligned, GS1 UPC barcodes, INCI disclosures, and $2M product liability coverage.</span>
              </div>
              <div className="wholesale__fact-card">
                <strong>Strong Organic Pull</strong>
                <span>High-velocity TikTok organic demand paired with strict MAP pricing protection.</span>
              </div>
              <div className="wholesale__fact-card">
                <strong>Spa &amp; Tester Support</strong>
                <span>Complimentary counter testers and esthetician backbar options for qualifying accounts.</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="newsletter-bar">
        <div className="container newsletter-bar__inner">
          <div>
            <span className="eyebrow">Private List · 10% Off First Ritual</span>
            <h3 className="serif-display" style={{ fontSize: '1.95rem', marginTop: '0.45rem' }}>
              Receive quiet releases &amp; use code <span className="serif-italic">PARIS10</span>.
            </h3>
          </div>

          {subscribed ? (
            <div
              style={{
                padding: '0.9rem 1.25rem',
                border: '1px solid var(--accent-clay)',
                backgroundColor: 'var(--accent-clay-soft)',
                fontSize: '0.84rem',
                color: 'var(--ink-primary)',
              }}
            >
              Welcome to CWANGIST PARIS. Apply code <strong>PARIS10</strong> at checkout for 10% off your first order.
            </div>
          ) : (
            <form className="newsletter-form" onSubmit={handleSubscribe}>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                aria-label="Email address"
                className="input-field"
              />
              <button type="submit" className="btn btn--primary" style={{ whiteSpace: 'nowrap' }}>
                Join List
              </button>
            </form>
          )}
        </div>
      </section>

      <footer className="site-footer">
        <div className="container">
          <div className="footer__grid">
            <div>
              <div className="brand-wordmark" style={{ alignItems: 'flex-start', textAlign: 'left' }}>
                <span className="brand-wordmark__main" style={{ paddingLeft: 0 }}>
                  {STORE_CONFIG.brandName}
                </span>
                <span className="brand-wordmark__sub" style={{ paddingLeft: 0 }}>
                  {STORE_CONFIG.brandOrigin}
                </span>
              </div>
              <p
                style={{
                  fontSize: '0.84rem',
                  color: 'var(--ink-secondary)',
                  maxWidth: '32ch',
                  marginTop: '1rem',
                }}
              >
                Mineral skincare and fine-fragrance amino acid bath essentials crafted for calm, barrier-respectful daily rituals.
              </p>
              <p style={{ fontSize: '0.75rem', color: 'var(--ink-muted)', marginTop: '0.85rem' }}>
                {STORE_CONFIG.regionLabel}
              </p>
            </div>

            <div>
              <h4 className="footer__heading">Shop</h4>
              <ul className="footer__list">
                <li><a href="#collection">Triple-Action Clay Mask</a></li>
                <li><a href="#bath-atelier">Terre d&apos;Ambre Body Wash</a></li>
                <li><a href="#bath-atelier">Rose Sauvage Body Wash</a></li>
                <li><a href="#bath-atelier">Côte d&apos;Azur Body Wash</a></li>
                <li><a href="#collection">Curated Ritual Sets</a></li>
              </ul>
            </div>

            <div>
              <h4 className="footer__heading">Maison</h4>
              <ul className="footer__list">
                <li><a href="#ritual">The 10-Minute Clay Ritual</a></li>
                <li><a href="#philosophy">Our Formulation Standard</a></li>
                <li><a href="#reviews">Verified Reviews</a></li>
                <li>
                  <button type="button" onClick={onOpenWholesale}>
                    Stockists &amp; Wholesale Inquiry
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="footer__heading">Client Care</h4>
              <ul className="footer__list">
                <li>
                  <a href={`mailto:${STORE_CONFIG.emails.concierge}`}>
                    {STORE_CONFIG.emails.concierge}
                  </a>
                </li>
                <li>
                  <a href={`mailto:${STORE_CONFIG.emails.wholesale}`}>
                    Wholesale: {STORE_CONFIG.emails.wholesale}
                  </a>
                </li>
                <li>Ships from New York (2–5 Business Days)</li>
                <li>30-Day Calm Skin Guarantee</li>
              </ul>
            </div>
          </div>

          <div className="footer__bottom">
            <span>© {new Date().getFullYear()} CWANGIST PARIS. All rights reserved.</span>
            <span>Cosmetic use only · External use · FDA MoCRA Compliant Labeling</span>
          </div>
        </div>
      </footer>
    </>
  );
};
