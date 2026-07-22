import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Check, ChevronDown, MapPin } from 'lucide-react';
import trialImg from '../assets/crossfit_training_workout.jpg';

const GOALS = [
  'Build raw strength',
  'Drop body fat',
  'Learn CrossFit fundamentals',
  'Train for competition',
  'Just want to move again',
];

const PERKS = [
  '7 days of unlimited classes',
  '1-on-1 intro session with a coach',
  'No card. No commitment. No excuses.',
];

const inputBase =
  "w-full h-12 rounded-[16px] bg-[#1B1B1B] border px-4 font-['DM_Sans'] text-[15px] text-[#F2F2F2] placeholder:text-[#6E6E6E] outline-none transition-all duration-300 focus:border-[#FFD600] focus:shadow-[0_0_0_3px_rgba(255,214,0,0.15)]";

const inputBorder = (hasError) => (hasError ? 'border-[#FF7A6E]' : 'border-[#3D3D3D]');

function Field({ label, error, children }) {
  return (
    <label className="block">
      <span className="mb-2 block font-['DM_Sans'] text-[11px] font-semibold uppercase tracking-[0.14em] text-[#9A9A9A]">
        {label}
      </span>
      {children}
      {error ? (
        <span className="mt-1.5 block font-['DM_Sans'] text-[12px] text-[#FF7A6E]">{error}</span>
      ) : null}
    </label>
  );
}

export default function FreeTrialForm() {
  const sectionRef = useRef(null);
  const nameRef = useRef(null);
  const [form, setForm] = useState({ name: '', email: '', phone: '', goal: GOALS[0] });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  // Any CTA elsewhere can dispatch `open:FreeTrialForm` to jump straight here.
  useEffect(() => {
    const handler = () => {
      sectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.setTimeout(() => nameRef.current?.focus({ preventScroll: true }), 650);
    };
    window.addEventListener('open:FreeTrialForm', handler);
    return () => window.removeEventListener('open:FreeTrialForm', handler);
  }, []);

  const set = (key) => (e) => {
    const value = e?.target?.value ?? '';
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((prev) => (prev[key] ? { ...prev, [key]: undefined } : prev));
  };

  const validate = () => {
    const errs = {};
    if (!form.name.trim() || form.name.trim().length < 2) errs.name = 'Enter your full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
      errs.email = 'Enter a valid email address.';
    if (!/^\+?[0-9][0-9\s-]{8,14}$/.test(form.phone.trim()))
      errs.phone = 'Enter a valid phone number.';
    return errs;
  };

  // Pure frontend behavior for now — validates locally, then shows a success state.
  // Will be wired to the real backend once it is deployed.
  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length === 0) setSubmitted(true);
  };

  const reset = () => {
    setForm({ name: '', email: '', phone: '', goal: GOALS[0] });
    setErrors({});
    setSubmitted(false);
  };

  const firstName = form.name.trim().split(/\s+/)[0] || 'athlete';

  return (
    <motion.section
      id="free-trial"
      ref={sectionRef}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="relative overflow-hidden bg-[#212121] px-6 py-24"
    >
      {/* Faint industrial backdrop texture */}
      <div aria-hidden className="pointer-events-none absolute inset-0 opacity-[0.07]">
        <img src={trialImg} alt="" className="h-full w-full object-cover" />
      </div>
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[#3A3A3A]" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[1.05fr_1fr]">
        {/* Copy column */}
        <div>
          <p className="font-['DM_Sans'] text-[11px] font-semibold uppercase tracking-[0.22em] text-[#FFD600]">
            Free trial week · Pune
          </p>
          <h2 className="mt-4 font-['Cormorant_Garamond'] text-5xl font-bold leading-[1.05] text-[#F5F5F5] md:text-6xl">
            Your first week is on us.
          </h2>
          <p className="mt-5 max-w-md font-['DM_Sans'] text-[15px] leading-relaxed text-[#9A9A9A]">
            Walk in. Chalk up. Find out what you&apos;re capable of. One week of full access to
            every class on the board — coached, scaled, and earned.
          </p>

          <ul className="mt-8 space-y-3">
            {PERKS.map((perk) => (
              <li key={perk} className="flex items-start gap-3">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#FFD600]">
                  <Check className="h-3 w-3 text-[#212121]" strokeWidth={3} />
                </span>
                <span className="font-['DM_Sans'] text-[14px] text-[#C9C9C9]">{perk}</span>
              </li>
            ))}
          </ul>

          <div className="mt-10 flex items-center gap-2 font-['DM_Sans'] text-[12px] uppercase tracking-[0.18em] text-[#6E6E6E]">
            <MapPin className="h-4 w-4 text-[#FFD600]" />
            <span>Pune — walk-ins welcome</span>
          </div>
        </div>

        {/* Form card */}
        <motion.div
          whileHover={{ y: -2 }}
          transition={{ type: 'spring', stiffness: 300, damping: 24 }}
          className="rounded-[16px] border border-[#3A3A3A] bg-[#262626] p-8 md:p-10"
          style={{
            boxShadow: '0 24px 60px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.05)',
          }}
        >
          <AnimatePresence mode="wait" initial={false}>
            {submitted ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
                className="flex min-h-[420px] flex-col items-center justify-center text-center"
              >
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 16, delay: 0.1 }}
                  className="flex h-14 w-14 items-center justify-center rounded-full bg-[#FFD600]"
                >
                  <Check className="h-7 w-7 text-[#212121]" strokeWidth={3} />
                </motion.span>
                <h3 className="mt-6 font-['Cormorant_Garamond'] text-4xl font-bold text-[#F5F5F5]">
                  You&apos;re in, {firstName}.
                </h3>
                <p className="mt-3 max-w-xs font-['DM_Sans'] text-[14px] leading-relaxed text-[#9A9A9A]">
                  A coach from our Pune box will reach out within 24 hours to lock in your first
                  session. Bring shoes and a water bottle — we handle the rest.
                </p>
                <button
                  type="button"
                  onClick={reset}
                  className="mt-8 font-['DM_Sans'] text-[12px] font-semibold uppercase tracking-[0.18em] text-[#FFD600] underline-offset-4 transition-all duration-200 hover:underline"
                >
                  Register someone else
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                noValidate
                onSubmit={handleSubmit}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
                className="space-y-5"
              >
                <h3 className="font-['Cormorant_Garamond'] text-3xl font-bold text-[#F5F5F5]">
                  Claim your spot
                </h3>

                <Field label="Full name" error={errors.name}>
                  <input
                    ref={nameRef}
                    type="text"
                    value={form.name}
                    onChange={set('name')}
                    placeholder="Priya Deshmukh"
                    autoComplete="name"
                    className={`${inputBase} ${inputBorder(!!errors.name)}`}
                  />
                </Field>

                <Field label="Email" error={errors.email}>
                  <input
                    type="email"
                    value={form.email}
                    onChange={set('email')}
                    placeholder="you@example.com"
                    autoComplete="email"
                    className={`${inputBase} ${inputBorder(!!errors.email)}`}
                  />
                </Field>

                <Field label="Phone" error={errors.phone}>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={set('phone')}
                    placeholder="+91 98765 43210"
                    autoComplete="tel"
                    className={`${inputBase} ${inputBorder(!!errors.phone)}`}
                  />
                </Field>

                <Field label="Primary goal">
                  <div className="relative">
                    <select
                      value={form.goal}
                      onChange={set('goal')}
                      className={`${inputBase} ${inputBorder(false)} appearance-none pr-10`}
                    >
                      {GOALS.map((g) => (
                        <option key={g} value={g} className="bg-[#1B1B1B] text-[#F2F2F2]">
                          {g}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6E6E6E]" />
                  </div>
                </Field>

                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.96 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                  className="group flex h-12 w-full items-center justify-center gap-2 rounded-[16px] bg-[#FFD600] font-['DM_Sans'] text-[14px] font-semibold uppercase tracking-[0.12em] text-[#212121] transition-all duration-300 hover:shadow-[0_0_28px_rgba(255,214,0,0.35)]"
                >
                  Claim my free week
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </motion.button>

                <p className="text-center font-['DM_Sans'] text-[11px] leading-relaxed text-[#6E6E6E]">
                  No spam, ever. One call from a coach to schedule your first session.
                </p>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </motion.section>
  );
}
