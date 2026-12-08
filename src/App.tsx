import { useEffect, useMemo, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import {
  ArrowDownRight,
  ArrowRight,
  ChevronDown,
  CircleHelp,
  Heart,
  Home,
  LayoutGrid,
  MapPin,
  Menu,
  Search,
  ShoppingBag,
  UserRound,
  X,
} from 'lucide-react';
import { RevealSection, TiltSurface } from '@/components/InteractiveMotion';
import { Accordion, Button, Drawer, ProductCard, SectionHeading } from '@/components/StorefrontPrimitives';
import { categories, formatPrice, products, type CartItem, type Category, type Product } from '@/data/products';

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
  const [activeTab, setActiveTab] = useState<'home' | 'shop' | 'saved'>('home');
  const [wishlist, setWishlist] = useState<number[]>([]);
  const [bag, setBag] = useState<CartItem[]>([]);
  const [isBagOpen, setIsBagOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isShopMenuOpen, setIsShopMenuOpen] = useState(false);
  const [isHeaderScrolled, setIsHeaderScrolled] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const prefersReducedMotion = useReducedMotion();
  const isLowEndMobile = useLowEndMobile();
  const enhancementsEnabled = prefersReducedMotion === false && !isLowEndMobile;

  const filteredProducts = useMemo(() => {
    const base = activeCategory === 'All' ? products : products.filter((product) => product.category === activeCategory);
    return activeTab === 'saved' ? base.filter((product) => wishlist.includes(product.id)) : base;
  }, [activeCategory, activeTab, wishlist]);
  const searchResults = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();
    if (!normalizedQuery) {
      return products.slice(0, 4);
    }

    return products.filter((product) => `${product.name} ${product.category} ${product.color}`.toLowerCase().includes(normalizedQuery)).slice(0, 4);
  }, [searchQuery]);
  const bagCount = bag.reduce((total, item) => total + item.quantity, 0);
  const bagTotal = bag.reduce((total, item) => total + item.price * item.quantity, 0);
  const shippingProgress = Math.min((bagTotal / 150) * 100, 100);

  useEffect(() => {
    const handleScroll = (): void => setIsHeaderScrolled(window.scrollY > 12);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!isMenuOpen && !isSearchOpen && !isBagOpen) {
      return undefined;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.key !== 'Escape') {
        return;
      }

      setIsMenuOpen(false);
      setIsSearchOpen(false);
      setIsBagOpen(false);
      setIsShopMenuOpen(false);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isBagOpen, isMenuOpen, isSearchOpen]);

  const toggleWishlist = (productId: number) => {
    setWishlist((current) => current.includes(productId)
      ? current.filter((id) => id !== productId)
      : [...current, productId]);
  };

  const addToBag = (product: Product) => {
    setBag((current) => current.some((item) => item.id === product.id)
      ? current.map((item) => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item)
      : [...current, { ...product, quantity: 1 }]);
    setIsBagOpen(true);
  };

  const updateQuantity = (productId: number, change: number): void => {
    setBag((current) => current
      .map((item) => item.id === productId ? { ...item, quantity: item.quantity + change } : item)
      .filter((item) => item.quantity > 0));
  };

  const removeFromBag = (productId: number): void => {
    setBag((current) => current.filter((item) => item.id !== productId));
  };

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  const selectCategory = (category: Category) => {
    setActiveCategory(category);
    if (activeTab === 'saved') {
      setActiveTab('shop');
    }
  };

  return (
    <div className="site-shell">
      <div className="utility-bar">
        <span> </span>
        <span className="utility-center">Streetwise</span>
        <span>EN <ChevronDown size={11} /></span>
      </div>

      <header
        className={`site-header ${isHeaderScrolled ? 'is-scrolled' : ''}`}
        onMouseLeave={() => setIsShopMenuOpen(false)}
      >
        <div className="header-left">
          <button className="mobile-menu-button" aria-label="Open menu" onClick={() => setIsMenuOpen(true)}>
            <Menu size={20} strokeWidth={1.5} />
          </button>

          <nav className="desktop-nav" aria-label="Main navigation">
            <div className="shop-nav-item" onMouseEnter={() => setIsShopMenuOpen(true)}>
              <button onClick={() => scrollTo('shop')}>Shop <ChevronDown size={12} strokeWidth={1.5} /></button>
              {isShopMenuOpen && (
                <div className="mega-menu" onMouseEnter={() => setIsShopMenuOpen(true)}>
                  <div className="mega-menu-links">
                    <div>
                      <p>Collections</p>
                      <a href="#shop" onClick={() => setIsShopMenuOpen(false)}>All pieces</a>
                      <a href="#shop" onClick={() => setIsShopMenuOpen(false)}>New arrivals</a>
                      <a href="#shop" onClick={() => setIsShopMenuOpen(false)}>Everyday layers</a>
                    </div>
                    <div>
                      <p>Shop by category</p>
                      <a href="#shop" onClick={() => selectCategory('Outerwear')}>Outerwear</a>
                      <a href="#shop" onClick={() => selectCategory('Tops')}>Tops</a>
                      <a href="#shop" onClick={() => selectCategory('Accessories')}>Accessories</a>
                    </div>
                    <div>
                      <p>Need to know</p>
                      <a href="#top">Size guide</a>
                      <a href="#top">Shipping & returns</a>
                      <a href="#top">Contact us</a>
                    </div>
                  </div>
                  <div className="mega-menu-cards">
                    <a href="#shop" className="mega-menu-card">
                      <img src={products[0].image} alt="New season outerwear" />
                      <span>New in <ArrowRight size={14} /></span>
                    </a>
                    <a href="#shop" className="mega-menu-card">
                      <img src={products[3].image} alt="Tailored Streetwise pieces" />
                      <span>Best sellers <ArrowRight size={14} /></span>
                    </a>
                  </div>
                </div>
              )}
            </div>
            <button onClick={() => scrollTo('story')}>Our story</button>
            <button onClick={() => scrollTo('journal')}>Journal</button>
          </nav>
        </div>

        {/* HEADER LOGO */}
        <a href="#top" className="brand-mark" aria-label="Streetwise home">
          <img
            src="/streewise-logo.png"
            alt="STREETWISE"
            className="brand-logo-image"
          />
        </a>

        <div className="header-actions">
          <button aria-label="Search" onClick={() => { setSearchQuery(''); setIsSearchOpen(true); }}>
            <Search size={19} strokeWidth={1.5} />
            <span className="action-label">Search</span>
          </button>

          <button aria-label="Open shopping bag" className="bag-button" onClick={() => setIsBagOpen(true)}>
            <ShoppingBag size={19} strokeWidth={1.5} />
            <span className="action-label">Bag ({bagCount})</span>
            {bagCount > 0 && <span className="bag-count">{bagCount}</span>}
          </button>
        </div>
      </header>

      <main id="top">
        <section className="hero-section">
          <div className="hero-copy">
            <p className="eyebrow"> <span /></p>

            <h1>The new<br /><em>everyday.</em></h1>

            <p className="hero-description">
              A considered collection of modern essentials, made to move through the city and the spaces in between.
            </p>

            <div className="hero-actions">
              <Button className="primary-button" onClick={() => scrollTo('shop')}>
                Shop the collection <ArrowRight size={16} strokeWidth={1.5} />
              </Button>

              <button className="underlined-button" onClick={() => scrollTo('story')}>
                Discover Streetwise <ArrowDownRight size={16} strokeWidth={1.5} />
              </button>
            </div>

            <div className="hero-details">
              <span>01</span>
              <span className="detail-rule" />
              <span>06</span>
              <span className="detail-caption"></span>
            </div>
          </div>

          <TiltSurface
            className="hero-visual"
            deviceOrientation
            enabled={enhancementsEnabled}
            maxTilt={6}
          >
            <img src="https://images.pexels.com/photos/36327163/pexels-photo-36327163.jpeg?auto=compress&cs=tinysrgb&h=650&w=940" alt="Model wearing a modern black and white Streetwise look" />

            <div className="hero-visual-top">
              <span>Campaign </span>
              <span>Look </span>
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
          <SectionHeading
            description="Six pieces. Infinite combinations. Everything you need for a life in motion."
            eyebrow="The collection"
            title={activeTab === 'saved' ? 'Saved / 01' : 'Essentials / 01'}
          />

          <div className="shop-toolbar">
            <div className="category-tabs" role="tablist" aria-label="Product categories">
              {categories.map((category) => (
                <button
                  key={category}
                  className={activeCategory === category ? 'active' : ''}
                  onClick={() => selectCategory(category)}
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
              <ProductCard
                enabled={enhancementsEnabled}
                isWishlisted={wishlist.includes(product.id)}
                key={product.id}
                onAddToBag={addToBag}
                onToggleWishlist={toggleWishlist}
                product={product}
              />
            ))}
          </div>

          {activeTab === 'saved' && filteredProducts.length === 0 && (
            <p className="saved-empty">No saved pieces yet. Tap the heart on any product to save it.</p>
          )}

          <div className="view-all-row">
            <span>{filteredProducts.length} products</span>
            <button
              className="underlined-button"
              onClick={() => { setActiveCategory('All'); setActiveTab('shop'); }}
            >
              View all pieces <ArrowRight size={16} strokeWidth={1.5} />
            </button>
          </div>
        </RevealSection>

        <RevealSection className="story-section" id="story">
          <div className="story-image-wrap">
            <img src="https://images.pexels.com/photos/27411295/pexels-photo-27411295.jpeg?auto=compress&cs=tinysrgb&h=650&w=940" alt="Model in a tailored neutral outfit against a modern building" />
            <span className="story-image-label">Streetwise / Visual diary 04</span>
          </div>

          <div className="story-copy">
            <p className="section-kicker">Our point of view</p>
            <h2>Less noise.<br /><em>More you.</em></h2>
            <p>
              Streetwise is a modern uniform for people who move differently. Thoughtful proportions, honest materials and a little edge — designed in New York, made for everywhere.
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
            <p className="section-kicker">The Streetwise letter</p>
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
            <p className="footer-kicker"><span /> The Streetwise letter</p>
            <h2>The new<br /><em>everyday.</em></h2>
          </div>

          <form className="footer-signup" onSubmit={(event) => event.preventDefault()}>
            <label htmlFor="footer-email">Stay in the know</label>
            <div className="footer-email-row">
              <input id="footer-email" type="email" placeholder="Your email address" required />
              <button aria-label="Subscribe to the Streetwise letter">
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

        <a href="#top" className="footer-wordmark" aria-label="Streetwise home">
          <img src="/streewise-logo.png" alt="STREETWISE" />
        </a>

        <div className="footer-bottom">
          <span>© 2024 Streetwise Studio</span>
          <div className="footer-meta">
            <span>Visa / Mastercard / Apple Pay</span>
            <a href="#top">Privacy</a>
            <a href="#top">Terms</a>
          </div>
        </div>
      </footer>

      {isMenuOpen && (
        <div className="overlay mobile-overlay" onClick={() => setIsMenuOpen(false)}>
          <aside className="mobile-menu" onClick={(event) => event.stopPropagation()}>
            <div className="mobile-menu-top">
              <img src="/streewise-logo.png" alt="STREETWISE" className="mobile-menu-logo" />
              <button className="icon-button" onClick={() => setIsMenuOpen(false)} aria-label="Close menu">
                <X size={20} strokeWidth={1.5} />
              </button>
            </div>

            <nav className="mobile-menu-nav" aria-label="Mobile navigation">
              <Accordion label="Collections">
                <div className="mobile-submenu">
                  <a href="#shop" onClick={() => { selectCategory('All'); setIsMenuOpen(false); }}>All pieces</a>
                  <a href="#shop" onClick={() => { selectCategory('Outerwear'); setIsMenuOpen(false); }}>Outerwear</a>
                  <a href="#shop" onClick={() => { selectCategory('Tops'); setIsMenuOpen(false); }}>Tops</a>
                  <a href="#shop" onClick={() => { selectCategory('Accessories'); setIsMenuOpen(false); }}>Accessories</a>
                </div>
              </Accordion>
              <a className="mobile-sale-link" href="#shop" onClick={() => { selectCategory('All'); setIsMenuOpen(false); }}>
                <span>Sale</span><ArrowRight size={18} strokeWidth={1.5} />
              </a>
            </nav>

            <div className="mobile-menu-tiles">
              <a href="#shop" className="mobile-menu-tile" onClick={() => setIsMenuOpen(false)}>
                <img src={products[0].image} alt="New season outerwear" />
                <span>New in <ArrowRight size={14} /></span>
              </a>
              <a href="#shop" className="mobile-menu-tile" onClick={() => setIsMenuOpen(false)}>
                <img src={products[3].image} alt="Streetwise best sellers" />
                <span>Best seller <ArrowRight size={14} /></span>
              </a>
            </div>

            <div className="mobile-menu-secondary">
              <a href="#top" onClick={() => setIsMenuOpen(false)}><UserRound size={17} /> Account / Sign in</a>
              <a href="#top" onClick={() => setIsMenuOpen(false)}><Heart size={17} /> Wishlist {wishlist.length > 0 && <span>({wishlist.length})</span>}</a>
              <a href="#top" onClick={() => setIsMenuOpen(false)}><CircleHelp size={17} /> Help & FAQs</a>
              <a href="#top" onClick={() => setIsMenuOpen(false)}><MapPin size={17} /> Store locator</a>
              <a href="#top" onClick={() => setIsMenuOpen(false)}><ArrowRight size={17} /> Contact</a>
            </div>
          </aside>
        </div>
      )}

      {isSearchOpen && (
        <div className="overlay search-overlay" onClick={() => setIsSearchOpen(false)}>
          <div className="search-modal" onClick={(event) => event.stopPropagation()}>
            <button className="icon-button search-close" onClick={() => setIsSearchOpen(false)} aria-label="Close search">
              <X size={20} strokeWidth={1.5} />
            </button>
            <p className="section-kicker">Search Streetwise</p>
            <div className="search-input-wrap">
              <Search size={22} strokeWidth={1.5} />
              <input
                autoFocus
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Search the collection"
              />
            </div>
            <div className="popular-searches">
              <span>Popular</span>
              {['Jackets', 'New arrivals', 'Everyday layers'].map((term) => (
                <button key={term} onClick={() => setSearchQuery(term)}>{term}</button>
              ))}
            </div>
            <div className="search-results">
              <div className="search-results-heading">
                <span>{searchQuery ? 'Matches' : 'Explore the collection'}</span>
                <span>{searchResults.length} pieces</span>
              </div>
              {searchResults.length > 0 ? searchResults.map((product) => (
                <a href="#shop" className="search-result" key={product.id} onClick={() => setIsSearchOpen(false)}>
                  <img src={product.image} alt={product.name} />
                  <span><strong>{product.name}</strong><small>{product.category} / {formatPrice(product.price)}</small></span>
                  <ArrowRight size={16} strokeWidth={1.5} />
                </a>
              )) : <p className="search-empty">No pieces matched that search.</p>}
            </div>
          </div>
        </div>
      )}

      <Drawer eyebrow="Your selection" onClose={() => setIsBagOpen(false)} open={isBagOpen} title={`Bag (${bagCount})`} className="bag-drawer">
        {bag.length === 0 ? (
          <div className="empty-bag">
            <ShoppingBag size={31} strokeWidth={1.2} />
            <p>Your bag is waiting for something good.</p>
            <button className="underlined-button" onClick={() => { setIsBagOpen(false); scrollTo('shop'); }}>
              Start shopping <ArrowRight size={16} />
            </button>
          </div>
        ) : (
          <>
            <div className="bag-items">
              {bag.map((item) => (
                <div className="bag-item" key={item.id}>
                  <img src={item.image} alt={item.name} />
                  <div className="bag-item-info">
                    <h3>{item.name}</h3>
                    <p>{item.color}</p>
                    <strong>{formatPrice(item.price * item.quantity)}</strong>
                    <div className="quantity-stepper" aria-label={`Quantity for ${item.name}`}>
                      <button onClick={() => updateQuantity(item.id, -1)} aria-label={`Decrease ${item.name} quantity`}>−</button>
                      <span>{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, 1)} aria-label={`Increase ${item.name} quantity`}>+</button>
                    </div>
                  </div>
                  <button className="bag-remove" aria-label={`Remove ${item.name}`} onClick={() => removeFromBag(item.id)}>
                    <X size={15} />
                  </button>
                </div>
              ))}
            </div>
            <div className="bag-summary">
              <div className="shipping-progress-copy">
                <span>{shippingProgress >= 100 ? 'You unlocked complimentary shipping' : `Add ${formatPrice(Math.max(150 - bagTotal, 0))} for complimentary shipping`}</span>
                <strong>{Math.round(shippingProgress)}%</strong>
              </div>
              <div className="shipping-progress"><span style={{ width: `${shippingProgress}%` }} /></div>
              <div className="bag-total-row"><span>Subtotal</span><strong>{formatPrice(bagTotal)}</strong></div>
              <p>Shipping and taxes calculated at checkout.</p>
              <Button className="checkout-button">Checkout <ArrowRight size={16} /></Button>
            </div>
          </>
        )}
      </Drawer>

      {/* FLOATING BOTTOM TAB BAR (mobile only) */}
      <nav className="mobile-tabbar" aria-label="Quick navigation">
        <button
          className={activeTab === 'home' ? 'active' : ''}
          onClick={() => { setActiveTab('home'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
        >
          <Home size={20} strokeWidth={1.5} />
          <span>Home</span>
        </button>

        <button
          className={activeTab === 'shop' ? 'active' : ''}
          onClick={() => { setActiveTab('shop'); setActiveCategory('All'); scrollTo('shop'); }}
        >
          <LayoutGrid size={20} strokeWidth={1.5} />
          <span>Shop</span>
        </button>

        <button
          className={activeTab === 'saved' ? 'active' : ''}
          onClick={() => { setActiveTab('saved'); setActiveCategory('All'); scrollTo('shop'); }}
        >
          <Heart size={20} strokeWidth={1.5} />
          <span>Saved{wishlist.length > 0 ? ` (${wishlist.length})` : ''}</span>
        </button>

        <button onClick={() => setIsBagOpen(true)}>
          <ShoppingBag size={20} strokeWidth={1.5} />
          <span>Bag{bagCount > 0 ? ` (${bagCount})` : ''}</span>
        </button>
      </nav>
    </div>
  );
}

export default App;