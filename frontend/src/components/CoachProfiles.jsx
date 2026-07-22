import { motion } from 'framer-motion';
import { Trophy, Dumbbell, Flame, HeartPulse, BadgeCheck, Quote } from 'lucide-react';

import headCoachImg from '../assets/gym_coach_portrait.jpg';
import trainingImg from '../assets/crossfit_training_workout.jpg';
import barbellImg from '../assets/gym_barbell_weights_closeup.jpg';
import gymFloorImg from '../assets/crossfit_gym_floor_industrial.jpg';
import communityImg from '../assets/crossfit_community_event.jpg';

// Static roster — backend is not deployed yet, so coach data lives locally.
const COACHES = [
  {
    name: 'Arjun Mehta',
    role: 'Head Coach · Co-Founder',
    focus: 'Olympic lifting, competition prep, and the standards that keep every rep honest.',
    certs: ['CrossFit L-2', '10+ yrs coaching'],
    icon: Trophy,
    image: headCoachImg,
    span: 'sm:col-span-2 lg:col-span-2 lg:row-span-2',
    minH: 'min-h-[380px] lg:min-h-0',
    large: true,
  },
  {
    name: 'Priya Nair',
    role: 'Strength & Conditioning',
    focus: 'Barbell progressions that build raw strength without breaking positions.',
    certs: ['CrossFit L-1', 'NASM-CPT'],
    icon: Dumbbell,
    image: trainingImg,
    span: 'sm:col-span-2 lg:col-span-2',
    minH: 'min-h-[220px] lg:min-h-0',
    large: false,
  },
  {
    name: 'Rohan Kadam',
    role: 'Gymnastics & Skills',
    focus: 'Pull-ups to muscle-ups — strict first, kipping second, always controlled.',
    certs: ['CrossFit L-1', 'Gymnastics Cert'],
    icon: Flame,
    image: barbellImg,
    span: '',
    minH: 'min-h-[220px] lg:min-h-0',
    large: false,
  },
  {
    name: 'Sneha Deshmukh',
    role: 'Engine & Recovery',
    focus: 'Conditioning, mobility work, and nutrition habits that survive real life.',
    certs: ['CrossFit L-1', 'Precision Nutrition'],
    icon: HeartPulse,
    image: gymFloorImg,
    span: '',
    minH: 'min-h-[220px] lg:min-h-0',
    large: false,
  },
];

const tileVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, delay: i * 0.07, ease: 'easeOut' },
  }),
};

function CertChip({ label }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full border border-white/20 bg-black/40 px-2.5 py-1 font-['DM Sans'] text-[10px] font-medium uppercase tracking-[0.08em] text-white/85 backdrop-blur-sm">
      <BadgeCheck className="h-3 w-3 text-[#FFD600]" strokeWidth={2.5} />
      {label}
    </span>
  );
}

function CoachTile({ coach, index }) {
  const Icon = coach.icon;
  return (
    <motion.article
      custom={index}
      variants={tileVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-60px' }}
      whileHover={{ y: -4 }}
      transition={{ type: 'spring', stiffness: 300, damping: 24 }}
      className={`group relative overflow-hidden rounded-2xl border border-white/10 bg-[#1c1c1c] shadow-[0_8px_24px_rgba(0,0,0,0.5)] ${coach.span} ${coach.minH}`}
    >
      <img
        src={coach.image}
        alt={`${coach.name} — ${coach.role}`}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/45 to-black/10" />

      <div className={`relative flex h-full flex-col justify-end ${coach.large ? 'p-7 md:p-8' : 'p-5 md:p-6'}`}>
        <span className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#FFD600] shadow-[0_4px_12px_rgba(0,0,0,0.4)]">
          <Icon className="h-4.5 w-4.5 text-[#212121]" strokeWidth={2.25} />
        </span>

        <p className="font-['DM Sans'] text-[11px] font-medium uppercase tracking-[0.14em] text-[#FFD600]">
          {coach.role}
        </p>

        <h3
          className={`relative mt-1 inline-block self-start font-['Cormorant Garamond'] font-bold text-white after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-[#FFD600] after:transition-all after:duration-300 group-hover:after:w-full ${
            coach.large ? 'text-4xl md:text-5xl' : 'text-2xl md:text-3xl'
          }`}
        >
          {coach.name}
        </h3>

        <p
          className={`mt-2 font-['DM Sans'] leading-relaxed text-white/70 ${
            coach.large ? 'max-w-md text-sm md:text-base' : 'text-xs md:text-sm'
          }`}
        >
          {coach.focus}
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {(coach.certs ?? []).map((c) => (
            <CertChip key={c} label={c} />
          ))}
        </div>
      </div>
    </motion.article>
  );
}

export default function CoachProfiles() {
  return (
    <section id="coaches" className="relative w-full bg-[#161616] py-20 md:py-24">
      {/* faint industrial texture lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            'repeating-linear-gradient(90deg, #ffffff 0px, #ffffff 1px, transparent 1px, transparent 96px)',
        }}
      />

      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        {/* Asymmetric header: big display type left, supporting copy right */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="mb-10 flex flex-col gap-6 md:mb-14 md:flex-row md:items-end md:justify-between"
        >
          <div className="max-w-2xl">
            <p className="flex items-center gap-3 font-['DM Sans'] text-xs font-medium uppercase tracking-[0.18em] text-[#FFD600]">
              <span className="inline-block h-[2px] w-8 bg-[#FFD600]" />
              The Coaching Staff · Pune
            </p>
            <h2 className="mt-4 font-['Cormorant Garamond'] text-4xl font-bold leading-[1.05] text-white md:text-6xl">
              Coached. Corrected. <span className="italic text-white/80">Pushed further.</span>
            </h2>
          </div>
          <p className="max-w-sm font-['DM Sans'] text-sm leading-relaxed text-white/60 md:text-right">
            Every class is led by a certified coach on the floor — watching your bar path, fixing
            your setup, and scaling the workout to where you are today.
          </p>
        </motion.div>

        {/* Bento grid: one large feature tile + smaller unequal tiles */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:auto-rows-[210px]">
          {COACHES.map((coach, i) => (
            <CoachTile key={coach.name} coach={coach} index={i} />
          ))}

          {/* Stat tile — safety-yellow punch */}
          <motion.div
            custom={COACHES.length}
            variants={tileVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            whileHover={{ y: -4 }}
            transition={{ type: 'spring', stiffness: 300, damping: 24 }}
            className="flex min-h-[190px] flex-col justify-between rounded-2xl bg-[#FFD600] p-6 shadow-[0_8px_24px_rgba(0,0,0,0.5)] lg:min-h-0"
          >
            <p className="font-['DM Sans'] text-[11px] font-semibold uppercase tracking-[0.14em] text-[#212121]/70">
              Every class, every level
            </p>
            <div>
              <p className="font-['Cormorant Garamond'] text-6xl font-bold leading-none text-[#212121]">
                1:8
              </p>
              <p className="mt-2 font-['DM Sans'] text-sm font-medium leading-snug text-[#212121]/80">
                Coach-to-athlete ratio — you are never lifting unwatched.
              </p>
            </div>
          </motion.div>

          {/* Quote tile */}
          <motion.div
            custom={COACHES.length + 1}
            variants={tileVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            whileHover={{ y: -4 }}
            transition={{ type: 'spring', stiffness: 300, damping: 24 }}
            className="flex min-h-[190px] flex-col justify-between rounded-2xl border border-white/10 bg-[#212121] p-6 shadow-[0_8px_24px_rgba(0,0,0,0.5)] lg:min-h-0"
          >
            <Quote className="h-6 w-6 text-[#FFD600]" strokeWidth={2} />
            <div>
              <p className="font-['Cormorant Garamond'] text-2xl font-bold italic leading-snug text-white">
                “Nobody outworks a coach who watches every rep.”
              </p>
              <p className="mt-3 font-['DM Sans'] text-[11px] font-medium uppercase tracking-[0.14em] text-white/50">
                Box motto
              </p>
            </div>
          </motion.div>

          {/* Wide image tile — community energy */}
          <motion.div
            custom={COACHES.length + 2}
            variants={tileVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            whileHover={{ y: -4 }}
            transition={{ type: 'spring', stiffness: 300, damping: 24 }}
            className="group relative min-h-[190px] overflow-hidden rounded-2xl border border-white/10 shadow-[0_8px_24px_rgba(0,0,0,0.5)] sm:col-span-2 lg:col-span-2 lg:min-h-0"
          >
            <img
              src={communityImg}
              alt="Community workout on the gym floor"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
            <span className="absolute bottom-4 left-4 rounded-full border border-white/20 bg-black/50 px-3 py-1.5 font-['DM Sans'] text-[10px] font-medium uppercase tracking-[0.12em] text-white/90 backdrop-blur-sm">
              Saturday community WOD — coached, always
            </span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
