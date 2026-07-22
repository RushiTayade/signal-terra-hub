import { useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Clock, Flame, User, MapPin, CalendarDays } from 'lucide-react';

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

// Static timetable — backend not deployed yet; pure frontend data.
const SCHEDULE = {
  Mon: [
    { time: '06:00', name: 'CrossFit WOD', coach: 'Arjun Mehta', level: 'All Levels', intensity: 'High' },
    { time: '07:30', name: 'Olympic Lifting', coach: 'Priya Nair', level: 'Intermediate', intensity: 'Medium' },
    { time: '12:15', name: 'Lunch Express WOD', coach: 'Rahul Kadam', level: 'All Levels', intensity: 'High' },
    { time: '17:30', name: 'CrossFit WOD', coach: 'Arjun Mehta', level: 'All Levels', intensity: 'High' },
    { time: '19:00', name: 'Gymnastics Skills', coach: 'Sneha Joshi', level: 'Beginner', intensity: 'Low' },
  ],
  Tue: [
    { time: '06:00', name: 'CrossFit WOD', coach: 'Priya Nair', level: 'All Levels', intensity: 'High' },
    { time: '07:30', name: 'Strength Cycle', coach: 'Rahul Kadam', level: 'Intermediate', intensity: 'Medium' },
    { time: '12:15', name: 'Lunch Express WOD', coach: 'Sneha Joshi', level: 'All Levels', intensity: 'High' },
    { time: '17:30', name: 'CrossFit WOD', coach: 'Priya Nair', level: 'All Levels', intensity: 'High' },
    { time: '19:00', name: 'Mobility & Recovery', coach: 'Arjun Mehta', level: 'All Levels', intensity: 'Low' },
  ],
  Wed: [
    { time: '06:00', name: 'CrossFit WOD', coach: 'Rahul Kadam', level: 'All Levels', intensity: 'High' },
    { time: '07:30', name: 'Olympic Lifting', coach: 'Arjun Mehta', level: 'Advanced', intensity: 'High' },
    { time: '12:15', name: 'Lunch Express WOD', coach: 'Priya Nair', level: 'All Levels', intensity: 'High' },
    { time: '17:30', name: 'CrossFit WOD', coach: 'Rahul Kadam', level: 'All Levels', intensity: 'High' },
    { time: '19:00', name: 'Foundations', coach: 'Sneha Joshi', level: 'Beginner', intensity: 'Low' },
  ],
  Thu: [
    { time: '06:00', name: 'CrossFit WOD', coach: 'Sneha Joshi', level: 'All Levels', intensity: 'High' },
    { time: '07:30', name: 'Strength Cycle', coach: 'Arjun Mehta', level: 'Intermediate', intensity: 'Medium' },
    { time: '12:15', name: 'Lunch Express WOD', coach: 'Rahul Kadam', level: 'All Levels', intensity: 'High' },
    { time: '17:30', name: 'CrossFit WOD', coach: 'Sneha Joshi', level: 'All Levels', intensity: 'High' },
    { time: '19:00', name: 'Endurance Engine', coach: 'Priya Nair', level: 'All Levels', intensity: 'Medium' },
  ],
  Fri: [
    { time: '06:00', name: 'CrossFit WOD', coach: 'Arjun Mehta', level: 'All Levels', intensity: 'High' },
    { time: '07:30', name: 'Olympic Lifting', coach: 'Priya Nair', level: 'Intermediate', intensity: 'Medium' },
    { time: '12:15', name: 'Lunch Express WOD', coach: 'Sneha Joshi', level: 'All Levels', intensity: 'High' },
    { time: '17:30', name: 'CrossFit WOD', coach: 'Rahul Kadam', level: 'All Levels', intensity: 'High' },
    { time: '19:00', name: 'Open Gym', coach: 'Coaching Floor', level: 'All Levels', intensity: 'Open' },
  ],
  Sat: [
    { time: '08:00', name: 'Community WOD', coach: 'Full Coaching Team', level: 'All Levels', intensity: 'High' },
    { time: '09:30', name: 'Partner WOD', coach: 'Arjun Mehta', level: 'All Levels', intensity: 'Medium' },
    { time: '11:00', name: 'Open Gym', coach: 'Coaching Floor', level: 'All Levels', intensity: 'Open' },
  ],
};

const INTENSITY_STYLE = {
  High: 'bg-[#FFD600] text-[#171717]',
  Medium: 'bg-[#FFD600]/15 text-[#FFD600] border border-[#FFD600]/30',
  Low: 'bg-white/10 text-white/70 border border-white/10',
  Open: 'bg-white/10 text-white/70 border border-white/10',
};

export default function ScheduleModal() {
  const [open, setOpen] = useState(false);
  const [activeDay, setActiveDay] = useState(() => {
    const todayIdx = (new Date().getDay() + 6) % 7; // Mon = 0
    return DAYS[Math.min(todayIdx, DAYS.length - 1)] ?? 'Mon';
  });

  useEffect(() => {
    const onOpen = () => setOpen(true);
    window.addEventListener('open:ScheduleModal', onOpen);
    return () => window.removeEventListener('open:ScheduleModal', onOpen);
  }, []);

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') close(); };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, close]);

  const classes = SCHEDULE[activeDay] ?? [];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-0 sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          role="dialog"
          aria-modal="true"
          aria-label="Class schedule"
        >
          {/* Backdrop */}
          <button
            type="button"
            aria-label="Close schedule"
            onClick={close}
            className="absolute inset-0 w-full h-full bg-black/70 cursor-default"
          />

          {/* Panel */}
          <motion.div
            className="relative w-full sm:max-w-2xl bg-[#212121] rounded-t-2xl sm:rounded-2xl border border-white/10 shadow-[0_24px_64px_rgba(0,0,0,0.6)] overflow-hidden max-h-[90vh] flex flex-col"
            initial={{ opacity: 0, y: 48, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 32, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 320, damping: 30 }}
          >
            {/* Yellow top rule */}
            <div className="h-1 w-full bg-[#FFD600] shrink-0" />

            {/* Header */}
            <div className="flex items-start justify-between gap-4 px-6 sm:px-8 pt-6 pb-5 border-b border-white/10">
              <div>
                <p className="font-['DM Sans'] text-[11px] font-medium uppercase tracking-[0.2em] text-[#FFD600] flex items-center gap-2">
                  <CalendarDays className="w-3.5 h-3.5" />
                  Weekly Timetable
                </p>
                <h2 className="font-['Cormorant Garamond'] text-3xl sm:text-4xl font-bold text-white mt-2 leading-tight">
                  Class Schedule
                </h2>
                <p className="font-['DM Sans'] text-sm text-white/50 mt-1.5 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-white/40" />
                  Pune · All classes coached, drop-ins welcome
                </p>
              </div>
              <motion.button
                type="button"
                onClick={close}
                whileTap={{ scale: 0.9 }}
                className="shrink-0 w-10 h-10 rounded-full border border-white/15 text-white/70 hover:text-white hover:border-[#FFD600] hover:bg-[#FFD600]/10 transition-colors duration-200 flex items-center justify-center"
                aria-label="Close"
              >
                <X className="w-4.5 h-4.5" />
              </motion.button>
            </div>

            {/* Day tabs */}
            <div className="px-6 sm:px-8 pt-5 shrink-0">
              <div className="grid grid-cols-6 gap-1.5">
                {DAYS.map((day) => {
                  const isActive = day === activeDay;
                  return (
                    <motion.button
                      key={day}
                      type="button"
                      onClick={() => setActiveDay(day)}
                      whileTap={{ scale: 0.94 }}
                      className={`font-['DM Sans'] text-xs font-medium uppercase tracking-[0.14em] py-2.5 rounded-lg transition-all duration-200 ${
                        isActive
                          ? 'bg-[#FFD600] text-[#171717] shadow-[0_4px_12px_rgba(255,214,0,0.25)]'
                          : 'bg-white/5 text-white/50 hover:text-white hover:bg-white/10 border border-white/10'
                      }`}
                    >
                      {day}
                    </motion.button>
                  );
                })}
              </div>
            </div>

            {/* Class list */}
            <div className="px-6 sm:px-8 py-5 overflow-y-auto">
              <AnimatePresence mode="wait">
                <motion.ul
                  key={activeDay}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22 }}
                  className="space-y-2.5"
                >
                  {classes.map((cls) => (
                    <li
                      key={`${activeDay}-${cls.time}-${cls.name}`}
                      className="group flex items-center gap-4 bg-[#2A2A2A] border border-white/8 rounded-xl px-4 sm:px-5 py-3.5 hover:border-[#FFD600]/40 hover:bg-[#2E2E2E] transition-all duration-200"
                    >
                      <div className="shrink-0 w-14">
                        <span className="font-['DM Sans'] text-sm font-medium text-[#FFD600] tabular-nums flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5 text-[#FFD600]/70" />
                          {cls.time}
                        </span>
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="font-['Cormorant Garamond'] text-lg font-bold text-white leading-snug truncate">
                          {cls.name}
                        </p>
                        <p className="font-['DM Sans'] text-xs text-white/45 flex items-center gap-1.5 mt-0.5">
                          <User className="w-3 h-3" />
                          {cls.coach} · {cls.level}
                        </p>
                      </div>
                      <span
                        className={`shrink-0 font-['DM Sans'] text-[10px] font-medium uppercase tracking-[0.12em] px-2.5 py-1 rounded-full flex items-center gap-1 ${INTENSITY_STYLE[cls.intensity] ?? INTENSITY_STYLE.Open}`}
                      >
                        <Flame className="w-3 h-3" />
                        {cls.intensity}
                      </span>
                    </li>
                  ))}
                </motion.ul>
              </AnimatePresence>

              <p className="font-['DM Sans'] text-xs text-white/35 mt-5 leading-relaxed">
                Sunday is rest day — the box is closed. First week is free: arrive 15 minutes early
                and a coach will walk you through the fundamentals.
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
