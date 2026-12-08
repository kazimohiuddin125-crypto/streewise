import { ChevronDown, Heart, Plus, X } from 'lucide-react';
import { useState, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { TiltSurface } from '@/components/InteractiveMotion';
import type { Product } from '@/data/products';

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

type ProductCardProps = {
  enabled: boolean;
  isWishlisted: boolean;
  onAddToBag: (product: Product) => void;
  onToggleWishlist: (productId: number) => void;
  product: Product;
};

export function ProductCard({ enabled, isWishlisted, onAddToBag, onToggleWishlist, product }: ProductCardProps) {
  return (
    <TiltSurface className="product-tilt" enabled={enabled} hoverScale={1.02} maxTilt={5}>
      <article className="product-card">
        <div className="product-image-wrap">
          <img src={product.image} alt={product.name} className="product-image" />
          {product.badge && <Badge>{product.badge}</Badge>}
          <button
            className={`wishlist-button ${isWishlisted ? 'liked' : ''}`}
            aria-label={`${isWishlisted ? 'Remove' : 'Add'} ${product.name} ${isWishlisted ? 'from' : 'to'} wishlist`}
            onClick={() => onToggleWishlist(product.id)}
          >
            <Heart size={17} fill={isWishlisted ? 'currentColor' : 'none'} strokeWidth={1.5} />
          </button>
          <button className="quick-add" onClick={() => onAddToBag(product)}>
            Add to bag <Plus size={15} strokeWidth={1.5} />
          </button>
        </div>
        <div className="product-info">
          <div>
            <p className="product-number">0{product.id}</p>
            <h3>{product.name}</h3>
            <p className="product-color">{product.color}</p>
          </div>
          <strong>${product.price.toFixed(2)}</strong>
        </div>
      </article>
    </TiltSurface>
  );
}
