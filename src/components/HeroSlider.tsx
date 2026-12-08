import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight, Pause, Play, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { TiltSurface } from '@/components/InteractiveMotion';
import { formatPrice, products } from '@/data/products';
import { heroLooks } from '@/data/sections';

const AUTO_ADVANCE_MS = 5000;

type HeroSliderProps = {
  onQuickView: (productId: number) => void;
};

export function HeroSlider({ onQuickView }: HeroSliderProps) {
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const goTo = useCallback((index: number) => {
    setActiveIndex(((index % heroLooks.length) + heroLooks.length) % heroLooks.length);
  }, []);

  useEffect(() => {
    if (isPaused || prefersReducedMotion) {
      return undefined;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % heroLooks.length);
    }, AUTO_ADVANCE_MS);

    return () => window.clearInterval(timer);
  }, [isPaused, prefersReducedMotion]);

  const activeLook = heroLooks[activeIndex];
  const activeProduct = products.find((product) => product.id === activeLook.productRef) ?? products[0];

  return (
    <TiltSurface
      className="hero-visual"
      deviceOrientation
      maxTilt={6}
    >
      <div
        className="hero-slider"
        onTouchStart={(event) => { touchStartX.current = event.touches[0].clientX; }}
        onTouchEnd={(event) => {
          if (touchStartX.current === null) {
            return;
          }

          const delta = event.changedTouches[0].clientX - touchStartX.current;
          if (Math.abs(delta) > 48) {
            goTo(activeIndex + (delta < 0 ? 1 : -1));
          }
          touchStartX.current = null;
        }}
      >
        <AnimatePresence>
          <motion.img
            key={activeLook.id}
            alt={`Streetwise look ${activeLook.id}`}
            animate={{ opacity: 1, scale: 1 }}
            className="hero-slide-image"
            exit={{ opacity: 0 }}
            initial={{ opacity: 0, scale: 1.06 }}
            src={activeLook.image}
            transition={{ duration: prefersReducedMotion ? 0 : 1.2, ease: [0.22, 1, 0.36, 1] }}
          />
        </AnimatePresence>

        <div className="hero-slider-shade" />

        <div className="hero-slider-ui">
          <span className="hero-slider-counter">
            {String(activeIndex + 1).padStart(2, '0')} / {String(heroLooks.length).padStart(2, '0')}
          </span>

          <div className="hero-slider-progress" aria-hidden="true">
            {heroLooks.map((look, index) => (
              <button
                key={look.id}
                aria-label={`Go to look ${index + 1}`}
                className={`hero-slider-progress-segment ${index === activeIndex ? 'is-active' : ''}`}
                onClick={() => goTo(index)}
              />
            ))}
          </div>

          <div className="hero-slider-controls">
            <button aria-label="Previous look" onClick={() => goTo(activeIndex - 1)}>←</button>
            <button
              aria-label={isPaused ? 'Resume slideshow' : 'Pause slideshow'}
              onClick={() => setIsPaused((current) => !current)}
            >
              {isPaused ? <Play size={14} strokeWidth={1.5} /> : <Pause size={14} strokeWidth={1.5} />}
            </button>
            <button aria-label="Next look" onClick={() => goTo(activeIndex + 1)}>→</button>
          </div>
        </div>

        <button className="hero-look-card" onClick={() => onQuickView(activeProduct.id)}>
          <span className="hero-look-card-label">Shop this look</span>
          <span className="hero-look-card-name">{activeProduct.name}</span>
          <span className="hero-look-card-price">
            {formatPrice(activeProduct.price)}
            <ArrowRight size={13} strokeWidth={1.5} />
          </span>
        </button>
      </div>
    </TiltSurface>
  );
}

type QuickViewModalProps = {
  onClose: () => void;
  onAddToBag: (productId: number) => void;
  productId: number | null;
};

export function QuickViewModal({ onClose, onAddToBag, productId }: QuickViewModalProps) {
  const product = products.find((entry) => entry.id === productId) ?? null;

  useEffect(() => {
    if (!productId) {
      return undefined;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose, productId]);

  if (!product) {
    return null;
  }

  return (
    <div className="overlay" onClick={onClose}>
      <div className="quick-view" onClick={(event) => event.stopPropagation()} role="dialog" aria-label={product.name}>
        <button className="icon-button quick-view-close" onClick={onClose} aria-label="Close quick view">
          <X size={20} strokeWidth={1.5} />
        </button>

        <div className="quick-view-media">
          <img src={product.image} alt={product.name} />
        </div>

        <div className="quick-view-info">
          <p className="section-kicker">{product.category}</p>
          <h3>{product.name}</h3>
          <p className="quick-view-price">{formatPrice(product.price)}</p>
          <p className="quick-view-copy">{product.description}</p>
          <button className="button button-primary quick-view-add" onClick={() => onAddToBag(product.id)}>
            Add to bag <ArrowRight size={16} strokeWidth={1.5} />
          </button>
        </div>
      </div>
    </div>
  );
}
