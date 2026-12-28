import { useEffect, useState } from 'react';
import { Check, Copy, Mail, Phone, Send, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

interface ContactModalProps {
  open: boolean;
  onClose: () => void;
  onNotify: (message: string) => void;
}

export function ContactModal({ open, onClose, onNotify }: ContactModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const copyValue = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      onNotify(field === 'email' ? 'Email copied to clipboard' : 'Phone number copied to clipboard');
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      onNotify(`Copy manually: ${value}`);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    const subject = encodeURIComponent(`Opportunity / Collaboration from ${name.trim()}`);
    const body = encodeURIComponent(
      `Hi Premanand,\n\n${message.trim()}\n\nBest regards,\n${name.trim()}\n${email.trim()}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
    onNotify('Opening your email client with your message');
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setName('');
    setEmail('');
    setMessage('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-zinc-950/45 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
      onClick={handleResetAndClose}
    >
      <div
        className="w-full max-w-lg rounded-3xl bg-white/95 backdrop-blur-2xl border border-white shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="gold-ring p-[2px] rounded-t-3xl">
          <div className="bg-white/95 rounded-t-[22px] px-6 py-5 flex items-start justify-between gap-4">
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-wide text-gold-deep">
                Immediate Joiner • {PROFILE.fullLocation}
              </p>
              <h3 id="contact-modal-title" className="font-headline font-extrabold text-xl text-ink mt-1">
                Hire or message Premanand
              </h3>
            </div>
            <button
              type="button"
              onClick={handleResetAndClose}
              aria-label="Close contact dialog"
              className="w-9 h-9 rounded-xl bg-surface-gold hover:bg-surface-orange text-ink flex items-center justify-center transition-colors cursor-pointer shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="p-6 space-y-5">
          {/* Quick Copy Details */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => copyValue(PROFILE.email, 'email')}
              className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-surface-gold/80 border border-amber-200/80 text-left hover:bg-surface-orange/80 transition-colors cursor-pointer"
            >
              <span className="flex items-center gap-2 min-w-0">
                <Mail className="w-4 h-4 text-orange-deep shrink-0" />
                <span className="font-mono text-[11px] text-ink truncate">{PROFILE.email}</span>
              </span>
              {copiedField === 'email' ? (
                <Check className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
              ) : (
                <Copy className="w-3.5 h-3.5 text-gold-deep shrink-0" />
              )}
            </button>

            <button
              type="button"
              onClick={() => copyValue(PROFILE.phone, 'phone')}
              className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-surface-gold/80 border border-amber-200/80 text-left hover:bg-surface-orange/80 transition-colors cursor-pointer"
            >
              <span className="flex items-center gap-2 min-w-0">
                <Phone className="w-4 h-4 text-orange-deep shrink-0" />
                <span className="font-mono text-[11px] text-ink truncate tabular-nums">{PROFILE.phone}</span>
              </span>
              {copiedField === 'phone' ? (
                <Check className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
              ) : (
                <Copy className="w-3.5 h-3.5 text-gold-deep shrink-0" />
              )}
            </button>
          </div>

          {submitted ? (
            <div className="rounded-2xl bg-surface-gold border border-amber-200 p-6 text-center space-y-3">
              <div className="w-11 h-11 rounded-2xl bg-white shadow-sm mx-auto flex items-center justify-center text-orange-deep">
                <Check className="w-5 h-5" />
              </div>
              <p className="font-headline font-bold text-base text-ink">Draft ready in your email app</p>
              <p className="text-sm text-ink-muted">
                If your email client did not open automatically, email{' '}
                <a href={`mailto:${PROFILE.email}`} className="text-orange-deep font-semibold underline">
                  {PROFILE.email}
                </a>
                .
              </p>
              <button
                type="button"
                onClick={handleResetAndClose}
                className="shine-cta inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-white font-headline font-bold text-sm cursor-pointer"
              >
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3.5">
              <div>
                <label htmlFor="contact-name" className="block font-mono text-[11px] font-semibold text-gold-deep mb-1">
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Hiring Manager / Founder"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-amber-200/90 text-sm text-ink placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-orange-bright/60"
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="block font-mono text-[11px] font-semibold text-gold-deep mb-1">
                  Your Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-amber-200/90 text-sm text-ink placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-orange-bright/60"
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="block font-mono text-[11px] font-semibold text-gold-deep mb-1">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about the Cloud, DevOps, or MERN role..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-amber-200/90 text-sm text-ink placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-orange-bright/60 resize-none"
                />
              </div>

              <button
                type="submit"
                className="shine-cta w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl text-white font-headline font-bold text-sm cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Send Message via Email</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
