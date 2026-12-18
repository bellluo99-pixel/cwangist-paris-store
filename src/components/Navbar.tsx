import React, { useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { STORE_CONFIG } from '../config/storeConfig';

interface NavbarProps {
  bagCount: number;
  onOpenBag: () => void;
  onOpenWholesale: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  bagCount,
  onOpenBag,
  onOpenWholesale,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <div className="announcement-bar">
        <span>
          Complimentary US Shipping on Orders ${STORE_CONFIG.freeShippingThreshold}+ · Ships from New York · 30-Day Calm Skin Guarantee
        </span>
      </div>

      <header className="site-header">
        <div className="container site-header__inner">
          <button
            type="button"
            className="mobile-menu-btn"
            aria-label="Open menu"
            onClick={() => setMobileOpen(true)}
          >
            <Menu size={20} strokeWidth={1.5} />
          </button>

          <nav className="nav-links" aria-label="Primary navigation">
            <a href="#collection" className="nav-link">
              Collection
            </a>
            <a href="#ritual" className="nav-link">
              The Clay Ritual
            </a>
            <a href="#bath-atelier" className="nav-link">
              Bath Atelier
            </a>
            <a href="#reviews" className="nav-link">
              Reviews
            </a>
          </nav>

          <a href="#top" className="brand-wordmark" aria-label="CWANGIST PARIS Home">
            <span className="brand-wordmark__main">{STORE_CONFIG.brandName}</span>
            <span className="brand-wordmark__sub">{STORE_CONFIG.brandOrigin}</span>
          </a>

          <div className="nav-links nav-links--right">
            <button type="button" className="nav-link" onClick={onOpenWholesale}>
              Stockists &amp; Wholesale
            </button>
            <button type="button" className="bag-trigger" onClick={onOpenBag}>
              <ShoppingBag size={14} strokeWidth={1.5} />
              <span>Bag ({bagCount})</span>
            </button>
          </div>

          <button
            type="button"
            className="mobile-menu-btn"
            aria-label={`Open shopping bag (${bagCount} items)`}
            onClick={onOpenBag}
            style={{ width: 'auto', paddingInline: '0.5rem', gap: '0.35rem', fontSize: '0.72rem', letterSpacing: '0.12em' }}
          >
            <ShoppingBag size={17} strokeWidth={1.5} />
            <span>{bagCount}</span>
          </button>
        </div>
      </header>

      {mobileOpen && (
        <div className="mobile-nav" role="dialog" aria-modal="true" aria-label="Mobile menu">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span className="brand-wordmark__main" style={{ fontSize: '1.25rem' }}>
              CWANGIST
            </span>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close menu"
              style={{ padding: '0.5rem' }}
            >
              <X size={22} strokeWidth={1.5} />
            </button>
          </div>
          <nav style={{ display: 'flex', flexDirection: 'column', gap: '1.35rem', marginTop: '1rem' }}>
            {[
              ['#collection', 'Collection'],
              ['#ritual', 'The Clay Ritual'],
              ['#bath-atelier', 'Bath Atelier'],
              ['#philosophy', 'Our Philosophy'],
              ['#reviews', 'Reviews'],
            ].map(([href, label]) => (
              <a
                key={href}
                href={href}
                className="serif-display"
                style={{ fontSize: '2rem' }}
                onClick={() => setMobileOpen(false)}
              >
                {label}
              </a>
            ))}
            <button
              type="button"
              className="serif-display"
              style={{ fontSize: '2rem', textAlign: 'left' }}
              onClick={() => {
                setMobileOpen(false);
                onOpenWholesale();
              }}
            >
              Stockists &amp; Wholesale
            </button>
          </nav>
          <div style={{ marginTop: 'auto', paddingTop: '1.5rem', borderTop: '1px solid var(--line-hairline)' }}>
            <button
              type="button"
              className="btn btn--primary btn--full"
              onClick={() => {
                setMobileOpen(false);
                onOpenBag();
              }}
            >
              View Bag ({bagCount})
            </button>
          </div>
        </div>
      )}
    </>
  );
};
