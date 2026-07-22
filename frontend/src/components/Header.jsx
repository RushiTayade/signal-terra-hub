import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, MapPin, ArrowRight } from 'lucide-react';

// Nav links from design spec — "#schedule" / "#pricing" map to the shared modals
// via the derived open:<ComponentName> event contract (ScheduleModal / PricingModal).
const NAV_ITEMS = [
  { label: 'Schedule', modal: 'ScheduleModal' },
  { label: 'Pricing', modal: 'PricingModal' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const openModal = (modalName) => {
    setMenuOpen(false);
    window.dispatchEvent(new CustomEvent(`open:${modalName}`));
  };

  const scrollToTrial = () => {
    setMenuOpen(false);
    const el = document.getElementById('free-trial');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    else window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
  };

  const scrollToTop = () => {
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <motion.header
        initial={{ y: -72, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled || menuOpen
            ? 'bg-[#212121]/90 backdrop-blur-xl border-b border-white/10 shadow-[0_4px_12px_rgba(0,0,0,0.15)]'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex h-16 md:h-20 items-center justify-between">
            {/* Logo */}
            <button
              type="button"
              onClick={scrollToTop}
              className="flex items-center gap-2.5 active:scale-95 transition-transform duration-300"
              aria-label="Back to top"
            >
              <span className="block h-3.5 w-3.5 bg-[#FFD600] shadow-[2px_2px_0_rgba(0,0,0,0.6)]" />
              <span className="font-['Cormorant_Garamond'] text-2xl font-bold tracking-wide text-white leading-none">
                FORGE
                <span className="ml-2 font-['DM_Sans'] text-[10px] font-medium uppercase tracking-[0.3em] text-white/50 align-middle">
                  Pune
                </span>
              </span>
            </button>

            {/* Desktop nav */}
            <nav className="hidden md:flex items-center gap-8">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => openModal(item.modal)}
                  className="group relative py-2 font-['DM_Sans'] text-xs font-medium uppercase tracking-[0.2em] text-white/70 transition-colors duration-200 hover:text-white"
                >
                  {item.label}
                  <span className="absolute left-0 -bottom-0.5 h-[2px] w-full origin-left scale-x-0 bg-[#FFD600] transition-transform duration-300 group-hover:scale-x-100" />
                </button>
              ))}
              <span className="hidden lg:flex items-center gap-1.5 font-['DM_Sans'] text-xs font-medium uppercase tracking-[0.2em] text-white/40">
                <MapPin className="h-3.5 w-3.5 text-[#FFD600]" strokeWidth={2.5} />
                Pune
              </span>
              <motion.button
                type="button"
                onClick={scrollToTrial}
                whileTap={{ scale: 0.95 }}
                className="ml-2 flex items-center gap-2 rounded-[4px] bg-[#FFD600] px-6 py-3 font-['DM_Sans'] text-xs font-semibold uppercase tracking-[0.15em] text-[#212121] shadow-[4px_4px_0_rgba(0,0,0,0.45)] transition-all duration-300 hover:brightness-105 hover:shadow-[2px_2px_0_rgba(0,0,0,0.45)] active:scale-95"
              >
                Claim Free Week
                <ArrowRight className="h-4 w-4" strokeWidth={2.5} />
              </motion.button>
            </nav>

            {/* Mobile hamburger */}
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              className="md:hidden flex h-11 w-11 items-center justify-center rounded-[4px] border border-white/15 text-white active:scale-95 transition-all duration-200"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile menu overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="fixed inset-0 z-40 md:hidden bg-[#212121] pt-24 px-6 flex flex-col"
          >
            <div className="h-px w-full bg-white/10" />
            <nav className="flex flex-col py-8">
              {NAV_ITEMS.map((item, i) => (
                <motion.button
                  key={item.label}
                  type="button"
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 + i * 0.06, duration: 0.3 }}
                  onClick={() => openModal(item.modal)}
                  className="group flex items-center justify-between border-b border-white/10 py-5 text-left active:scale-[0.98] transition-transform duration-200"
                >
                  <span className="font-['Cormorant_Garamond'] text-3xl font-bold text-white">
                    {item.label}
                  </span>
                  <ArrowRight className="h-5 w-5 text-[#FFD600] transition-transform duration-300 group-hover:translate-x-1" strokeWidth={2.5} />
                </motion.button>
              ))}
            </nav>
            <motion.button
              type="button"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.22, duration: 0.3 }}
              onClick={scrollToTrial}
              whileTap={{ scale: 0.97 }}
              className="mt-2 flex w-full items-center justify-center gap-2 rounded-[4px] bg-[#FFD600] px-6 py-4 font-['DM_Sans'] text-sm font-semibold uppercase tracking-[0.15em] text-[#212121] shadow-[4px_4px_0_rgba(0,0,0,0.45)] transition-all duration-300 hover:brightness-105"
            >
              Claim Free Week
              <ArrowRight className="h-4 w-4" strokeWidth={2.5} />
            </motion.button>
            <div className="mt-auto pb-10 flex items-center gap-2 font-['DM_Sans'] text-xs font-medium uppercase tracking-[0.25em] text-white/40">
              <MapPin className="h-4 w-4 text-[#FFD600]" strokeWidth={2.5} />
              Pune
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
