import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Clock, MapPin, Users, ArrowUpRight, X, Check } from 'lucide-react';
import communityImg from '../assets/crossfit_community_event.jpg';
import gymFloorImg from '../assets/crossfit_gym_floor_industrial.jpg';

/* ---------- date helpers: events always render as genuinely upcoming ---------- */
function nextOccurrence(weekday, weekOffset = 0) {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  const diff = (weekday - d.getDay() + 7) % 7;
  d.setDate(d.getDate() + diff + weekOffset * 7);
  return d;
}
const dayNum = (d) => d.getDate();
const monthShort = (d) => d.toLocaleDateString('en-US', { month: 'short' }).toUpperCase();
const weekdayLong = (d) => d.toLocaleDateString('en-US', { weekday: 'long' });

function buildEvents() {
  return [
    {
      id: 'throwdown',
      title: 'Community Throwdown',
      tag: 'In-House Comp',
      date: nextOccurrence(6, 1),
      time: '9:00 AM – 1:00 PM',
      host: 'Full coaching team',
      spots: 32,
      blurb:
        'Teams of three, three workouts, one very loud Saturday. Scaled and Rx divisions — first-timers welcome, egos optional. Spectators get the good coffee.',
      featured: true,
    },
    {
      id: 'bring-a-friend',
      title: 'Bring-a-Friend Friday',
      tag: 'Community',
      date: nextOccurrence(5),
      time: '6:30 PM',
      host: 'Coaching team',
      spots: 16,
      blurb: 'Your plus-one trains free. Partner WOD, all levels, zero experience needed.',
    },
    {
      id: 'mobility-lab',
      title: 'Mobility & Recovery Lab',
      tag: 'Workshop',
      date: nextOccurrence(3),
      time: '7:30 PM',
      host: 'Coaching team',
      spots: 14,
      blurb: 'Ninety minutes of hips, shoulders and squat therapy. Bring a lacrosse ball.',
    },
    {
      id: 'social-night',
      title: "Members' Social Night",
      tag: 'Social',
      date: nextOccurrence(6),
      time: '5:00 PM',
      host: 'The box',
      spots: 40,
      blurb: 'Chai, snacks and a leaderboard of questionable fitness trivia.',
    },
  ];
}

export default function EventCalendar() {
  const events = useMemo(buildEvents, []);
  const featured = events.find((e) => e.featured) ?? events[0];
  const upcoming = events.filter((e) => !e.featured);

  const [rsvpEvent, setRsvpEvent] = useState(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const openRsvp = (ev) => {
    setRsvpEvent(ev);
    setName('');
    setEmail('');
    setErrors({});
    setSubmitted(false);
  };
  const closeRsvp = () => setRsvpEvent(null);

  /* Pure client-side RSVP — no backend yet; confirm locally and let the front desk handle it. */
  const submitRsvp = (e) => {
    e.preventDefault();
    const errs = {};
    if (!name.trim()) errs.name = 'Tell us your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) errs.email = 'Enter a valid email.';
    setErrors(errs);
    if (Object.keys(errs).length) return;
    setSubmitted(true);
  };

  useEffect(() => {
    if (!rsvpEvent) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') closeRsvp();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [rsvpEvent]);

  return (
    <section id="events" className="relative overflow-hidden bg-[#141414]">
      {/* hazard-stripe top edge */}
      <div
        className="h-1.5 w-full"
        style={{ backgroundImage: 'repeating-linear-gradient(45deg, #FFD600 0 12px, #141414 12px 24px)' }}
      />

      <div className="mx-auto w-full max-w-7xl px-5 py-20 md:px-8 md:py-28">
        {/* ---------- section header ---------- */}
        <div className="mb-12 flex flex-col gap-8 md:mb-16 lg:flex-row lg:items-end lg:justify-between">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5 }}
            className="max-w-2xl"
          >
            <span className="mb-4 inline-flex items-center gap-3 font-['DM_Sans'] text-xs font-semibold uppercase tracking-[0.24em] text-[#FFD600]">
              <span className="h-px w-8 bg-[#FFD600]" /> Events &amp; Open Gym
            </span>
            <h2 className="font-['Cormorant_Garamond'] text-4xl font-bold leading-[1.05] text-white md:text-6xl">
              The box stays busy
              <br className="hidden md:block" /> after the whiteboard hour.
            </h2>
            <p className="mt-5 font-['DM_Sans'] text-base leading-relaxed text-[#9a9a9a] md:text-lg">
              Throwdowns, open-gym days and workshops — everything below happens at the gym in Pune
              and is free for members unless marked otherwise.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5, delay: 0.12 }}
            className="flex items-center gap-6 lg:pb-2"
          >
            <div>
              <div className="font-['Cormorant_Garamond'] text-4xl font-bold text-white md:text-5xl">4+</div>
              <div className="mt-1 font-['DM_Sans'] text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8a8a8a]">
                Events / month
              </div>
            </div>
            <div className="h-12 w-px bg-white/10" />
            <div>
              <div className="font-['Cormorant_Garamond'] text-4xl font-bold text-[#FFD600] md:text-5xl">₹0</div>
              <div className="mt-1 font-['DM_Sans'] text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8a8a8a]">
                Members' cost
              </div>
            </div>
          </motion.div>
        </div>

        {/* ---------- bento grid ---------- */}
        <div className="grid grid-cols-1 gap-4 md:gap-5 lg:grid-cols-12">
          {/* featured event */}
          <motion.article
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.55 }}
            whileHover={{ y: -4 }}
            className="group relative flex min-h-[460px] flex-col justify-end overflow-hidden rounded-2xl border border-white/10 bg-[#212121] shadow-[8px_8px_0_rgba(0,0,0,0.55)] lg:col-span-7"
          >
            <img
              src={communityImg}
              alt="Members training together at a community event"
              className="absolute inset-0 h-full w-full object-cover opacity-55 transition duration-700 ease-out group-hover:scale-[1.04] group-hover:opacity-70"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/10" />

            <div className="absolute left-5 top-5 flex items-center gap-3 md:left-7 md:top-7">
              <div className="flex h-16 w-16 flex-col items-center justify-center rounded-xl bg-[#FFD600] text-[#141414] shadow-[4px_4px_0_rgba(0,0,0,0.55)]">
                <span className="font-['Cormorant_Garamond'] text-2xl font-bold leading-none">{dayNum(featured.date)}</span>
                <span className="font-['DM_Sans'] text-[10px] font-semibold tracking-[0.18em]">{monthShort(featured.date)}</span>
              </div>
              <span className="rounded-full border border-white/25 bg-black/40 px-3 py-1 font-['DM_Sans'] text-[11px] font-semibold uppercase tracking-[0.16em] text-white">
                {featured.tag}
              </span>
            </div>

            <div className="relative p-6 md:p-8">
              <p className="mb-2 font-['DM_Sans'] text-xs font-semibold uppercase tracking-[0.22em] text-[#FFD600]">
                {weekdayLong(featured.date)} · Featured
              </p>
              <h3 className="font-['Cormorant_Garamond'] text-3xl font-bold text-white md:text-5xl">
                {featured.title}
              </h3>
              <p className="mt-3 max-w-xl font-['DM_Sans'] text-sm leading-relaxed text-[#c9c9c9] md:text-base">
                {featured.blurb}
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 font-['DM_Sans'] text-xs font-medium text-[#a8a8a8]">
                <span className="inline-flex items-center gap-1.5">
                  <Clock size={14} className="text-[#FFD600]" /> {featured.time}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin size={14} className="text-[#FFD600]" /> Pune
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Users size={14} className="text-[#FFD600]" /> {featured.spots} spots
                </span>
              </div>
              <div className="mt-7 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => openRsvp(featured)}
                  className="rounded-xl bg-[#FFD600] px-7 py-3 font-['DM_Sans'] text-sm font-semibold text-[#141414] transition-all duration-300 hover:brightness-110 active:scale-95"
                >
                  Reserve a spot
                </button>
                <span className="font-['DM_Sans'] text-xs text-[#8a8a8a]">
                  Free for members · ₹500 visitor drop-in
                </span>
              </div>
            </div>
          </motion.article>

          {/* right stack: compact events + recurring open-gym tile */}
          <div className="flex flex-col gap-4 md:gap-5 lg:col-span-5">
            {(upcoming ?? []).map((ev, i) => (
              <motion.button
                key={ev.id}
                type="button"
                onClick={() => openRsvp(ev)}
                initial={{ opacity: 0, x: 28 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: i * 0.08 }}
                className="group flex flex-1 items-center gap-4 rounded-2xl border border-white/10 bg-[#212121] p-4 text-left shadow-[6px_6px_0_rgba(0,0,0,0.5)] transition-colors duration-300 hover:border-[#FFD600]/60 md:p-5"
              >
                <div className="flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-xl border border-white/10 bg-[#141414]">
                  <span className="font-['Cormorant_Garamond'] text-xl font-bold leading-none text-white">{dayNum(ev.date)}</span>
                  <span className="font-['DM_Sans'] text-[10px] font-semibold tracking-[0.18em] text-[#FFD600]">{monthShort(ev.date)}</span>
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="truncate font-['DM_Sans'] text-base font-semibold text-white decoration-[#FFD600] decoration-2 underline-offset-4 group-hover:underline">
                    {ev.title}
                  </h3>
                  <p className="mt-1 font-['DM_Sans'] text-xs font-medium text-[#9a9a9a]">
                    {weekdayLong(ev.date)} · {ev.time} · {ev.spots} spots
                  </p>
                  <span className="mt-2 inline-block rounded-full border border-white/15 px-2.5 py-0.5 font-['DM_Sans'] text-[10px] font-semibold uppercase tracking-[0.14em] text-[#bdbdbd]">
                    {ev.tag}
                  </span>
                </div>
                <ArrowUpRight
                  size={20}
                  className="shrink-0 text-[#8a8a8a] transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#FFD600]"
                />
              </motion.button>
            ))}

            {/* recurring open gym — accent tile */}
            <motion.div
              initial={{ opacity: 0, x: 28 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: (upcoming?.length ?? 0) * 0.08 }}
              className="relative flex items-center gap-4 overflow-hidden rounded-2xl bg-[#FFD600] p-5 shadow-[6px_6px_0_rgba(0,0,0,0.5)]"
            >
              <img
                src={gymFloorImg}
                alt=""
                className="absolute inset-0 h-full w-full object-cover opacity-20 mix-blend-multiply grayscale"
              />
              <div className="relative min-w-0 flex-1">
                <p className="font-['DM_Sans'] text-[10px] font-semibold uppercase tracking-[0.22em] text-[#141414]/70">
                  Every Sunday · Recurring
                </p>
                <h3 className="mt-1 font-['Cormorant_Garamond'] text-2xl font-bold leading-tight text-[#141414]">
                  Open Gym, 8–11 AM
                </h3>
                <p className="mt-1 font-['DM_Sans'] text-xs font-medium leading-relaxed text-[#141414]/75">
                  The floor is yours — lift, drill skills, or make up a missed WOD. A coach is always on duty.
                </p>
              </div>
              <div className="relative hidden shrink-0 flex-col items-center rounded-xl border-2 border-[#141414]/80 px-3 py-2 text-[#141414] sm:flex">
                <Calendar size={18} />
                <span className="mt-1 font-['DM_Sans'] text-[10px] font-bold uppercase tracking-[0.14em]">Just show up</span>
              </div>
            </motion.div>
          </div>
        </div>

        {/* ---------- timetable strip ---------- */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, delay: 0.1 }}
          className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-white/10 bg-[#1b1b1b] px-6 py-5 sm:flex-row sm:items-center"
        >
          <p className="font-['DM_Sans'] text-sm text-[#9a9a9a]">
            Looking for daily class times? <span className="text-white">The full timetable runs six days a week.</span>
          </p>
          <button
            type="button"
            onClick={() => window.dispatchEvent(new CustomEvent('open:ScheduleModal'))}
            className="group inline-flex items-center gap-2 font-['DM_Sans'] text-sm font-semibold text-[#FFD600] transition-colors active:scale-95"
          >
            <span className="underline-offset-4 group-hover:underline">View class timetable</span>
            <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </button>
        </motion.div>
      </div>

      {/* ---------- RSVP modal (local, no network) ---------- */}
      <AnimatePresence>
        {rsvpEvent && (
          <motion.div
            key="rsvp-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={closeRsvp}
            className="fixed inset-0 z-[90] flex items-end justify-center bg-black/70 p-4 sm:items-center"
          >
            <motion.div
              key="rsvp-panel"
              role="dialog"
              aria-modal="true"
              initial={{ opacity: 0, y: 32, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 24, scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 320, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md rounded-2xl border border-white/10 bg-[#1b1b1b] p-6 shadow-[10px_10px_0_rgba(0,0,0,0.6)] md:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-['DM_Sans'] text-[11px] font-semibold uppercase tracking-[0.22em] text-[#FFD600]">RSVP</p>
                  <h3 className="mt-1 font-['Cormorant_Garamond'] text-3xl font-bold text-white">
                    {submitted ? 'Spot saved' : 'Reserve a spot'}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={closeRsvp}
                  aria-label="Close"
                  className="rounded-lg border border-white/15 p-2 text-[#9a9a9a] transition-all duration-300 hover:border-[#FFD600] hover:text-[#FFD600] active:scale-95"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="mt-5 flex items-center gap-3 rounded-xl border border-white/10 bg-[#141414] p-3">
                <div className="flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-lg bg-[#FFD600] text-[#141414]">
                  <span className="font-['Cormorant_Garamond'] text-lg font-bold leading-none">{dayNum(rsvpEvent.date)}</span>
                  <span className="font-['DM_Sans'] text-[9px] font-semibold tracking-[0.16em]">{monthShort(rsvpEvent.date)}</span>
                </div>
                <div className="min-w-0">
                  <p className="truncate font-['DM_Sans'] text-sm font-semibold text-white">{rsvpEvent?.title}</p>
                  <p className="mt-0.5 font-['DM_Sans'] text-xs text-[#9a9a9a]">
                    {weekdayLong(rsvpEvent.date)} · {rsvpEvent?.time} · Pune
                  </p>
                </div>
              </div>

              {submitted ? (
                <div className="flex flex-col items-center py-6 text-center">
                  <motion.div
                    initial={{ scale: 0.6, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 18 }}
                    className="flex h-14 w-14 items-center justify-center rounded-full bg-[#FFD600] text-[#141414] shadow-[4px_4px_0_rgba(0,0,0,0.5)]"
                  >
                    <Check size={26} strokeWidth={3} />
                  </motion.div>
                  <h4 className="mt-5 font-['Cormorant_Garamond'] text-2xl font-bold text-white">You're on the list.</h4>
                  <p className="mt-2 max-w-xs font-['DM_Sans'] text-sm leading-relaxed text-[#9a9a9a]">
                    See you at <span className="text-white">{rsvpEvent?.title}</span> on {weekdayLong(rsvpEvent.date)},{' '}
                    {rsvpEvent?.time}. Arrive 15 minutes early — the coach will brief you at the whiteboard.
                  </p>
                  <button
                    type="button"
                    onClick={closeRsvp}
                    className="mt-6 rounded-xl border border-white/20 px-6 py-3 font-['DM_Sans'] text-sm font-semibold text-white transition-all duration-300 hover:border-[#FFD600] hover:text-[#FFD600] active:scale-95"
                  >
                    Done
                  </button>
                </div>
              ) : (
                <form onSubmit={submitRsvp} noValidate className="mt-6 space-y-4">
                  <div>
                    <label
                      htmlFor="rsvp-name"
                      className="mb-1.5 block font-['DM_Sans'] text-xs font-semibold uppercase tracking-[0.16em] text-[#9a9a9a]"
                    >
                      Name
                    </label>
                    <input
                      id="rsvp-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your full name"
                      className="w-full rounded-xl border border-white/15 bg-[#141414] px-4 py-3 font-['DM_Sans'] text-sm text-white outline-none transition-colors duration-300 placeholder:text-[#6b6b6b] focus:border-[#FFD600]"
                    />
                    {errors.name && <p className="mt-1.5 font-['DM_Sans'] text-xs text-[#ff6b5e]">{errors.name}</p>}
                  </div>
                  <div>
                    <label
                      htmlFor="rsvp-email"
                      className="mb-1.5 block font-['DM_Sans'] text-xs font-semibold uppercase tracking-[0.16em] text-[#9a9a9a]"
                    >
                      Email
                    </label>
                    <input
                      id="rsvp-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-white/15 bg-[#141414] px-4 py-3 font-['DM_Sans'] text-sm text-white outline-none transition-colors duration-300 placeholder:text-[#6b6b6b] focus:border-[#FFD600]"
                    />
                    {errors.email && <p className="mt-1.5 font-['DM_Sans'] text-xs text-[#ff6b5e]">{errors.email}</p>}
                  </div>
                  <button
                    type="submit"
                    className="w-full rounded-xl bg-[#FFD600] px-6 py-3.5 font-['DM_Sans'] text-sm font-semibold text-[#141414] transition-all duration-300 hover:brightness-110 active:scale-95"
                  >
                    Save my spot
                  </button>
                  <p className="text-center font-['DM_Sans'] text-[11px] text-[#7a7a7a]">
                    No payment now — we confirm your spot at the front desk.
                  </p>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
