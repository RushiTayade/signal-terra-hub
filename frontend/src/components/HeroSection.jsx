import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ChevronDown, MapPin } from 'lucide-react';
import heroImg from '../assets/crossfit_gym_floor_industrial.jpg';

// Sharp, engineered ease — matches the tesla-inspired industrial DNA.
const EASE = [0.16, 1, 0.3, 1];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
};

const item = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};

export default function HeroSection() {
  const reduceMotion = useReducedMotion();
  const [istTime, setIstTime] = useState('');

  // Live Pune (IST) clock for the metric tile — real frontend behavior, no backend needed.
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
      timeZone: 'Asia/Kolkata',
    });
    const tick = () => setIstTime(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  // Primary CTA — smooth-scroll to the free trial form section rendered later on Home.
  const scrollToTrial = () => {
    const el =
      document.getElementById('free-trial') ||
      document.getElementById('free-trial-form') ||
      document.getElementById('trial');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  // Secondary CTA — open the shared ScheduleModal via its canonical derived event.
  const openSchedule = () => {
    window.dispatchEvent(new CustomEvent('open:ScheduleModal'));
  };

  const scrollDown = () => {
    window.scrollBy({ top: window.innerHeight, behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-[#171A20] text-white">
      {/* Full-bleed cinematic background */}
      <div className="absolute inset-0">
        <img
          src={heroImg}
          alt="Athletes training on the industrial gym floor"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0e0f12]/95 via-[#0e0f12]/60 to-[#0e0f12]/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0e0f12] via-transparent to-[#0e0f12]/40" />
      </div>

      {/* Asymmetric composition: headline top-left, stat tile bottom-right */}
      <div className="relative z-10 mx-auto flex min-h-screen max-w-[1440px] flex-col justify-between px-6 pb-10 pt-32 md:px-12 lg:px-16">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="max-w-3xl"
        >
          <motion.div variants={item} className="flex items-center gap-3">
            <span className="h-[3px] w-10 bg-[#FFD600]" />
            <span className="font-['DM_Sans'] text-xs font-semibold uppercase tracking-[0.28em] text-[#FFD600]">
              CrossFit Box — Pune, India
            </span>
          </motion.div>

          <motion.h1
            variants={item}
            className="mt-6 font-['Cormorant_Garamond'] text-6xl font-bold leading-[0.95] tracking-tight text-white sm:text-7xl lg:text-[6.5rem]"
          >
            Raw Strength.
            <br />
            <span className="italic text-[#FFD600]">Real Results.</span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-6 max-w-xl font-['DM_Sans'] text-base leading-relaxed text-white/70 md:text-lg"
          >
            Pune&apos;s most hardcore CrossFit box — elite coaching, brutal
            WODs, zero egos. Walk in, train free for a week, and find out what
            you&apos;re made of.
          </motion.p>

          <motion.div
            variants={item}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <motion.button
              type="button"
              onClick={scrollToTrial}
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 300 }}
              className="group inline-flex items-center gap-3 rounded-sm bg-[#FFD600] px-8 py-3.5 font-['DM_Sans'] text-sm font-bold uppercase tracking-[0.12em] text-[#171A20] transition-all duration-300 hover:brightness-110 hover:shadow-[0_10px_30px_rgba(255,214,0,0.25)]"
            >
              Claim Your Free Week
              <ArrowRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </motion.button>

            <motion.button
              type="button"
              onClick={openSchedule}
              whileTap={{ scale: 0.95 }}
              className="rounded-sm border border-white/30 bg-transparent px-8 py-3.5 font-['DM_Sans'] text-sm font-semibold uppercase tracking-[0.12em] text-white transition-all duration-300 hover:border-[#FFD600] hover:bg-[#FFD600]/10 hover:text-[#FFD600]"
            >
              View Schedule
            </motion.button>
          </motion.div>

          <motion.p
            variants={item}
            className="mt-5 font-['DM_Sans'] text-[11px] font-semibold uppercase tracking-[0.18em] text-white/40"
          >
            No contracts · No joining fee · First week 100% free
          </motion.p>
        </motion.div>

        {/* Bottom row: scroll cue left, live metric tile anchored right */}
        <div className="mt-12 flex flex-col gap-8 md:mt-0 md:flex-row md:items-end md:justify-between">
          <motion.button
            type="button"
            onClick={scrollDown}
            aria-label="Scroll to explore"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9, duration: 0.6 }}
            className="group hidden items-center gap-3 self-start md:flex"
          >
            <span className="font-['DM_Sans'] text-[11px] font-semibold uppercase tracking-[0.3em] text-white/40 transition-colors duration-300 group-hover:text-[#FFD600]">
              Scroll
            </span>
            <motion.span
              animate={reduceMotion ? {} : { y: [0, 6, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white/60 transition-colors duration-300 group-hover:border-[#FFD600] group-hover:text-[#FFD600]"
            >
              <ChevronDown size={16} />
            </motion.span>
          </motion.button>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.6, ease: EASE }}
            whileHover={{ y: -2, scale: 1.02 }}
            className="w-full max-w-xs self-start rounded-2xl border border-white/10 bg-[#171A20]/95 p-6 shadow-[0_8px_24px_rgba(0,0,0,0.5)] md:self-end"
          >
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#FFD600]" />
              <span className="font-['DM_Sans'] text-[11px] font-semibold uppercase tracking-[0.18em] text-white/60">
                Free Trial Week
              </span>
            </div>

            <div className="mt-3 flex items-baseline gap-3">
              <span className="font-['Cormorant_Garamond'] text-7xl font-bold leading-none text-[#FFD600]">
                7
              </span>
              <span className="font-['DM_Sans'] text-sm font-medium uppercase leading-snug tracking-[0.15em] text-white/80">
                days
                <br />
                on us
              </span>
            </div>

            <div className="mt-4 h-px bg-white/10" />

            <div className="mt-4 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-white/60">
                <MapPin size={14} />
                <span className="font-['DM_Sans'] text-xs font-medium uppercase tracking-[0.15em]">
                  Pune, IN
                </span>
              </div>
              <span className="font-mono text-sm tabular-nums text-[#FFD600]">
                {istTime || '--:--:--'} IST
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
