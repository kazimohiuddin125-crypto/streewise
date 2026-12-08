import { useState } from 'react';
import { ChevronDown, Instagram } from 'lucide-react';
import { Accordion } from '@/components/StorefrontPrimitives';

const LINK_COLUMNS = [
  { id: 'shop', label: 'Shop', links: ['All pieces', 'New arrivals', 'Outerwear', 'Trousers'] },
  { id: 'company', label: 'Company', links: ['Our story', 'Journal', 'Careers', 'Contact'] },
  { id: 'support', label: 'Support', links: ['Shipping & returns', 'Size guide', 'FAQs', 'Store locator'] },
  { id: 'follow', label: 'Follow us', links: ['Instagram', 'TikTok', 'Facebook', 'WhatsApp'] },
] as const;

const CURRENCIES = ['BDT ৳', 'USD $', 'EUR €', 'GBP £'];

export function Footer() {
  const [currency, setCurrency] = useState('BDT ৳');
  const [isCurrencyOpen, setIsCurrencyOpen] = useState(false);

  return (
    <footer className="site-footer">
      <div className="footer-top">
        <div className="footer-intro">
          <p className="footer-kicker"><span /> Streetwise</p>
          <h2>The new<br /><em>everyday.</em></h2>
        </div>

        <div className="footer-logo-panel">
          <img alt="Streetwise" src="/streewise-logo.png" />
        </div>
      </div>

      <nav aria-label="Footer navigation" className="footer-links">
        {LINK_COLUMNS.map((column) => (
          <div className="footer-column" key={column.id}>
            <Accordion label={column.label}>
              <div className="footer-column-links">
                {column.links.map((link) => (
                  <a href="#top" key={link}>{link}</a>
                ))}
              </div>
            </Accordion>
          </div>
        ))}
      </nav>

      <div className="footer-social">
        <span>Follow the studio</span>
        <div className="footer-social-icons">
          <a aria-label="Instagram" href="https://instagram.com" onClick={(event) => event.preventDefault()}>
            <Instagram size={17} strokeWidth={1.5} />
          </a>
          <a aria-label="TikTok" href="https://tiktok.com" onClick={(event) => event.preventDefault()}>
            <svg fill="currentColor" height="17" viewBox="0 0 24 24" width="17"><path d="M19.6 6.9a5.7 5.7 0 0 1-3.4-2.6 5.7 5.7 0 0 1-.7-2.3h-3.1v12.6a2.7 2.7 0 1 1-1.9-2.6V8.8a5.9 5.9 0 1 0 5 5.8V9.5a8.8 8.8 0 0 0 4.4 1.2V7.6c-.1 0-.2 0-.3-.1z" /></svg>
          </a>
          <a aria-label="Facebook" href="https://facebook.com" onClick={(event) => event.preventDefault()}>
            <svg fill="currentColor" height="17" viewBox="0 0 24 24" width="17"><path d="M13.5 21v-7h2.4l.4-3h-2.8V9.1c0-.9.3-1.5 1.6-1.5h1.3V4.9c-.3 0-1.1-.1-2.1-.1-2.1 0-3.6 1.3-3.6 3.7V11H8.3v3h2.4v7h2.8z" /></svg>
          </a>
          <a aria-label="WhatsApp" href="https://wa.me/880" onClick={(event) => event.preventDefault()}>
            <svg fill="currentColor" height="17" viewBox="0 0 24 24" width="17"><path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3zm5 12.6c-.2.6-1.2 1.1-1.7 1.2-.4 0-1 .1-1.7-.1a11.6 11.6 0 0 1-3.4-2 10.4 10.4 0 0 1-2.1-2.9A3.1 3.1 0 0 1 7.5 9c0-.5.3-1 .6-1.3.2-.2.4-.3.6-.3h.5c.2 0 .4 0 .5.4l.8 1.8c0 .2.1.3 0 .5l-.4.6c-.1.1-.2.3-.1.5.3.6 1.5 2.1 3 2.7.2.1.4.1.5-.1l.6-.7c.2-.2.3-.2.5-.1l1.7.8c.2.1.4.2.4.3a1.6 1.6 0 0 1-.1 1z" /></svg>
          </a>
        </div>
      </div>

      <span className="footer-giant" aria-hidden="true">Streetwise</span>

      <div className="footer-bottom">
        <span>© 2024 Streetwise Studio</span>

        <div className="footer-meta">
          <div className="currency-picker">
            <button
              aria-expanded={isCurrencyOpen}
              aria-haspopup="listbox"
              onClick={() => setIsCurrencyOpen((current) => !current)}
            >
              {currency} <ChevronDown size={12} />
            </button>
            {isCurrencyOpen && (
              <div className="currency-options" role="listbox">
                {CURRENCIES.map((option) => (
                  <button
                    aria-selected={currency === option}
                    key={option}
                    onClick={() => { setCurrency(option); setIsCurrencyOpen(false); }}
                    role="option"
                  >
                    {option}
                  </button>
                ))}
              </div>
            )}
          </div>
          <a href="#top">Privacy Policy</a>
          <a href="#top">Terms</a>
        </div>
      </div>
    </footer>
  );
}
