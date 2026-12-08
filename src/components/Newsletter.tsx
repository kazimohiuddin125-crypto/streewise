import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { Reveal } from '@/components/Sections';

const PAYMENT_CHIPS = ['Cash on delivery', 'bKash', 'Visa', 'Mastercard'];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function Newsletter() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'error' | 'success'>('idle');

  const submit = (event: React.FormEvent): void => {
    event.preventDefault();
    setStatus(EMAIL_PATTERN.test(email.trim()) ? 'success' : 'error');
  };

  return (
    <section className="newsletter-dark">
      <Reveal className="newsletter-dark-inner">
        <div>
          <p className="footer-kicker"><span /> The Streetwise letter</p>
          <h2>Stay in<br /><em>the loop.</em></h2>
        </div>

        <div className="newsletter-dark-form-wrap">
          {status === 'success' ? (
            <div className="newsletter-success" role="status">
              <Check size={18} strokeWidth={1.5} />
              You're on the list. Watch your inbox for studio notes and early access.
            </div>
          ) : (
            <form className="newsletter-dark-form" noValidate onSubmit={submit}>
              <label htmlFor="newsletter-email">Email address</label>
              <div className={`newsletter-dark-row ${status === 'error' ? 'has-error' : ''}`}>
                <input
                  autoComplete="email"
                  id="newsletter-email"
                  onChange={(event) => { setEmail(event.target.value); setStatus('idle'); }}
                  placeholder="you@example.com"
                  type="email"
                  value={email}
                />
                <button aria-label="Subscribe" type="submit">
                  <ArrowRight size={20} strokeWidth={1.5} />
                </button>
              </div>
              {status === 'error' && (
                <p className="newsletter-error" role="alert">Please enter a valid email address.</p>
              )}
              <p>New releases, studio notes and 10% off your first order.</p>
            </form>
          )}

          <div className="payment-chips">
            {PAYMENT_CHIPS.map((chip) => (
              <span className="payment-chip" key={chip}>{chip}</span>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
