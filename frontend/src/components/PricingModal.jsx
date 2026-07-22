import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Check, ArrowRight } from 'lucide-react';

const PLANS = [
  {
    name: 'Monthly',
    tagline: 'Unlimited training, zero commitment.',
    price: '₹5,000',
    per: '/month',
    saving: null,
    badge: null,
    featured: false,
    features: [
      'Unlimited CrossFit classes',
      'Open gym access, 6 AM – 9 PM',
      'Daily WOD programming',
      'Movement assessment on day one',
      'Pause or cancel anytime',
    ],
  },
  {
    name: 'Quarterly',
    tagline: 'Three months. Real, measurable progress.',
    price: '₹13,500',
    per: '/3 months',
    saving: '₹4,500/mo — save 10%',
    badge: 'Most Popular',
    featured: true,
    features: [
      'Everything in Monthly',
      '1-on-1 goal-setting session',
      'Nutrition starter guide',
      'Priority class booking',
      'Bring-a-friend Fridays',
    ],
  },
  {
    name: 'Annual',
    tagline: 'Commit to the year. We commit to you.',
    price: '₹48,000',
    per: '/year',
    saving: '₹4,000/mo — save 20%',
    badge: 'Best Value',
    featured: false,
    features: [
      'Everything in Quarterly',
      'Quarterly performance testing',
      '2 personal training sessions',
      'In-house event entries covered',
      'Freeze up to 30 days',
    ],
  },
];

const EXTRAS = [
  { name: 'Drop-In', detail: '₹750 / class — visiting athletes welcome' },
  { name: '10-Class Pack', detail: '₹6,500 — valid for 90 days' },
  { name: 'Student & Defence', detail: '15% off any plan with valid ID' },
];

export default function PricingModal() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onOpen = () => setOpen(true);
    window.addEventListener('open:PricingModal', onOpen);
    return () => window.removeEventListener('open:PricingModal', onOpen);
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  // Pure frontend behavior: close, then scroll to the free-trial form if present.
  const handleClaimTrial = () => {
    setOpen(false);
    window.setTimeout(() => {
      const target = document.getElementById('free-trial')
        || document.getElementById('trial')
        || document.getElementById('join');
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 260);
  };

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
          <motion.button
            type="button"
            aria-label="Close pricing"
            onClick={() => setOpen(false)}
            className="absolute inset-0 cursor-default bg-black/75 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Membership pricing"
            className="relative w-full max-w-5xl max-h-[90vh] overflow-y-auto rounded-2xl border border-[#545454]/50 bg-[#212121] shadow-[0_24px_64px_rgba(0,0,0,0.65)]"
            initial={{ opacity: 0, y: 32, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 380, damping: 34 }}
          >
            <div className="h-1 w-full bg-[#FFD600]" />

            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close"
              className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-[#545454]/60 text-white/70 transition-all duration-300 hover:border-[#FFD600] hover:text-[#FFD600] active:scale-90"
            >
              <X size={18} strokeWidth={2.2} />
            </button>

            <div className="px-6 pb-8 pt-10 sm:px-10 sm:pb-10">
              <div className="max-w-xl">
                <p className="font-['DM_Sans'] text-xs font-medium uppercase tracking-[0.28em] text-[#FFD600]">
                  Membership — Pune
                </p>
                <h2 className="mt-3 font-['Cormorant_Garamond'] text-4xl font-bold leading-tight text-white sm:text-5xl">
                  One gym. Honest pricing.
                </h2>
                <p className="mt-3 font-['DM_Sans'] text-sm leading-relaxed text-white/60">
                  Every plan starts with a free trial week — no card, no commitment.
                  All prices in INR, taxes included.
                </p>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
                {PLANS.map((plan, i) => (
                  <motion.div
                    key={plan.name}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.08 + i * 0.07, duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
                    whileHover={{ y: -4 }}
                    className={`relative flex flex-col rounded-2xl border p-6 shadow-[0_8px_24px_rgba(0,0,0,0.35)] transition-colors duration-300 ${
                      plan.featured
                        ? 'border-[#FFD600] bg-[#262626]'
                        : 'border-[#545454]/40 bg-[#2a2a2a] hover:border-[#545454]'
                    }`}
                  >
                    {plan.badge && (
                      <span className="absolute -top-3 left-6 rounded-full bg-[#FFD600] px-3 py-1 font-['DM_Sans'] text-[10px] font-semibold uppercase tracking-[0.16em] text-[#212121]">
                        {plan.badge}
                      </span>
                    )}

                    <h3 className="font-['Cormorant_Garamond'] text-2xl font-bold text-white">
                      {plan.name}
                    </h3>
                    <p className="mt-1 font-['DM_Sans'] text-xs leading-relaxed text-white/55">
                      {plan.tagline}
                    </p>

                    <div className="mt-5 flex items-end gap-1">
                      <span className="font-['Cormorant_Garamond'] text-4xl font-bold leading-none text-white">
                        {plan.price}
                      </span>
                      <span className="pb-0.5 font-['DM_Sans'] text-xs text-white/50">{plan.per}</span>
                    </div>
                    <p className={`mt-1 h-4 font-['DM_Sans'] text-[11px] font-medium ${plan.saving ? 'text-[#FFD600]' : 'text-transparent'}`}>
                      {plan.saving || '\u00A0'}
                    </p>

                    <ul className="mt-5 flex-1 space-y-2.5 border-t border-[#545454]/40 pt-5">
                      {plan.features.map((f) => (
                        <li key={f} className="flex items-start gap-2.5">
                          <Check size={15} strokeWidth={2.5} className="mt-0.5 shrink-0 text-[#FFD600]" />
                          <span className="font-['DM_Sans'] text-[13px] leading-snug text-white/75">{f}</span>
                        </li>
                      ))}
                    </ul>

                    <motion.button
                      type="button"
                      onClick={handleClaimTrial}
                      whileTap={{ scale: 0.96 }}
                      className={`mt-6 flex w-full items-center justify-center gap-2 rounded-full px-6 py-3 font-['DM_Sans'] text-sm font-semibold transition-all duration-300 active:scale-95 ${
                        plan.featured
                          ? 'bg-[#FFD600] text-[#212121] hover:brightness-105'
                          : 'border border-[#545454] text-white hover:border-[#FFD600] hover:text-[#FFD600]'
                      }`}
                    >
                      Start Free Week
                      <ArrowRight size={15} strokeWidth={2.4} />
                    </motion.button>
                  </motion.div>
                ))}
              </div>

              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {EXTRAS.map((x) => (
                  <div
                    key={x.name}
                    className="rounded-xl border border-[#545454]/35 bg-[#2a2a2a]/60 px-4 py-3"
                  >
                    <p className="font-['DM_Sans'] text-[11px] font-semibold uppercase tracking-[0.14em] text-white">
                      {x.name}
                    </p>
                    <p className="mt-1 font-['DM_Sans'] text-xs text-white/55">{x.detail}</p>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#FFD600]/30 bg-[#FFD600]/5 px-6 py-5 sm:flex-row sm:items-center">
                <p className="font-['DM_Sans'] text-sm leading-relaxed text-white/80">
                  <span className="font-semibold text-white">Not sure yet?</span> Train free for a
                  full week and decide after you have felt the floor.
                </p>
                <motion.button
                  type="button"
                  onClick={handleClaimTrial}
                  whileTap={{ scale: 0.96 }}
                  className="shrink-0 rounded-full border border-[#FFD600] px-6 py-2.5 font-['DM_Sans'] text-sm font-semibold text-[#FFD600] transition-all duration-300 hover:bg-[#FFD600] hover:text-[#212121] active:scale-95"
                >
                  Claim Your Free Week
                </motion.button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
