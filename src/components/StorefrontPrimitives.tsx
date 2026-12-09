import { ChevronDown, Eye, Heart, Plus, X } from 'lucide-react';
import { useEffect, useState, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { TiltSurface } from '@/components/InteractiveMotion';
import { discountPercent, type Product } from '@/data/products';

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  variant?: 'primary' | 'secondary';
};

export function Button({ children, className = '', variant = 'primary', ...props }: ButtonProps) {
  return (
    <button className={`button button-${variant} ${className}`.trim()} {...props}>
      {children}
    </button>
  );
}

type SectionHeadingProps = {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  className?: string;
};

export function SectionHeading({ eyebrow, title, description, className = '' }: SectionHeadingProps) {
  return (
    <div className={`section-heading ${className}`.trim()}>
      <div>
        <p className="section-kicker">{eyebrow}</p>
        <h2>{title}</h2>
      </div>
      {description && <p className="section-intro">{description}</p>}
    </div>
  );
}

export function Badge({ children, tone = 'default' }: { children: ReactNode; tone?: 'default' | 'sale' }) {
  return <span className={`badge badge-${tone}`}>{children}</span>;
}

type AccordionProps = {
  children: ReactNode;
  label: string;
  defaultOpen?: boolean;
};

export function Accordion({ children, label, defaultOpen = false }: AccordionProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className={`accordion ${isOpen ? 'is-open' : ''}`}>
      <button className="accordion-trigger" onClick={() => setIsOpen((current) => !current)} aria-expanded={isOpen}>
        <span>{label}</span>
        <ChevronDown size={17} strokeWidth={1.5} />
      </button>
      <div className="accordion-content" aria-hidden={!isOpen}>
        {children}
      </div>
    </div>
  );
}

type DrawerProps = {
  children: ReactNode;
  eyebrow?: string;
  onClose: () => void;
  open: boolean;
  title: string;
  className?: string;
};

export function Drawer({ children, className = '', eyebrow, onClose, open, title }: DrawerProps) {
  useEffect(() => {
    if (!open) {
      return undefined;
    }

    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose, open]);

  if (!open) {
    return null;
  }

  return (
    <div className="drawer-overlay" onClick={onClose}>
      <aside className={`drawer-panel ${className}`.trim()} onClick={(event) => event.stopPropagation()}>
        <div className="drawer-heading">
          <div>
            {eyebrow && <p className="section-kicker">{eyebrow}</p>}
            <h2>{title}</h2>
          </div>
          <button className="icon-button" onClick={onClose} aria-label={`Close ${title}`}>
            <X size={20} strokeWidth={1.5} />
          </button>
        </div>
        {children}
      </aside>
    </div>
  );
}

export function ProductCardSkeleton() {
  return (
    <div className="product-card product-card-skeleton" aria-hidden="true">
      <div className="product-image-wrap skeleton-shimmer" />
      <div className="product-info">
        <div className="skeleton-line" style={{ width: '62%' }} />
        <div className="skeleton-line" style={{ width: '28%' }} />
      </div>
    </div>
  );
}

type ProductCardProps = {
  enabled: boolean;
  isWishlisted: boolean;
  onAddToBag: (product: Product, size?: string) => void;
  onQuickView?: (productId: number) => void;
  onToggleWishlist: (productId: number) => void;
  product: Product;
};

export function ProductCard({ enabled, isWishlisted, onAddToBag, onQuickView, onToggleWishlist, product }: ProductCardProps) {
  const [selectedSwatch, setSelectedSwatch] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isSizePickerOpen, setIsSizePickerOpen] = useState(false);

  const discount = discountPercent(product);
  const activeImage = product.swatches[selectedSwatch]?.image ?? product.image;
  const displayImage = isHovered && product.hoverImage ? product.hoverImage : activeImage;

  return (
    <TiltSurface
      className="product-tilt"
      enabled={enabled}
      hoverScale={1.02}
      maxTilt={5}
    >
      <article
        className="product-card"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => { setIsHovered(false); setIsSizePickerOpen(false); }}
      >
        <div className="product-image-wrap">
          <img src={displayImage} alt={product.name} className="product-image" loading="lazy" />

          {discount ? (
            <Badge tone="sale">−{discount}%</Badge>
          ) : product.badge ? (
            <Badge>{product.badge}</Badge>
          ) : null}

          <button
            aria-label={`${isWishlisted ? 'Remove' : 'Add'} ${product.name} ${isWishlisted ? 'from' : 'to'} wishlist`}
            className={`wishlist-button ${isWishlisted ? 'liked' : ''}`}
            onClick={() => onToggleWishlist(product.id)}
          >
            <Heart fill={isWishlisted ? 'currentColor' : 'none'} size={17} strokeWidth={1.5} />
          </button>

          {onQuickView && (
            <button
              aria-label={`Quick view ${product.name}`}
              className="quick-view-button"
              onClick={() => onQuickView(product.id)}
            >
              <Eye size={16} strokeWidth={1.5} />
            </button>
          )}

          {isSizePickerOpen ? (
            <div className="size-picker">
              <div className="size-picker-options">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => {
                      onAddToBag(product, size);
                      setIsSizePickerOpen(false);
                    }}
                  >
                    {size}
                  </button>
                ))}
              </div>
              <button aria-label="Cancel" className="size-picker-cancel" onClick={() => setIsSizePickerOpen(false)}>
                <X size={14} />
              </button>
            </div>
          ) : (
            <button className="quick-add" onClick={() => setIsSizePickerOpen(true)}>
              Add to bag <Plus size={15} strokeWidth={1.5} />
            </button>
          )}
        </div>

        <div className="product-info">
          <div>
            <p className="product-number">0{product.id}</p>
            <h3>{product.name}</h3>
            <p className="product-color">{product.swatches[selectedSwatch]?.name ?? product.color}</p>

            {product.swatches.length > 1 && (
              <div className="swatch-row">
                {product.swatches.map((swatchOption, index) => (
                  <button
                    aria-label={`Colour ${swatchOption.name}`}
                    className={`swatch ${index === selectedSwatch ? 'is-active' : ''}`}
                    key={swatchOption.name}
                    onClick={() => setSelectedSwatch(index)}
                    style={{ background: swatchOption.hex }}
                  />
                ))}
              </div>
            )}
          </div>

          <strong className="product-price">
            {product.compareAtPrice && (
              <s>{product.compareAtPrice.toFixed(0)}</s>
            )}
            ${product.price.toFixed(2)}
          </strong>
        </div>
      </article>
    </TiltSurface>
  );
}
