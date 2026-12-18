import React, { useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, Maximize2, Pause, Play, Volume2, VolumeX, X } from 'lucide-react';
import { Product } from '../data/products';
import { STORE_CONFIG } from '../config/storeConfig';

interface HeroProps {
  flagship: Product;
  onQuickAdd: (product: Product) => void;
  onInspectProduct: (product: Product) => void;
}

export const Hero: React.FC<HeroProps> = ({
  flagship,
  onQuickAdd,
  onInspectProduct,
}) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [cinemaOpen, setCinemaOpen] = useState(false);

  const togglePlay = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      void vid.play();
      setIsPlaying(true);
    } else {
      vid.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.muted = !vid.muted;
    setIsMuted(vid.muted);
  };

  const openCinema = () => {
    const vid = videoRef.current;
    if (vid && !vid.paused) {
      vid.pause();
    }
    setCinemaOpen(true);
  };

  const closeCinema = () => {
    setCinemaOpen(false);
    const vid = videoRef.current;
    if (vid) {
      void vid.play();
      setIsPlaying(true);
    }
  };

  return (
    <>
      <section id="top" className="hero">
        <div className="hero__grid">
          <div className="hero__content">
            <span className="eyebrow">After Paris · Soin de Nuit &amp; Bain</span>
            <h1 className="serif-display hero__title">
              Mineral Calm, <br />
              <span className="serif-italic">Without the Dryness.</span>
            </h1>
            <p className="hero__lead">
              After the pace of the city, let the day soften away. Crafted in the spirit of
              quiet Parisian rituals, our cooling Triple-Action Clay Mask and fine-fragrance
              Amino Acid Body Washes purify deeply while keeping your barrier calm and supple.
            </p>

            <div className="hero__actions">
              <button
                type="button"
                className="btn btn--primary"
                onClick={() => onQuickAdd(flagship)}
              >
                <span>Shop Clay Mask — ${flagship.price}</span>
                <ArrowRight size={14} strokeWidth={1.5} />
              </button>
              <button
                type="button"
                className="btn btn--outline"
                onClick={openCinema}
              >
                <Play size={13} strokeWidth={1.6} />
                <span>Watch &ldquo;After Paris&rdquo;</span>
              </button>
            </div>

            <div className="hero__trust">
              <div className="hero__trust-item">
                <strong>10-Min Reset</strong>
                <span>Non-cracking mineral veil</span>
              </div>
              <div className="hero__trust-item">
                <strong>4.9 / 5.0</strong>
                <span>800+ North America reviews</span>
              </div>
              <div className="hero__trust-item">
                <strong>MoCRA Ready</strong>
                <span>Cruelty-free &amp; pH-balanced</span>
              </div>
            </div>
          </div>

          <div className="hero__film-stage">
            <video
              ref={videoRef}
              className="hero__film-video"
              src={STORE_CONFIG.heroFilm.src}
              poster={STORE_CONFIG.heroFilm.poster}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
            />
            <div className="hero__film-scrim" aria-hidden="true" />

            <div className="hero__film-topbar">
              <div className="hero__film-pill">
                <span
                  className={`hero__film-dot ${isPlaying ? 'hero__film-dot--live' : ''}`}
                  aria-hidden="true"
                />
                <span>{STORE_CONFIG.heroFilm.label}</span>
              </div>

              <div className="hero__film-controls">
                <button
                  type="button"
                  className="hero__film-sound-btn"
                  onClick={toggleMute}
                  aria-label={isMuted ? 'Enable film sound' : 'Mute film sound'}
                >
                  {isMuted ? (
                    <>
                      <VolumeX size={12} strokeWidth={1.6} />
                      <span>Sound</span>
                    </>
                  ) : (
                    <>
                      <Volume2 size={12} strokeWidth={1.6} />
                      <span>On</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  className="hero__film-icon-btn"
                  onClick={togglePlay}
                  aria-label={isPlaying ? 'Pause campaign film' : 'Play campaign film'}
                  title={isPlaying ? 'Pause' : 'Play'}
                >
                  {isPlaying ? (
                    <Pause size={12} strokeWidth={1.6} />
                  ) : (
                    <Play size={12} strokeWidth={1.6} />
                  )}
                </button>
                <button
                  type="button"
                  className="hero__film-icon-btn"
                  onClick={openCinema}
                  aria-label="Watch full film in cinema view"
                  title="Full Screening"
                >
                  <Maximize2 size={12} strokeWidth={1.6} />
                </button>
              </div>
            </div>

            <div className="hero__film-footnote">
              <button
                type="button"
                className="hero__film-footnote-btn"
                onClick={() => onInspectProduct(flagship)}
              >
                <span className="hero__film-footnote-left">
                  <span className="hero__film-footnote-kicker">Featured in Film</span>
                  <span className="hero__film-footnote-name">
                    {flagship.name} · {flagship.size}
                  </span>
                </span>
                <span className="hero__film-footnote-right">
                  <span>${flagship.price}</span>
                  <ArrowUpRight size={13} strokeWidth={1.5} />
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {cinemaOpen && (
        <div
          className="backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="CWANGIST PARIS — After Paris Full Brand Film"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeCinema();
          }}
        >
          <div className="cinema-modal cinema-modal--portrait">
            <button
              type="button"
              className="modal__close"
              onClick={closeCinema}
              aria-label="Close cinema view"
            >
              <X size={18} strokeWidth={1.5} />
            </button>
            <video
              src={STORE_CONFIG.heroFilm.src}
              poster={STORE_CONFIG.heroFilm.poster}
              controls
              autoPlay
              playsInline
              style={{
                width: '100%',
                maxHeight: '82vh',
                display: 'block',
                backgroundColor: '#11100e',
                objectFit: 'contain',
              }}
            />
            <div className="cinema-modal__bar">
              <span>{STORE_CONFIG.heroFilm.label}</span>
              <span className="serif-italic" style={{ fontSize: '0.98rem' }}>
                {STORE_CONFIG.heroFilm.caption}
              </span>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
