import { motion } from 'framer-motion';
import { MapPin, ArrowUpRight, ArrowUp } from 'lucide-react';

// Footer links from design spec — "#schedule" / "#pricing" map to the shared
// modals via the derived open:<ComponentName> event contract (same as Header).
const FOOTER_LINKS = [
  { label: 'Schedule', modal: 'ScheduleModal' },
  { label: 'Pricing', modal: 'PricingModal' },
];

const openModal = (modalName) => {
  window.dispatchEvent(new CustomEvent(`open:${modalName}`));
};

const scrollToTrial = () => {
  const el = document.getElementById('free-trial');
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
};

const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
};

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <motion.footer
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="relative w-full bg-[#161616] text-white/70"
    >
      {/* Safety-yellow industrial top rule — 0 radius on footer per spec */}
      <div className="h-1 w-full bg-[#FFD600]" aria-hidden="true" />

      <div className="mx-auto max-w-7xl px-6 pb-10 pt-16 lg:px-10 lg:pt-20">
        {/* Big statement + CTA band */}
        <div className="flex flex-col gap-10 border-b border-white/10 pb-12 md:flex-row md:items-end md:justify-between">
          <h2 className="font-['Cormorant_Garamond'] text-5xl font-bold leading-[1.05] text-white md:text-6xl">
            Forge your
            <br />
            <span className="text-[#FFD600]">limits.</span>
          </h2>
          <div className="flex max-w-sm flex-col items-start gap-5">
            <p className="font-['DM_Sans'] text-sm leading-relaxed text-white/50">
              Raw iron, loud chalk, real community. Your first week is on us —
              walk in ready to work.
            </p>
            <motion.button
              type="button"
              onClick={scrollToTrial}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 rounded-[4px] bg-[#FFD600] px-8 py-3 font-['DM_Sans'] text-xs font-semibold uppercase tracking-[0.15em] text-[#212121] shadow-[4px_4px_0_rgba(0,0,0,0.45)] transition-all duration-300 hover:brightness-105 hover:shadow-[2px_2px_0_rgba(0,0,0,0.45)] active:scale-95"
            >
              Claim Free Week
              <ArrowUpRight className="h-4 w-4" strokeWidth={2.5} />
            </motion.button>
          </div>
        </div>

        {/* Middle grid — brand / visit / navigate */}
        <div className="grid grid-cols-1 gap-12 py-12 md:grid-cols-3">
          {/* Brand */}
          <div className="flex flex-col items-start gap-4">
            <button
              type="button"
              onClick={scrollToTop}
              className="flex items-center gap-2.5 active:scale-95 transition-transform duration-300"
              aria-label="Back to top"
            >
              <span className="block h-3.5 w-3.5 bg-[#FFD600] shadow-[2px_2px_0_rgba(0,0,0,0.6)]" />
              <span className="font-['Cormorant_Garamond'] text-2xl font-bold tracking-wide text-white leading-none">
                FORGE
                <span className="ml-2 align-middle font-['DM_Sans'] text-[10px] font-medium uppercase tracking-[0.3em] text-white/50">
                  Pune
                </span>
              </span>
            </button>
            <p className="max-w-xs font-['DM_Sans'] text-sm leading-relaxed text-white/50">
              An industrial CrossFit box in the heart of Pune. Every workout
              scales to your level — first-timer to competitor.
            </p>
          </div>

          {/* Visit / accessibility */}
          <div className="flex flex-col items-start gap-4">
            <span className="font-['DM_Sans'] text-[11px] font-semibold uppercase tracking-[0.25em] text-[#FFD600]">
              Visit the box
            </span>
            <div className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#FFD600]" strokeWidth={2.5} />
              <p className="font-['DM_Sans'] text-sm leading-relaxed text-white/70">
                Pune, India
                <span className="block text-white/40">
                  Walk-ins welcome — come watch a class before you commit.
                </span>
              </p>
            </div>
            <div className="flex flex-wrap gap-2 pt-1">
              {['All levels', 'Beginner friendly', 'Open gym'].map((tag) => (
                <span
                  key={tag}
                  className="rounded-[4px] border border-white/15 px-3 py-1.5 font-['DM_Sans'] text-[10px] font-medium uppercase tracking-[0.2em] text-white/50"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Navigate */}
          <div className="flex flex-col items-start gap-4 md:items-end">
            <span className="font-['DM_Sans'] text-[11px] font-semibold uppercase tracking-[0.25em] text-[#FFD600]">
              Navigate
            </span>
            <nav className="flex flex-col items-start gap-3 md:items-end">
              {FOOTER_LINKS.map((link) => (
                <button
                  key={link.label}
                  type="button"
                  onClick={() => openModal(link.modal)}
                  className="group relative flex items-center gap-2 py-1 font-['DM_Sans'] text-sm font-medium uppercase tracking-[0.2em] text-white/70 transition-colors duration-200 hover:text-white active:scale-95"
                >
                  {link.label}
                  <ArrowUpRight
                    className="h-4 w-4 text-[#FFD600] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    strokeWidth={2.5}
                  />
                  <span className="absolute -bottom-0.5 left-0 h-[2px] w-full origin-left scale-x-0 bg-[#FFD600] transition-transform duration-300 group-hover:scale-x-100" />
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row sm:items-center">
          <p className="font-['DM_Sans'] text-xs font-medium uppercase tracking-[0.2em] text-white/40">
            © {year} Forge Pune — Built by the community
          </p>
          <button
            type="button"
            onClick={scrollToTop}
            className="group flex items-center gap-2 font-['DM_Sans'] text-xs font-semibold uppercase tracking-[0.2em] text-white/50 transition-colors duration-200 hover:text-[#FFD600] active:scale-95"
            aria-label="Back to top"
          >
            Back to top
            <ArrowUp className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5" strokeWidth={2.5} />
          </button>
        </div>
      </div>
    </motion.footer>
  );
}
