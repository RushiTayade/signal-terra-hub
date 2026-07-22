import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Timer, Flame, Activity, Clock, Users, Moon, ChevronRight, CalendarDays } from 'lucide-react';
import barbellImg from '../assets/gym_barbell_weights_closeup.jpg';

const DAYS = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];
const DAY_FULL = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

const WODS = [
  {
    day: 'MON',
    name: 'Iron Engine',
    type: 'For Time',
    intensity: 2,
    timeCap: '18 min',
    movements: ['3 Rounds for time', '400m Run', '15 Wall Balls 9/6 kg', '12 Deadlifts 100/70 kg'],
  },
  {
    day: 'TUE',
    name: 'Heavy Faithful',
    type: 'Strength',
    intensity: 3,
    timeCap: '25 min',
    movements: ['Back Squat 5-3-3-1-1', 'Build to a heavy single', 'Then: 50 Burpees Over Bar', 'For time'],
  },
  {
    day: 'WED',
    name: 'Pune Express',
    type: 'AMRAP 20',
    intensity: 2,
    timeCap: '20 min',
    movements: ['10 Calorie Row', '10 Box Jumps 24/20"', '10 Push Press 40/30 kg', 'Max rounds in 20 minutes'],
  },
  {
    day: 'THU',
    name: 'Grit & Chalk',
    type: 'For Time',
    intensity: 3,
    timeCap: '12 min',
    movements: ['21-15-9 reps of:', 'Thrusters 43/30 kg', 'Pull-Ups', 'Sprint finish — empty the tank'],
  },
  {
    day: 'FRI',
    name: 'Concrete Jungle',
    type: 'EMOM 16',
    intensity: 2,
    timeCap: '16 min',
    movements: ['Odd min: 12 KB Swings 24/16 kg', 'Even min: 8 Strict Handstand Push-Ups', 'Scale: pike push-ups on box'],
  },
  {
    day: 'SAT',
    name: 'Community Grinder',
    type: 'Partner WOD',
    intensity: 3,
    timeCap: '30 min',
    movements: ['100 Wall Balls', '80 Toes-to-Bar', '60 DB Snatches 22.5/15 kg', '400m Farmer Carry — split work any way'],
  },
  {
    day: 'SUN',
    name: 'Rest & Recover',
    type: 'Rest Day',
    intensity: 1,
    timeCap: '—',
    movements: ['Open Gym 8:00 – 10:00', 'Guided Mobility Flow at 9:00', 'Chalk talk & filter coffee after'],
  },
];

const TICKER_ITEMS = [
  '3-2-1 GO',
  'DEADLIFT',
  'WALL BALLS',
  'DOUBLE-UNDERS',
  'THRUSTERS',
  'PULL-UPS',
  'BOX JUMPS',
  'TOES-TO-BAR',
  'KETTLEBELL SWINGS',
  'CLEAN & JERK',
  'SNATCH',
  'HANDSTAND PUSH-UPS',
  'BURPEES',
  'ROW',
  'CHALK UP',
  'PUNE',
];

const TYPE_ICONS = {
  'For Time': Timer,
  Strength: Flame,
  'AMRAP 20': Activity,
  'EMOM 16': Clock,
  'Partner WOD': Users,
  'Rest Day': Moon,
};

const INTENSITY_LABEL = { 1: 'RECOVER', 2: 'SPICY', 3: 'SAVAGE' };

const fmtDate = (d) =>
  d ? d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }) : '';

export default function WodTicker() {
  const todayIdx = useMemo(() => (new Date().getDay() + 6) % 7, []);
  const [selected, setSelected] = useState(todayIdx);

  const weekDates = useMemo(() => {
    const now = new Date();
    const monday = new Date(now);
    monday.setDate(now.getDate() - ((now.getDay() + 6) % 7));
    return DAYS.map((_, i) => {
      const d = new Date(monday);
      d.setDate(monday.getDate() + i);
      return d;
    });
  }, []);

  const wod = WODS[selected] ?? WODS[0];
  const TypeIcon = TYPE_ICONS[wod.type] ?? Timer;

  const openSchedule = () => {
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('open:ScheduleModal'));
    }
  };

  return (
    <motion.section
      id="wod"
      className="relative overflow-hidden bg-[#171717] py-20 sm:py-24"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.4 }}
    >
      <style>{`
        @keyframes wod-marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        .wod-marquee-track { animation: wod-marquee 30s linear infinite; }
        .wod-marquee:hover .wod-marquee-track { animation-play-state: paused; }
        @media (prefers-reduced-motion: reduce) { .wod-marquee-track { animation: none; } }
      `}</style>

      {/* faint industrial grid texture */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            'repeating-linear-gradient(90deg, #ffffff 0, #ffffff 1px, transparent 1px, transparent 90px)',
        }}
      />

      {/* Section header */}
      <div className="relative mx-auto max-w-7xl px-6">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-xl">
            <div className="flex items-center gap-3">
              <span className="h-2 w-2 bg-[#FFD600]" />
              <span className="font-['DM_Sans'] text-xs font-medium uppercase tracking-[0.25em] text-[#FFD600]">
                WOD — Workout of the Day
              </span>
            </div>
            <h2 className="mt-4 font-['Cormorant_Garamond'] text-4xl font-bold leading-tight text-white sm:text-5xl">
              This Week at the Box
            </h2>
            <p className="mt-3 font-['DM_Sans'] text-base leading-relaxed text-[#a3a3a3]">
              Fresh programming drops every Sunday night at our Pune box. Every workout scales —
              first-timer to competitor, you show up, we handle the rest.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="flex items-center gap-2 rounded-full border border-[#333333] bg-[#1f1f1f] px-4 py-2">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#FFD600] opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#FFD600]" />
              </span>
              <span className="font-['DM_Sans'] text-xs font-medium uppercase tracking-[0.2em] text-[#d4d4d4]">
                Today · {DAYS[todayIdx]}
              </span>
            </span>
            <button
              type="button"
              onClick={openSchedule}
              className="rounded-full border border-[#3f3f3f] px-5 py-2 font-['DM_Sans'] text-xs font-medium uppercase tracking-[0.2em] text-[#e5e5e5] transition-all duration-300 hover:border-[#FFD600] hover:text-[#FFD600] active:scale-95"
            >
              Full Schedule
            </button>
          </div>
        </div>
      </div>

      {/* Marquee ticker */}
      <div className="wod-marquee relative mt-12 overflow-hidden border-y-2 border-black bg-[#FFD600]">
        <div className="wod-marquee-track flex w-max items-center py-3">
          {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, i) => (
            <span
              key={i}
              className="flex items-center font-['DM_Sans'] text-sm font-medium uppercase tracking-[0.2em] text-[#171717]"
            >
              <span className="px-6">{item}</span>
              <span className="text-[#171717]/40">///</span>
            </span>
          ))}
        </div>
      </div>

      {/* Bento grid: featured WOD + week list */}
      <div className="relative mx-auto mt-12 max-w-7xl px-6">
        <div className="grid gap-6 lg:grid-cols-5">
          {/* Featured WOD card */}
          <motion.div
            className="overflow-hidden rounded-2xl border border-[#2b2b2b] bg-[#212121] shadow-[10px_10px_0_rgba(0,0,0,0.45)] lg:col-span-3"
            whileHover={{ y: -2 }}
            transition={{ type: 'spring', stiffness: 300 }}
          >
            <div className="relative h-40 sm:h-48">
              <img
                src={barbellImg}
                alt="Loaded barbell on the gym floor"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#212121] via-[#212121]/40 to-transparent" />
              {selected === todayIdx ? (
                <span className="absolute left-5 top-5 rounded-full bg-[#FFD600] px-3 py-1 font-['DM_Sans'] text-[10px] font-medium uppercase tracking-[0.2em] text-black">
                  Today's WOD
                </span>
              ) : (
                <span className="absolute left-5 top-5 rounded-full border border-white/20 bg-black/60 px-3 py-1 font-['DM_Sans'] text-[10px] font-medium uppercase tracking-[0.2em] text-white backdrop-blur-sm">
                  {DAY_FULL[selected]}'s WOD
                </span>
              )}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={selected}
                initial={{ opacity: 0, x: 24, scale: 0.98 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: -24, scale: 0.98 }}
                transition={{ duration: 0.25, ease: 'easeOut' }}
                className="p-6 pt-4 sm:p-8 sm:pt-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="flex items-center gap-2 font-['DM_Sans'] text-xs font-medium uppercase tracking-[0.2em] text-[#8f8f8f]">
                    <CalendarDays className="h-4 w-4 text-[#FFD600]" />
                    {DAY_FULL[selected]} · {fmtDate(weekDates[selected])}
                  </span>
                  <span className="flex items-center gap-1.5 rounded-full border border-[#FFD600]/40 bg-[#FFD600]/10 px-3 py-1 font-['DM_Sans'] text-[10px] font-medium uppercase tracking-[0.2em] text-[#FFD600]">
                    <TypeIcon className="h-3 w-3" />
                    {wod.type}
                  </span>
                </div>

                <h3 className="mt-4 font-['Cormorant_Garamond'] text-4xl font-bold leading-none text-white sm:text-5xl">
                  {wod.name}
                </h3>

                <ul className="mt-6 space-y-3">
                  {(wod.movements ?? []).map((mv, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3 font-['DM_Sans'] text-sm leading-relaxed text-[#d4d4d4]"
                    >
                      <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rotate-45 bg-[#FFD600]" />
                      {mv}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-[#2e2e2e] pt-5">
                  {wod.timeCap !== '—' && (
                    <span className="flex items-center gap-2 font-['DM_Sans'] text-xs font-medium uppercase tracking-[0.15em] text-[#a3a3a3]">
                      <Timer className="h-4 w-4 text-[#FFD600]" />
                      Cap {wod.timeCap}
                    </span>
                  )}
                  <span className="flex items-center gap-2 font-['DM_Sans'] text-xs font-medium uppercase tracking-[0.15em] text-[#a3a3a3]">
                    <span className="flex items-end gap-1">
                      {[1, 2, 3].map((b) => (
                        <span
                          key={b}
                          className={`w-1.5 rounded-sm ${b <= wod.intensity ? 'bg-[#FFD600]' : 'bg-[#3a3a3a]'}`}
                          style={{ height: `${4 + b * 4}px` }}
                        />
                      ))}
                    </span>
                    {INTENSITY_LABEL[wod.intensity] ?? 'SPICY'}
                  </span>
                  <button
                    type="button"
                    onClick={openSchedule}
                    className="ml-auto flex items-center gap-1 border-b border-transparent pb-0.5 font-['DM_Sans'] text-xs font-medium uppercase tracking-[0.15em] text-[#e5e5e5] transition-colors duration-200 hover:border-[#FFD600] hover:text-[#FFD600]"
                  >
                    Class timetable
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.div>

          {/* Week list */}
          <div className="flex flex-col lg:col-span-2">
            <div className="mb-3 flex items-center justify-between px-1">
              <span className="font-['DM_Sans'] text-xs font-medium uppercase tracking-[0.25em] text-[#8f8f8f]">
                The Week
              </span>
              <span className="font-['DM_Sans'] text-xs uppercase tracking-[0.2em] text-[#545454]">
                Select a day
              </span>
            </div>
            <div className="flex flex-col gap-2">
              {WODS.map((w, i) => {
                const RowIcon = TYPE_ICONS[w.type] ?? Timer;
                const isSel = i === selected;
                const isToday = i === todayIdx;
                return (
                  <motion.button
                    key={w.day}
                    type="button"
                    onClick={() => setSelected(i)}
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    transition={{ type: 'spring', stiffness: 300 }}
                    className={`group flex w-full items-center gap-4 rounded-xl border px-4 py-3 text-left transition-colors duration-200 ${
                      isSel
                        ? 'border-[#FFD600]/70 bg-[#262626]'
                        : 'border-[#2b2b2b] bg-[#1d1d1d] hover:border-[#4a4a4a]'
                    }`}
                  >
                    <span
                      className={`w-10 font-['DM_Sans'] text-sm font-medium tracking-widest ${
                        isToday ? 'text-[#FFD600]' : 'text-[#8f8f8f]'
                      }`}
                    >
                      {w.day}
                    </span>
                    <span className="font-['DM_Sans'] text-xs text-[#545454]">
                      {fmtDate(weekDates[i])}
                    </span>
                    <span
                      className={`ml-1 flex-1 truncate font-['DM_Sans'] text-sm ${
                        isSel ? 'text-white' : 'text-[#d4d4d4]'
                      }`}
                    >
                      {w.name}
                    </span>
                    <RowIcon
                      className={`h-4 w-4 shrink-0 transition-colors duration-200 ${
                        isSel ? 'text-[#FFD600]' : 'text-[#545454] group-hover:text-[#8f8f8f]'
                      }`}
                    />
                    {isToday && <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#FFD600]" />}
                  </motion.button>
                );
              })}
            </div>
            <p className="mt-4 px-1 font-['DM_Sans'] text-xs leading-relaxed text-[#545454]">
              All levels welcome — coaches scale every movement on the floor. First week is free.
            </p>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
