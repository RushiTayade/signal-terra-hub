import { motion } from 'framer-motion';
import { MapPin, Navigation, Clock, Car, ArrowUpRight, Zap } from 'lucide-react';

const DIRECTIONS_URL = 'https://www.google.com/maps/dir/?api=1&destination=Pune';

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const tile = {
  hidden: { opacity: 0, y: 24, scale: 0.98 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
};

function MapVisual() {
  return (
    <svg
      viewBox="0 0 640 480"
      className="absolute inset-0 h-full w-full"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      {/* concrete base */}
      <rect width="640" height="480" fill="#1a1a1a" />
      {/* city block grid */}
      {Array.from({ length: 9 }).map((_, i) => (
        <line key={`v${i}`} x1={i * 80} y1="0" x2={i * 80} y2="480" stroke="#242424" strokeWidth="1" />
      ))}
      {Array.from({ length: 7 }).map((_, i) => (
        <line key={`h${i}`} x1="0" y1={i * 80} x2="640" y2={i * 80} stroke="#242424" strokeWidth="1" />
      ))}
      {/* secondary roads */}
      <path d="M0 140 C 160 120, 340 190, 640 150" fill="none" stroke="#3a3a3a" strokeWidth="10" />
      <path d="M120 480 C 140 320, 200 220, 460 0" fill="none" stroke="#3a3a3a" strokeWidth="8" />
      {/* main artery */}
      <path d="M0 330 C 200 300, 420 360, 640 300" fill="none" stroke="#545454" strokeWidth="16" />
      <path
        d="M0 330 C 200 300, 420 360, 640 300"
        fill="none"
        stroke="#6a6a6a"
        strokeWidth="2"
        strokeDasharray="14 12"
      />
      {/* highlighted route to the box */}
      <motion.path
        d="M40 440 C 180 400, 250 340, 330 322 C 380 312, 400 290, 410 245"
        fill="none"
        stroke="#FFD600"
        strokeWidth="5"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.6, ease: 'easeInOut', delay: 0.4 }}
      />
      {/* ring at route start */}
      <circle cx="40" cy="440" r="8" fill="none" stroke="#FFD600" strokeWidth="3" opacity="0.7" />
    </svg>
  );
}

export default function MapAndLocation() {
  const openSchedule = () => {
    window.dispatchEvent(new CustomEvent('open:ScheduleModal'));
  };

  return (
    <section id="location" className="relative w-full bg-[#212121] px-5 py-20 sm:px-10 lg:px-16">
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-80px' }}
        className="mx-auto max-w-6xl"
      >
        {/* Section header */}
        <motion.div variants={tile} className="mb-10 flex flex-col gap-3">
          <span className="font-['DM Sans'] text-xs font-semibold uppercase tracking-[0.2em] text-[#FFD600]">
            Find the Box
          </span>
          <h2 className="font-['Cormorant Garamond'] text-4xl font-bold leading-tight text-white sm:text-5xl">
            Getting here is the
            <span className="text-[#FFD600]"> easy part.</span>
          </h2>
          <p className="max-w-xl font-['DM Sans'] text-base leading-relaxed text-[#a8a8a8]">
            Located in Pune with on-site parking and direct road access — so nothing stands
            between you and the workout.
          </p>
        </motion.div>

        {/* Bento grid: one large map tile + unequal logistics tiles */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {/* MAP TILE — large, spans 2 cols + 2 rows */}
          <motion.div
            variants={tile}
            whileHover={{ y: -2 }}
            transition={{ type: 'spring', stiffness: 300 }}
            className="relative min-h-[380px] overflow-hidden rounded-2xl border border-[#2e2e2e] shadow-[0_8px_24px_rgba(0,0,0,0.5)] md:col-span-2 md:row-span-2"
          >
            <MapVisual />

            {/* pulsing pin at the destination */}
            <div className="absolute left-[63%] top-[47%] -translate-x-1/2 -translate-y-1/2">
              <motion.span
                className="absolute -inset-4 rounded-full bg-[#FFD600]/25"
                animate={{ scale: [1, 1.9], opacity: [0.7, 0] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeOut' }}
              />
              <span className="relative flex h-11 w-11 items-center justify-center rounded-full bg-[#FFD600] shadow-[0_4px_16px_rgba(255,214,0,0.45)]">
                <MapPin className="h-5 w-5 text-[#212121]" strokeWidth={2.5} />
              </span>
            </div>

            {/* overlay card */}
            <div className="absolute bottom-0 left-0 right-0 flex flex-col gap-4 bg-gradient-to-t from-[#161616] via-[#161616]/85 to-transparent p-6 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="font-['DM Sans'] text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8a8a8a]">
                  Our Location
                </p>
                <p className="mt-1 font-['Cormorant Garamond'] text-3xl font-bold text-white">
                  Pune
                </p>
              </div>
              <motion.a
                href={DIRECTIONS_URL}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: 'spring', stiffness: 300 }}
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#FFD600] px-8 py-3 font-['DM Sans'] text-sm font-semibold text-[#212121] transition-all duration-300 hover:shadow-[0_0_24px_rgba(255,214,0,0.35)]"
              >
                <Navigation className="h-4 w-4" strokeWidth={2.5} />
                Get Directions
              </motion.a>
            </div>
          </motion.div>

          {/* PARKING TILE */}
          <motion.div
            variants={tile}
            whileHover={{ y: -2 }}
            transition={{ type: 'spring', stiffness: 300 }}
            className="group rounded-2xl border border-[#2e2e2e] bg-[#262626] p-6 shadow-[0_4px_12px_rgba(0,0,0,0.45)]"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFD600]/10 text-[#FFD600] transition-colors duration-300 group-hover:bg-[#FFD600]/20">
              <Car className="h-5 w-5" strokeWidth={2.2} />
            </span>
            <h3 className="mt-4 font-['Cormorant Garamond'] text-2xl font-bold text-white">
              Parking, sorted
            </h3>
            <p className="mt-2 font-['DM Sans'] text-sm leading-relaxed text-[#a8a8a8]">
              On-site parking for cars, plus a dedicated two-wheeler zone right at the
              entrance. Roll in, rack up, train.
            </p>
          </motion.div>

          {/* HOURS / ACCESS TILE */}
          <motion.div
            variants={tile}
            whileHover={{ y: -2 }}
            transition={{ type: 'spring', stiffness: 300 }}
            className="group flex flex-col rounded-2xl border border-[#2e2e2e] bg-[#262626] p-6 shadow-[0_4px_12px_rgba(0,0,0,0.45)]"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFD600]/10 text-[#FFD600] transition-colors duration-300 group-hover:bg-[#FFD600]/20">
              <Clock className="h-5 w-5" strokeWidth={2.2} />
            </span>
            <h3 className="mt-4 font-['Cormorant Garamond'] text-2xl font-bold text-white">
              Drop in any day
            </h3>
            <p className="mt-2 flex-1 font-['DM Sans'] text-sm leading-relaxed text-[#a8a8a8]">
              Classes run morning to evening across the week — check the timetable and pick
              your slot.
            </p>
            <button
              type="button"
              onClick={openSchedule}
              className="mt-4 inline-flex items-center gap-1.5 self-start font-['DM Sans'] text-sm font-semibold text-[#FFD600] underline-offset-4 transition-all duration-200 hover:underline active:scale-95"
            >
              View class schedule
              <ArrowUpRight className="h-4 w-4" strokeWidth={2.5} />
            </button>
          </motion.div>

          {/* ACCESS STRIP — full width under the grid */}
          <motion.div
            variants={tile}
            className="flex flex-col gap-4 rounded-2xl border border-[#FFD600]/25 bg-[#FFD600]/[0.06] p-6 shadow-[0_4px_12px_rgba(0,0,0,0.45)] sm:flex-row sm:items-center sm:justify-between md:col-span-3"
          >
            <div className="flex items-start gap-3">
              <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#FFD600] text-[#212121]">
                <Zap className="h-4 w-4" strokeWidth={2.5} />
              </span>
              <p className="font-['DM Sans'] text-sm leading-relaxed text-[#d6d6d6]">
                <span className="font-semibold text-white">First visit?</span> Arrive 15
                minutes early — a coach will walk you through the box, the board, and your
                first workout.
              </p>
            </div>
            <a
              href={DIRECTIONS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-1.5 font-['DM Sans'] text-sm font-semibold text-[#FFD600] underline-offset-4 transition-all duration-200 hover:underline active:scale-95"
            >
              Open in Maps
              <ArrowUpRight className="h-4 w-4" strokeWidth={2.5} />
            </a>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
