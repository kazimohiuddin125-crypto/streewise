import { useEffect, useRef, useState, type ReactNode } from 'react';
import { ArrowRight, Instagram, RotateCcw, ShieldCheck, Sparkles, Truck } from 'lucide-react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { ProductCard, ProductCardSkeleton } from '@/components/StorefrontPrimitives';
import { products, type Product } from '@/data/products';
import {
  brandFacts,
  brandStoryImage,
  categoryTiles,
  editorialBannerImage,
  instagramImages,
  lookHotspots,
  marqueeLines,
  sampleReviews,
  shopTheLookImage,
  trustItems,
} from '@/data/sections';

export function Reveal({ children, className = '' }: { children: ReactNode; className?: string }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 26 }}
      transition={{ duration: .7, ease: [0.22, 1, 0.36, 1] }}
      viewport={{ amount: .12, once: true }}
      whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
    >
      {children}
    </motion.div>
  );
}

export function CategoryTiles({ onExplore }: { onExplore: (categoryLabel: string) => void }) {
  return (
    <section className="category-tiles-section" id="collections">
      <Reveal>
        <p className="section-kicker">Shop by silhouette</p>
        <h2>Find your fit.</h2>
      </Reveal>

      <div className="category-tiles">
        {categoryTiles.map((tile) => (
          <Reveal className="category-tile-reveal" key={tile.id}>
            <button className="category-tile" onClick={() => onExplore(tile.categoryLabel)}>
              <img alt={tile.title} loading="lazy" src={tile.image} />
              <span className="category-tile-shade" />
              <span className="category-tile-copy">
                <span className="category-tile-title">{tile.title}</span>
                <span className="category-tile-count">{tile.count} pieces</span>
                <span className="category-tile-cta">Explore now <ArrowRight size={14} strokeWidth={1.5} /></span>
              </span>
            </button>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function Carousel({
  children,
  scrollRef,
  onScroll,
}: {
  children: ReactNode;
  scrollRef: React.RefObject<HTMLDivElement>;
  onScroll: () => void;
}) {
  return (
    <div className="carousel">
      <div className="carousel-track" onScroll={onScroll} ref={scrollRef}>
        {children}
      </div>
      <div className="carousel-progress" aria-hidden="true">
        <span className="carousel-progress-bar" />
      </div>
    </div>
  );
}

export function useCarouselProgress() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0.2);

  const update = (): void => {
    const track = trackRef.current;
    if (!track) {
      return;
    }

    const max = track.scrollWidth - track.clientWidth;
    setProgress(max > 0 ? Math.max(track.scrollLeft / max, 0.05) : 1);
  };

  useEffect(() => {
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  return { progress, trackRef, update };
}

export function arrowClick(
  direction: 'next' | 'prev',
  trackRef: React.RefObject<HTMLDivElement>,
) {
  const track = trackRef.current;
  if (!track) {
    return;
  }

  const card = track.querySelector<HTMLElement>('.carousel-slide');
  const step = card ? card.offsetWidth + 16 : 320;
  track.scrollBy({ behavior: 'smooth', left: direction === 'next' ? step : -step });
}

type BestSellersProps = {
  enabled: boolean;
  isWishlisted: (productId: number) => boolean;
  onAddToBag: (product: Product, size?: string) => void;
  onQuickView: (productId: number) => void;
  onToggleWishlist: (productId: number) => void;
};

export function BestSellers({ enabled, isWishlisted, onAddToBag, onQuickView, onToggleWishlist }: BestSellersProps) {
  const [activeTab, setActiveTab] = useState<'best-sellers' | 'new-in' | 'sale'>('best-sellers');
  const [isLoading, setIsLoading] = useState(true);
  const { progress, trackRef, update } = useCarouselProgress();

  useEffect(() => {
    const timer = window.setTimeout(() => setIsLoading(false), 900);
    return () => window.clearTimeout(timer);
  }, []);

  const tabProducts = products.filter((product) => product.tags.includes(activeTab));

  return (
    <section className="shop-section" id="shop">
      <Reveal>
        <div className="section-heading">
          <div>
            <p className="section-kicker">The collection</p>
            <h2>Essentials / 01</h2>
          </div>
          <p className="section-intro">Nine pieces. Infinite combinations. Everything you need for a life in motion.</p>
        </div>

        <div className="shop-toolbar">
          <div className="category-tabs" role="tablist" aria-label="Collections">
            {([
              ['best-sellers', 'Best sellers'],
              ['new-in', 'New in'],
              ['sale', 'Sale'],
            ] as const).map(([tag, label]) => (
              <button
                aria-selected={activeTab === tag}
                className={activeTab === tag ? 'active' : ''}
                key={tag}
                onClick={() => setActiveTab(tag)}
                role="tab"
              >
                {label}
              </button>
            ))}
          </div>

          <div className="carousel-arrows">
            <button aria-label="Previous products" onClick={() => arrowClick('prev', trackRef)}>←</button>
            <button aria-label="Next products" onClick={() => arrowClick('next', trackRef)}>→</button>
          </div>
        </div>
      </Reveal>

      <Carousel onScroll={update} scrollRef={trackRef}>
        {isLoading
          ? Array.from({ length: 4 }, (_, index) => (
              <div className="carousel-slide" key={`skeleton-${index}`}>
                <ProductCardSkeleton />
              </div>
            ))
          : tabProducts.map((product) => (
              <div className="carousel-slide" key={product.id}>
                <ProductCard
                  enabled={enabled}
                  isWishlisted={isWishlisted(product.id)}
                  onAddToBag={onAddToBag}
                  onQuickView={onQuickView}
                  onToggleWishlist={onToggleWishlist}
                  product={product}
                />
              </div>
            ))}
      </Carousel>
    </section>
  );
}

export function Marquee() {
  const prefersReducedMotion = useReducedMotion();
  const strip = marqueeLines.map((line, index) => (
    <span className="marquee-item" key={`${line}-${index}`}>
      {line} <i>·</i>
    </span>
  ));

  return (
    <div className="marquee" aria-hidden={prefersReducedMotion || undefined}>
      <div className="marquee-track">
        {strip}
        {prefersReducedMotion ? null : (
          <>
            {strip}
            {strip}
          </>
        )}
      </div>
    </div>
  );
}

export function TrustStrip() {
  const icons = {
    quality: Sparkles,
    payment: ShieldCheck,
    shipping: Truck,
    returns: RotateCcw,
  } as const;

  return (
    <section className="trust-strip">
      {trustItems.map((item) => {
        const Icon = icons[item.icon];
        return (
          <Reveal className="trust-item" key={item.id}>
            <Icon size={20} strokeWidth={1.25} />
            <h3>{item.title}</h3>
            <p>{item.copy}</p>
          </Reveal>
        );
      })}
    </section>
  );
}

type ShopTheLookProps = {
  onAddToBag: (product: Product, size?: string) => void;
};

export function ShopTheLook({ onAddToBag }: ShopTheLookProps) {
  const [openHotspot, setOpenHotspot] = useState<number | null>(null);

  return (
    <section className="shop-look-section" id="look">
      <Reveal>
        <div className="section-heading shop-look-heading">
          <div>
            <p className="section-kicker">Shop the look</p>
            <h2>Worn together.</h2>
          </div>
          <p className="section-intro">Tap a marker to see the piece and add it straight to your bag.</p>
        </div>
      </Reveal>

      <Reveal>
        <div className="shop-look-stage">
          <img alt="Streetwise look with shoppable pieces" loading="lazy" src={shopTheLookImage} />

          {lookHotspots.map((hotspot) => {
            const product = products.find((entry) => entry.id === hotspot.productRef);
            if (!product) {
              return null;
            }

            return (
              <div className="hotspot" key={hotspot.id} style={{ left: `${hotspot.x}%`, top: `${hotspot.y}%` }}>
                {openHotspot === hotspot.id ? (
                  <div className="hotspot-card">
                    <button aria-label="Close" className="hotspot-close" onClick={() => setOpenHotspot(null)}>×</button>
                    <img alt={product.name} src={product.image} />
                    <div>
                      <strong>{product.name}</strong>
                      <span>${product.price.toFixed(2)}</span>
                      <button className="hotspot-add" onClick={() => onAddToBag(product, product.sizes[0])}>
                        Add to bag
                      </button>
                    </div>
                  </div>
                ) : (
                  <button
                    aria-label={`Shop ${product.name}`}
                    className="hotspot-dot"
                    onClick={() => setOpenHotspot(hotspot.id)}
                  />
                )}
              </div>
            );
          })}
        </div>
      </Reveal>
    </section>
  );
}

export function EditorialBanner({ onShop }: { onShop: () => void }) {
  const parallaxRef = useRef<HTMLDivElement>(null);
  const inView = useInView(parallaxRef, { amount: .1 });
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="editorial-banner">
      <div className="editorial-banner-media" ref={parallaxRef}>
        <img
          alt="Streetwise editorial campaign"
          className="editorial-banner-image"
          loading="lazy"
          src={editorialBannerImage}
          style={inView && !prefersReducedMotion ? undefined : { transform: 'none' }}
        />
      </div>

      <div className="editorial-banner-copy">
        <Reveal>
          <p className="section-kicker">Campaign 02</p>
          <h2>Made for the<br /><em>in-between.</em></h2>
          <p className="editorial-banner-sub">The pieces that carry you from the commute to the evening, without a second thought.</p>
          <button className="button button-primary" onClick={onShop}>
            Shop <ArrowRight size={16} strokeWidth={1.5} />
          </button>
        </Reveal>
      </div>
    </section>
  );
}

export function BrandStory({ onShop }: { onShop: () => void }) {
  const factsRef = useRef<HTMLDivElement>(null);
  const factsInView = useInView(factsRef, { amount: .4, once: true });
  const prefersReducedMotion = useReducedMotion();
  const [counters, setCounters] = useState(brandFacts.map(() => 0));

  useEffect(() => {
    if (!factsInView || prefersReducedMotion) {
      if (prefersReducedMotion) {
        setCounters(brandFacts.map((fact) => fact.value));
      }
      return;
    }

    const duration = 1400;
    const start = performance.now();
    let frame = 0;

    const tick = (now: number): void => {
      const t = Math.min((now - start) / duration, 1);
      setCounters(brandFacts.map((fact) => Math.round(fact.value * (1 - Math.pow(1 - t, 3)))));
      if (t < 1) {
        frame = requestAnimationFrame(tick);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [factsInView, prefersReducedMotion]);

  return (
    <section className="story-section" id="story">
      <div className="story-image-wrap">
        <img alt="Streetwise team at work in Dhaka" loading="lazy" src={brandStoryImage} />
      </div>

      <div className="story-copy">
        <Reveal>
          <p className="section-kicker">Our point of view</p>
          <h2>Less noise.<br /><em>More you.</em></h2>
          <p>
            Streetwise is a modern uniform for people who move differently. Designed in Dhaka, worn everywhere —
            thoughtful proportions and honest materials, without the markup.
          </p>
          <button className="underlined-button" onClick={onShop}>
            Shop <ArrowRight size={16} strokeWidth={1.5} />
          </button>

          <div className="brand-facts" ref={factsRef}>
            {brandFacts.map((fact, index) => (
              <div className="brand-fact" key={fact.id}>
                <strong>
                  {counters[index]}
                  {fact.suffix}
                </strong>
                <span>{fact.label}</span>
              </div>
            ))}
          </div>
          <p className="brand-facts-note">Figures are placeholders and will be replaced with real numbers.</p>
        </Reveal>
      </div>
    </section>
  );
}

export function ReviewsAndGallery() {
  return (
    <section className="social-section" id="reviews">
      <Reveal>
        <div className="section-heading">
          <div>
            <p className="section-kicker">Sample reviews</p>
            <h2>What people say.</h2>
          </div>
          <p className="section-intro">These cards are clearly labelled samples and will be replaced with real customer reviews.</p>
        </div>
      </Reveal>

      <div className="reviews-grid">
        {sampleReviews.map((review) => (
          <Reveal className="review-card" key={review.id}>
            <span className="review-stars" aria-label={`${review.rating} out of 5`}>
              {'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}
            </span>
            <p className="review-quote">{review.quote}</p>
            <span className="review-context">{review.context}</span>
            <span className="review-sample-tag">Sample review</span>
          </Reveal>
        ))}
      </div>

      <Reveal>
        <div className="gallery-heading">
          <p className="section-kicker">Follow @streetwise</p>
          <h2>Seen on you.</h2>
        </div>
      </Reveal>

      <div className="instagram-grid">
        {instagramImages.map((image, index) => (
          <a
            aria-label="Open Instagram"
            className="instagram-tile"
            href="https://instagram.com"
            key={`${image}-${index}`}
            onClick={(event) => event.preventDefault()}
            rel="noreferrer"
            target="_blank"
          >
            <img alt="Streetwise on Instagram" loading="lazy" src={image} />
            <Instagram size={20} strokeWidth={1.25} />
          </a>
        ))}
      </div>
    </section>
  );
}
