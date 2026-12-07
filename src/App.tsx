import { lazy, Suspense, useMemo, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';
import {
  ArrowDownRight,
  ArrowRight,
  ChevronDown,
  Heart,
  Menu,
  Plus,
  Search,
  ShoppingBag,
  X,
} from 'lucide-react';
import { RevealSection, TiltSurface } from '@/components/InteractiveMotion';

const ThreeHeroObject = lazy(() => import('@/components/ThreeHeroObject'));

type Category = 'All' | 'Outerwear' | 'Tops' | 'Bottoms' | 'Accessories';

type Product = {
  id: number;
  name: string;
  category: Exclude<Category, 'All'>;
  price: number;
  image: string;
  color: string;
  badge?: string;
};

const products: Product[] = [
  { id: 1, name: 'Arc Shell Jacket', category: 'Outerwear', price: 189, color: 'Black / Stone', badge: 'New arrival', image: 'https://images.pexels.com/photos/36327163/pexels-photo-36327163.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
  { id: 2, name: 'Studio Heavy Tee', category: 'Tops', price: 64, color: 'Soft white', image: 'https://images.pexels.com/photos/13094233/pexels-photo-13094233.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
  { id: 3, name: 'Uniform Cargo', category: 'Bottoms', price: 118, color: 'Dust olive', image: 'https://images.pexels.com/photos/11232181/pexels-photo-11232181.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
  { id: 4, name: 'Frame Blazer', category: 'Outerwear', price: 212, color: 'Charcoal', image: 'https://images.pexels.com/photos/5432169/pexels-photo-5432169.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
  { id: 5, name: 'Core Rib Tank', category: 'Tops', price: 48, color: 'Natural white', image: 'https://images.pexels.com/photos/31132019/pexels-photo-31132019.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
  { id: 6, name: 'No. 04 Cap', category: 'Accessories', price: 42, color: 'Faded black', image: 'https://images.pexels.com/photos/20248583/pexels-photo-20248583.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
];

const categories: Category[] = ['All', 'Outerwear', 'Tops', 'Bottoms', 'Accessories'];

function formatPrice(price: number) {
  return `${price.toFixed(2)}`;
}

function useLowEndMobile(): boolean {
  const [isLowEndMobile] = useState(() => {
    if (typeof window === 'undefined') {
      return false;
    }

    const deviceMemory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory;
    const isMobile = window.matchMedia('(max-width: 767px)').matches;
    const hasLimitedMemory = typeof deviceMemory === 'number' && deviceMemory <= 4;
    const hasLimitedCpu = typeof navigator.hardwareConcurrency === 'number' && navigator.hardwareConcurrency <= 4;

    return isMobile && (hasLimitedMemory || hasLimitedCpu);
  });

  return isLowEndMobile;
}

function App() {
  const [activeCategory, setActiveCategory] = useState<Category>('All');
  const [wishlist, setWishlist] = useState<number[]>([]);
  const [bag, setBag] = useState<Product[]>([]);
  const [isBagOpen, setIsBagOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const isLowEndMobile = useLowEndMobile();
  const enhancementsEnabled = prefersReducedMotion === false && !isLowEndMobile;
  const heroObjectRef = useRef<HTMLDivElement>(null);
  const heroObjectInView = useInView(heroObjectRef, { amount: .1 });

  const filteredProducts = useMemo(
    () => activeCategory === 'All' ? products : products.filter((product) => product.category === activeCategory),
    [activeCategory],
  );

  const toggleWishlist = (productId: number) => {
    setWishlist((current) => current.includes(productId)
      ? current.filter((id) => id !== productId)
      : [...current, productId]);
  };

  const addToBag = (product: Product) => {
    setBag((current) => current.some((item) => item.id === product.id) ? current : [...current, product]);
    setIsBagOpen(true);
  };

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  const bagTotal = bag.reduce((total, product) => total + product.price, 0);

  return (
    <div className="site-shell">
      <div className="utility-bar">
        <span>Complimentary shipping on orders over $150</span>
        <span className="utility-center">Streewise / New York — London — Dhaka</span>
        <span>EN <ChevronDown size={11} /></span>
      </div>

      <header className="site-header">
        <div className="header-left">
          <button className="mobile-menu-button" aria-label="Open menu" onClick={() => setIsMenuOpen(true)}>
            <Menu size={20} strokeWidth={1.5} />
          </button>

          <nav className="desktop-nav" aria-label="Main navigation">
            <button onClick={() => scrollTo('shop')}>Shop</button>
            <button onClick={() => scrollTo('story')}>Our story</button>
            <button onClick={() => scrollTo('journal')}>Journal</button>
          </nav>
        </div>

        {/* HEADER LOGO */}
        <a href="#top" className="brand-mark" aria-label="Streewise home">
          <img
            src="/streewise-logo.png"
            alt="STREEWISE"
            className="brand-logo-image"
          />
        </a>

        <div className="header-actions">
          <button aria-label="Search" onClick={() => setIsSearchOpen(true)}>
            <Search size={19} strokeWidth={1.5} />
            <span className="action-label">Search</span>
          </button>

          <button aria-label="Open shopping bag" className="bag-button" onClick={() => setIsBagOpen(true)}>
            <ShoppingBag size={19} strokeWidth={1.5} />
            <span className="action-label">Bag ({bag.length})</span>
                {bag.length > 0 && <span className="bag-count">{bag.length}</span>}
              </button>
        </div>
      </header>

      <main id="top">
        <section className="hero-section">
          <div className="hero-copy">
            <div ref={heroObjectRef} className="hero-3d-scene" aria-hidden="true">
              {enhancementsEnabled && (
                <Suspense fallback={null}>
                  <ThreeHeroObject active={heroObjectInView} />
                </Suspense>
              )}
            </div>

            <p className="eyebrow">Spring / Summer 2024 <span /></p>

            <h1>The new<br /><em>everyday.</em></h1>

            <p className="hero-description">
              A considered collection of modern essentials, made to move through the city and the spaces in between.
            </p>

            <div className="hero-actions">
              <button className="primary-button" onClick={() => scrollTo('shop')}>
                Shop the collection <ArrowRight size={16} strokeWidth={1.5} />
              </button>

              <button className="underlined-button" onClick={() => scrollTo('story')}>
                Discover Streewise <ArrowDownRight size={16} strokeWidth={1.5} />
              </button>
            </div>

            <div className="hero-details">
              <span>01</span>
              <span className="detail-rule" />
              <span>06</span>
              <span className="detail-caption">The spring edit</span>
            </div>
          </div>

          <TiltSurface
            className="hero-visual"
            deviceOrientation
            enabled={enhancementsEnabled}
            maxTilt={6}
          >
            <img src="https://images.pexels.com/photos/36327163/pexels-photo-36327163.jpeg?auto=compress&cs=tinysrgb&h=650&w=940" alt="Model wearing a modern black and white Streewise look" />

            <div className="hero-visual-top">
              <span>Campaign 01</span>
              <span>Look 01 / 06</span>
            </div>

            <div className="hero-visual-bottom">
              <span>Shot in Manhattan</span>
              <span>Scroll to explore <ArrowDownRight size={14} strokeWidth={1.5} /></span>
            </div>
          </TiltSurface>
        </section>

        <section className="brand-strip">
          <span>Quiet confidence</span>
          <i>✳</i>
          <span>Made for the in-between</span>
          <i>✳</i>
          <span>Quiet confidence</span>
          <i>✳</i>
          <span>Made for the in-between</span>
        </section>

        <RevealSection className="intro-section">
          <p className="section-kicker">A daily uniform, rethought</p>
          <h2>Designed with intention.<br /><em>Worn your way.</em></h2>
          <p className="intro-copy">
            We believe the best clothes do not ask for attention. They give you room to move, to change, and to be exactly where you are.
          </p>
        </RevealSection>

        <RevealSection className="shop-section" id="shop">
          <div className="section-heading">
            <div>
              <p className="section-kicker">The collection</p>
              <h2>Essentials / 01</h2>
            </div>
            <p className="section-intro">
              Six pieces. Infinite combinations. Everything you need for a life in motion.
            </p>
          </div>

          <div className="shop-toolbar">
            <div className="category-tabs" role="tablist" aria-label="Product categories">
              {categories.map((category) => (
                <button
                  key={category}
                  className={activeCategory === category ? 'active' : ''}
                  onClick={() => setActiveCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>

            <button className="sort-button">
              Featured <ChevronDown size={14} strokeWidth={1.5} />
            </button>
          </div>

          <div className="product-grid">
            {filteredProducts.map((product) => (
              <TiltSurface
                className="product-tilt"
                enabled={enhancementsEnabled}
                hoverScale={1.02}
                key={product.id}
                maxTilt={5}
              >
                <article className="product-card">
                <div className="product-image-wrap">
                  <img src={product.image} alt={product.name} className="product-image" />

                  {product.badge && <span className="product-badge">{product.badge}</span>}

                  <button
                    className={`wishlist-button ${wishlist.includes(product.id) ? 'liked' : ''}`}
                    aria-label={`${wishlist.includes(product.id) ? 'Remove' : 'Add'} ${product.name} ${wishlist.includes(product.id) ? 'from' : 'to'} wishlist`}
                    onClick={() => toggleWishlist(product.id)}
                  >
                    <Heart size={17} fill={wishlist.includes(product.id) ? 'currentColor' : 'none'} strokeWidth={1.5} />
                  </button>

                  <button className="quick-add" onClick={() => addToBag(product)}>
                    Add to bag <Plus size={15} strokeWidth={1.5} />
                  </button>
                </div>

                <div className="product-info">
                  <div>
                    <p className="product-number">0{product.id}</p>
                    <h3>{product.name}</h3>
                    <p className="product-color">{product.color}</p>
                  </div>

                  <strong>{formatPrice(product.price)}</strong>
                </div>
                </article>
              </TiltSurface>
            ))}
          </div>

          <div className="view-all-row">
            <span>{filteredProducts.length} products</span>
            <button className="underlined-button" onClick={() => setActiveCategory('All')}>
              View all pieces <ArrowRight size={16} strokeWidth={1.5} />
            </button>
          </div>
        </RevealSection>

        <RevealSection className="story-section" id="story">
          <div className="story-image-wrap">
            <img src="https://images.pexels.com/photos/27411295/pexels-photo-27411295.jpeg?auto=compress&cs=tinysrgb&h=650&w=940" alt="Model in a tailored neutral outfit against a modern building" />
            <span className="story-image-label">Streewise / Visual diary 04</span>
          </div>

          <div className="story-copy">
            <p className="section-kicker">Our point of view</p>
            <h2>Less noise.<br /><em>More you.</em></h2>
            <p>
              Streewise is a modern uniform for people who move differently. Thoughtful proportions, honest materials and a little edge — designed in New York, made for everywhere.
            </p>
            <button className="underlined-button">
              Read our story <ArrowRight size={16} strokeWidth={1.5} />
            </button>
            <span className="story-index">02 <i /> 04</span>
          </div>
        </RevealSection>

        <RevealSection className="journal-section" id="journal">
          <div className="section-heading journal-heading">
            <div>
              <p className="section-kicker">The journal</p>
              <h2>Notes on moving</h2>
            </div>

            <button className="underlined-button">
              Read all stories <ArrowRight size={16} strokeWidth={1.5} />
            </button>
          </div>

          <div className="journal-grid">
            <article>
              <div className="journal-image-wrap">
                <img src="https://images.pexels.com/photos/19114598/pexels-photo-19114598.jpeg?auto=compress&cs=tinysrgb&h=650&w=940" alt="Monochrome fashion portrait" />
                <span>01</span>
              </div>
              <p className="journal-meta">Field notes / 04.12.24</p>
              <h3>The art of being seen</h3>
            </article>

            <article>
              <div className="journal-image-wrap">
                <img src="https://images.pexels.com/photos/8499032/pexels-photo-8499032.jpeg?auto=compress&cs=tinysrgb&h=650&w=940" alt="Minimal studio fashion portrait" />
                <span>02</span>
              </div>
              <p className="journal-meta">Uniform study / 03.28.24</p>
              <h3>On the daily ritual</h3>
            </article>

            <article>
              <div className="journal-image-wrap">
                <img src="https://images.pexels.com/photos/30550128/pexels-photo-30550128.jpeg?auto=compress&cs=tinysrgb&h=650&w=940" alt="Soft white fabric detail" />
                <span>03</span>
              </div>
              <p className="journal-meta">Material study / 02.09.24</p>
              <h3>Good clothes, quietly made</h3>
            </article>
          </div>
        </RevealSection>

        <RevealSection className="newsletter-section">
          <div>
            <p className="section-kicker">The Streewise letter</p>
            <h2>Good things,<br /><em>occasionally.</em></h2>
          </div>

          <form className="newsletter-form" onSubmit={(event) => event.preventDefault()}>
            <label htmlFor="email">Email address</label>
            <div className="email-row">
              <input id="email" type="email" placeholder="you@example.com" required />
              <button aria-label="Subscribe">
                <ArrowRight size={19} strokeWidth={1.5} />
              </button>
            </div>
            <p>New releases, studio notes and 10% off your first order.</p>
          </form>
        </RevealSection>
      </main>

      <footer className="site-footer">
        <div className="footer-top">
          <div className="footer-intro">
            <p className="footer-kicker"><span /> The Streewise letter</p>
            <h2>The new<br /><em>everyday.</em></h2>
          </div>

          <form className="footer-signup" onSubmit={(event) => event.preventDefault()}>
            <label htmlFor="footer-email">Stay in the know</label>
            <div className="footer-email-row">
              <input id="footer-email" type="email" placeholder="Your email address" required />
              <button aria-label="Subscribe to the Streewise letter">
                <ArrowRight size={20} strokeWidth={1.5} />
              </button>
            </div>
            <p>New releases, studio notes and 10% off your first order.</p>
          </form>
        </div>

        <nav className="footer-links" aria-label="Footer navigation">
          <div>
            <p>Shop</p>
            <a href="#shop">All pieces</a>
            <a href="#shop">New arrivals</a>
            <a href="#shop">Accessories</a>
          </div>

          <div>
            <p>Company</p>
            <a href="#story">Our story</a>
            <a href="#journal">Journal</a>
            <a href="#top">Contact</a>
          </div>

          <div>
            <p>Support</p>
            <a href="#top">Shipping & returns</a>
            <a href="#top">Size guide</a>
            <a href="#top">FAQs</a>
          </div>

          <div>
            <p>Follow us</p>
            <a href="#top">Instagram</a>
            <a href="#top">Pinterest</a>
            <a href="#top">TikTok</a>
          </div>
        </nav>

        <a href="#top" className="footer-wordmark" aria-label="Streewise home">
          <img src="/streewise-logo.png" alt="STREEWISE" />
        </a>

        <div className="footer-bottom">
          <span>© 2024 Streewise Studio</span>
          <div className="footer-meta">
            <span>Visa / Mastercard / Apple Pay</span>
            <a href="#top">Privacy</a>
            <a href="#top">Terms</a>
          </div>
        </div>
      </footer>

      {/* MOBILE MENU */}
      {isMenuOpen && (
        <div className="overlay mobile-overlay" onClick={() => setIsMenuOpen(false)}>
          <aside className="mobile-menu" onClick={(event) => event.stopPropagation()}>
            <button
              className="close-button"
              onClick={() => setIsMenuOpen(false)}
              aria-label="Close menu"
            >
              <X size={21} strokeWidth={1.5} />
            </button>

            <img
              src="/streewise-logo.jpg"
              alt="STREEWISE"
              className="brand-logo-image"
            />

            <nav>
              <button onClick={() => scrollTo('shop')}>Shop <ArrowRight size={18} /></button>
              <button onClick={() => scrollTo('story')}>Our story <ArrowRight size={18} /></button>
              <button onClick={() => scrollTo('journal')}>Journal <ArrowRight size={18} /></button>
            </nav>
          </aside>
        </div>
      )}

      {/* SEARCH */}
      {isSearchOpen && (
        <div className="overlay search-overlay" onClick={() => setIsSearchOpen(false)}>
          <div className="search-modal" onClick={(event) => event.stopPropagation()}>
            <button
              className="close-button"
              onClick={() => setIsSearchOpen(false)}
              aria-label="Close search"
            >
              <X size={21} strokeWidth={1.5} />
            </button>

            <p className="section-kicker">Search Streewise</p>

            <div className="search-input-wrap">
              <Search size={19} strokeWidth={1.5} />
              <input autoFocus placeholder="Search the collection" />
            </div>

            <p className="search-hint">Try “jacket”, “new arrivals” or “studio”.</p>
          </div>
        </div>
      )}

      {/* SHOPPING BAG */}
      {isBagOpen && (
        <div className="overlay bag-overlay" onClick={() => setIsBagOpen(false)}>
          <aside className="bag-drawer" onClick={(event) => event.stopPropagation()}>
            <div className="drawer-header">
              <div>
                <p className="section-kicker">Your selection</p>
                <h2>Bag ({bag.length})</h2>
              </div>

              <button
                className="close-button"
                onClick={() => setIsBagOpen(false)}
                aria-label="Close shopping bag"
              >
                <X size={21} strokeWidth={1.5} />
              </button>
            </div>

            {bag.length === 0 ? (
              <div className="empty-bag">
                <ShoppingBag size={31} strokeWidth={1.2} />
                <p>Your bag is waiting for something good.</p>
                <button
                  className="underlined-button"
                  onClick={() => {
                    setIsBagOpen(false);
                    scrollTo('shop');
                  }}
                >
                  Start shopping <ArrowRight size={16} />
                </button>
              </div>
            ) : (
              <>
                <div className="bag-items">
                  {bag.map((product) => (
                    <div className="bag-item" key={product.id}>
                      <img src={product.image} alt={product.name} />

                      <div>
                        <h3>{product.name}</h3>
                        <p>{product.color}</p>
                        <strong>{formatPrice(product.price)}</strong>
                      </div>

                      <button
                        aria-label={`Remove ${product.name}`}
                        onClick={() => setBag((current) => current.filter((item) => item.id !== product.id))}
                      >
                        <X size={15} />
                      </button>
                    </div>
                  ))}
                </div>

                <div className="bag-summary">
                  <div>
                    <span>Subtotal</span>
                    <strong>{formatPrice(bagTotal)}</strong>
                  </div>

                  <p>Shipping and taxes calculated at checkout.</p>

                  <button className="checkout-button">
                    Checkout <ArrowRight size={16} />
                  </button>
                </div>
              </>
            )}
          </aside>
        </div>
      )}
    </div>
  );
}

export default App;