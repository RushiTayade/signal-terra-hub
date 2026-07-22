import { motion } from 'framer-motion';
import { MapPin, Users, Flame } from 'lucide-react';
import communityEvent from '../assets/crossfit_community_event.jpg';
import gymFloor from '../assets/crossfit_gym_floor_industrial.jpg';
import trainingWorkout from '../assets/crossfit_training_workout.jpg';
import barbellCloseup from '../assets/gym_barbell_weights_closeup.jpg';
import groupPhoto from '../assets/gym_members_group_photo.jpg';

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const tile = {
  hidden: { opacity: 0, y: 24, scale: 0.98 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.45, ease: 'easeOut' } },
};

function ImageTile({ src, alt, caption, tag, className = '' }) {
  return (
    <motion.figure
      variants={tile}
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: 'spring', stiffness: 300, damping: 22 }}
      className={`group relative overflow-hidden rounded-2xl bg-[#171717] shadow-[0_8px_24px_rgba(0,0,0,0.45)] ${className}`}
    >
      <img
        src={src}
        alt={alt}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
      <figcaption className="absolute inset-x-0 bottom-0 p-5">
        {tag && (
          <span className="mb-2 inline-block font-['DM_Sans'] text-[11px] font-medium uppercase tracking-[0.08em] text-[#FFD600]">
            {tag}
          </span>
        )}
        <p className="font-['DM_Sans'] text-sm font-medium text-white/90 underline decoration-[#FFD600] decoration-2 underline-offset-4 opacity-90 transition-all duration-300 group-hover:opacity-100">
          {caption}
        </p>
      </figcaption>
    </motion.figure>
  );
}

export default function MemberGallery() {
  return (
    <section id="community" className="w-full bg-[#212121] px-6 py-24 md:px-12 lg:px-20">
      <div className="mx-auto max-w-7xl">
        {/* Section header — asymmetric, left-aligned */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.4 }}
          className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <span className="mb-3 inline-block font-['DM_Sans'] text-xs font-medium uppercase tracking-[0.08em] text-[#FFD600]">
              The Community
            </span>
            <h2 className="font-['Cormorant_Garamond'] text-4xl font-bold leading-tight text-white md:text-5xl">
              Real people. Real work.
              <br className="hidden md:block" /> Real results.
            </h2>
          </div>
          <p className="max-w-sm font-['DM_Sans'] text-sm leading-relaxed text-[#A8A8A8] md:text-right">
            No mirrors, no egos — just a crew in Pune that shows up, lifts heavy, and pushes each other further.
          </p>
        </motion.div>

        {/* Bento grid — unequal tiles */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:auto-rows-[220px]"
        >
          {/* Large feature tile */}
          <ImageTile
            src={communityEvent}
            alt="Members gathered at a CrossFit community event"
            tag="Community Throwdown"
            caption="Saturday partner WODs — bring a friend, leave with twelve."
            className="min-h-[280px] sm:col-span-2 lg:col-span-2 lg:row-span-2"
          />

          <ImageTile
            src={trainingWorkout}
            alt="Athlete mid-workout during a training session"
            tag="Daily Grind"
            caption="Scaled or RX — every rep gets cheered."
            className="min-h-[220px]"
          />

          {/* Quote tile */}
          <motion.blockquote
            variants={tile}
            whileHover={{ y: -4 }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 300, damping: 22 }}
            className="flex min-h-[220px] flex-col justify-between rounded-2xl border border-[#FFD600]/25 bg-[#171717] p-6 shadow-[0_8px_24px_rgba(0,0,0,0.45)]"
          >
            <p className="font-['Cormorant_Garamond'] text-2xl font-semibold leading-snug text-white">
              "I walked in unfit and nervous. Six months later this place feels like family."
            </p>
            <footer className="mt-4 font-['DM_Sans'] text-xs font-medium uppercase tracking-[0.08em] text-[#A8A8A8]">
              — Member since day one
            </footer>
          </motion.blockquote>

          <ImageTile
            src={barbellCloseup}
            alt="Close-up of a loaded barbell on the gym floor"
            tag="Iron Therapy"
            caption="Bumpers, chalk, and a platform that never judges."
            className="min-h-[220px]"
          />

          {/* Stat tile */}
          <motion.div
            variants={tile}
            whileHover={{ y: -4 }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 300, damping: 22 }}
            className="flex min-h-[220px] flex-col justify-center gap-5 rounded-2xl bg-[#FFD600] p-6 shadow-[0_8px_24px_rgba(0,0,0,0.45)]"
          >
            <div className="flex items-center gap-3">
              <Users className="h-5 w-5 text-[#212121]" strokeWidth={2.2} />
              <div>
                <p className="font-['Cormorant_Garamond'] text-3xl font-bold leading-none text-[#212121]">200+</p>
                <p className="mt-1 font-['DM_Sans'] text-[11px] font-medium uppercase tracking-[0.08em] text-[#212121]/70">
                  Active members
                </p>
              </div>
            </div>
            <div className="h-px w-full bg-[#212121]/15" />
            <div className="flex items-center gap-3">
              <Flame className="h-5 w-5 text-[#212121]" strokeWidth={2.2} />
              <div>
                <p className="font-['Cormorant_Garamond'] text-3xl font-bold leading-none text-[#212121]">6 days</p>
                <p className="mt-1 font-['DM_Sans'] text-[11px] font-medium uppercase tracking-[0.08em] text-[#212121]/70">
                  Classes every week
                </p>
              </div>
            </div>
          </motion.div>

          {/* Wide tile */}
          <ImageTile
            src={groupPhoto}
            alt="Group photo of gym members after a workout"
            tag="The Crew"
            caption="First-name basis from your very first class."
            className="min-h-[240px] sm:col-span-2 lg:col-span-2"
          />

          <ImageTile
            src={gymFloor}
            alt="Industrial gym floor with rigs and equipment"
            tag="The Box"
            caption="Concrete, steel, and space to move — built for work."
            className="min-h-[240px] sm:col-span-2 lg:col-span-2"
          />
        </motion.div>

        {/* Location strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.15 }}
          className="mt-8 flex items-center justify-center gap-2"
        >
          <MapPin className="h-4 w-4 text-[#FFD600]" strokeWidth={2.2} />
          <span className="font-['DM_Sans'] text-xs font-medium uppercase tracking-[0.08em] text-[#A8A8A8]">
            Training together in Pune
          </span>
        </motion.div>
      </div>
    </section>
  );
}
