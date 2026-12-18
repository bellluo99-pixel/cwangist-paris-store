import React, { useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { STORE_CONFIG } from '../config/storeConfig';

interface WholesaleModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const WholesaleModal: React.FC<WholesaleModalProps> = ({ isOpen, onClose }) => {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    company: '',
    contactName: '',
    email: '',
    channelType: 'Independent Boutique / Apothecary',
    location: '',
    websiteOrIg: '',
    notes: '',
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div
      className="backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Wholesale Inquiry"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          setSubmitted(false);
          onClose();
        }
      }}
    >
      <div className="modal modal--narrow">
        <button
          type="button"
          className="modal__close"
          onClick={() => {
            setSubmitted(false);
            onClose();
          }}
          aria-label="Close wholesale form"
        >
          <X size={18} strokeWidth={1.5} />
        </button>

        {submitted ? (
          <div style={{ textAlign: 'center', padding: '1.5rem 0.5rem' }}>
            <CheckCircle2
              size={38}
              strokeWidth={1.3}
              style={{ color: 'var(--accent-clay)', margin: '0 auto 1rem' }}
            />
            <span className="eyebrow">Wholesale Inquiry Received</span>
            <h2 className="serif-display" style={{ fontSize: '2.1rem', margin: '0.6rem 0' }}>
              Thank You, {form.contactName || 'Partner'}.
            </h2>
            <p style={{ fontSize: '0.9rem', color: 'var(--ink-secondary)', marginBottom: '1.5rem' }}>
              Our North America retail team will send the CWANGIST PARIS wholesale line sheet,
              MAP policy, and sample kit options to <strong>{form.email}</strong> within 1–2 business days.
            </p>
            <button
              type="button"
              className="btn btn--primary"
              onClick={() => {
                setSubmitted(false);
                onClose();
              }}
            >
              Done
            </button>
          </div>
        ) : (
          <>
            <span className="eyebrow">North America B2B · Stockists &amp; Spas</span>
            <h2 className="serif-display" style={{ fontSize: '2.15rem', margin: '0.45rem 0 0.6rem' }}>
              Wholesale &amp; Retail Partnership
            </h2>
            <p style={{ fontSize: '0.86rem', color: 'var(--ink-secondary)', marginBottom: '1.35rem' }}>
              Request our current wholesale line sheet, tester allowances, and New York fulfillment terms. Direct inquiries: {STORE_CONFIG.emails.wholesale}
            </p>

            <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '0.85rem' }}>
              <input
                required
                type="text"
                placeholder="Store, Spa, or Company Name"
                className="input-field"
                value={form.company}
                onChange={(e) => setForm({ ...form, company: e.target.value })}
              />
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.65rem' }}>
                <input
                  required
                  type="text"
                  placeholder="Buyer / Contact Name"
                  className="input-field"
                  value={form.contactName}
                  onChange={(e) => setForm({ ...form, contactName: e.target.value })}
                />
                <input
                  required
                  type="email"
                  placeholder="Business Email"
                  className="input-field"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </div>
              <select
                className="input-field"
                value={form.channelType}
                onChange={(e) => setForm({ ...form, channelType: e.target.value })}
              >
                <option>Independent Boutique / Apothecary</option>
                <option>Day Spa / Licensed Esthetician Studio</option>
                <option>Pilates / Wellness Concept Space</option>
                <option>Multi-Door Beauty Retailer</option>
                <option>Distributor / Regional Representative</option>
              </select>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.65rem' }}>
                <input
                  required
                  type="text"
                  placeholder="City & State / Province"
                  className="input-field"
                  value={form.location}
                  onChange={(e) => setForm({ ...form, location: e.target.value })}
                />
                <input
                  type="text"
                  placeholder="Website or Instagram @"
                  className="input-field"
                  value={form.websiteOrIg}
                  onChange={(e) => setForm({ ...form, websiteOrIg: e.target.value })}
                />
              </div>
              <textarea
                rows={3}
                placeholder="Tell us about your clientele, number of doors, or interest in our Clay Mask / Bath Atelier..."
                className="input-field"
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
              />
              <button type="submit" className="btn btn--primary btn--full" style={{ marginTop: '0.35rem' }}>
                Request Line Sheet &amp; Sample Kit
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
};
