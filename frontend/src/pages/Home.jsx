import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

import Header from '../components/Header';
import HeroSection from '../components/HeroSection';
import WodTicker from '../components/WodTicker';
import CoachProfiles from '../components/CoachProfiles';
import EventCalendar from '../components/EventCalendar';
import MemberGallery from '../components/MemberGallery';
import FreeTrialForm from '../components/FreeTrialForm';
import MapAndLocation from '../components/MapAndLocation';
import Footer from '../components/Footer';
import ScheduleModal from '../components/ScheduleModal';
import PricingModal from '../components/PricingModal';

import barbellImg from '../assets/gym_barbell_weights_closeup.jpg';
import gymFloorImg from '../assets/crossfit_gym_floor_industrial.jpg';
import trainingImg from '../assets/crossfit_training_workout.jpg';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0 },
};

export default function Home() {
  const showcaseRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: showcaseRef, offset: ['start end', 'end start'] });
  const parallaxY = useTransform(scrollYProgress, [0, 1], [-40, 40]);

  const stats = [
    { number: '2013', label: 'Founded in Pune' },
    { number: '850+', label: 'Active Athletes' },
    { number: '24/7', label: 'Open Access' },
    { number: '12', label: 'Certified Coaches' },
  ];

  return (
    <div className="bg-[#171717] text-white font-['DM_Sans']">
      <Header />
      <HeroSection />

      <WodTicker />

      {/* BENTO GRID — unequal tiles */}
      <section className="relative py-24 md:py-32 px-4 md:px-8 bg-[#171717]">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          variants={fadeUp}
          className="max-w-7xl mx-auto mb-14"
        >
          <span className="font-['DM_Sans'] uppercase tracking-[0.3em] text-xs text-[#FFD600] font-medium">
            The Box, Broken Down
          </span>
          <h2 className="font-['Cormorant_Garamond'] font-bold text-4xl md:text-6xl mt-3 tracking-tight">
            Built Different. Trained Harder.
          </h2>
        </motion.div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-5">
          {/* Large feature tile */}
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
            variants={fadeUp}
            className="md:col-span-2 md:row-span-2 relative rounded-2xl overflow-hidden shadow-[0_8px_24px_rgba(0,0,0,0.4)] min-h-[420px] group"
          >
            <img
              src={gymFloorImg}
              alt="Industrial CrossFit gym floor"
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/10" />
            <div className="relative z-10 h-full flex flex-col justify-end p-8">
              <h3 className="font-['Cormorant_Garamond'] font-bold text-3xl md:text-4xl mb-3">
                Raw Concrete. Real Iron.
              </h3>
              <p className="text-white/75 leading-relaxed max-w-md">
                12,000 sq ft of industrial training space in the heart of Pune — rigs, rings, sleds,
                and stacks of iron. No mirrors, no fluff, just work.
              </p>
            </div>
          </motion.div>

          {/* Stat tile */}
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, delay: 0.08 }}
            variants={fadeUp}
            className="rounded-2xl bg-[#FFD600] text-[#171717] p-8 flex flex-col justify-center shadow-[0_8px_24px_rgba(0,0,0,0.2)]"
          >
            <span className="font-['Cormorant_Garamond'] font-bold text-5xl md:text-6xl leading-none">850+</span>
            <span className="uppercase tracking-widest text-xs font-medium mt-3">Members Strong in Pune</span>
          </motion.div>

          {/* Quote tile */}
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, delay: 0.16 }}
            variants={fadeUp}
            className="rounded-2xl bg-[#242424] p-8 flex flex-col justify-center shadow-[0_4px_12px_rgba(0,0,0,0.3)]"
          >
            <p className="font-['Cormorant_Garamond'] text-2xl leading-snug">
              "This box rebuilt my body and my discipline."
            </p>
            <span className="text-white/50 text-sm mt-4 tracking-wide">— Member since 2019</span>
          </motion.div>

          {/* Image tile */}
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, delay: 0.24 }}
            variants={fadeUp}
            className="rounded-2xl overflow-hidden relative min-h-[180px] shadow-[0_4px_12px_rgba(0,0,0,0.3)] group"
          >
            <img
              src={barbellImg}
              alt="Barbell weights closeup"
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-black/30" />
          </motion.div>

          {/* Mini feature tile */}
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, delay: 0.32 }}
            variants={fadeUp}
            className="rounded-2xl border border-[#FFD600]/30 p-8 flex flex-col justify-center shadow-[0_4px_12px_rgba(0,0,0,0.2)]"
          >
            <div className="w-12 h-12 rounded-xl bg-[#FFD600]/10 flex items-center justify-center text-2xl mb-4">
              🏋️
            </div>
            <h4 className="font-['Cormorant_Garamond'] font-semibold text-xl mb-2">Programming That Scales</h4>
            <p className="text-white/60 text-sm leading-relaxed">
              Every WOD scales from first-timer to competitor — no one gets left on the sideline.
            </p>
          </motion.div>
        </div>
      </section>

      <CoachProfiles />

      {/* SHOWCASE — wide band, visual + copy */}
      <section ref={showcaseRef} className="relative py-24 md:py-32 bg-[#0f0f0f] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <motion.div
            style={{ y: parallaxY }}
            className="relative rounded-2xl overflow-hidden min-h-[420px] shadow-[0_8px_24px_rgba(0,0,0,0.4)]"
          >
            <img
              src={trainingImg}
              alt="CrossFit training workout in progress"
              className="absolute inset-0 w-full h-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-black/50 to-transparent" />
          </motion.div>
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
            variants={fadeUp}
          >
            <span className="font-['DM_Sans'] uppercase tracking-[0.3em] text-xs text-[#FFD600] font-medium">
              A Week Inside the Box
            </span>
            <h2 className="font-['Cormorant_Garamond'] font-bold text-4xl md:text-5xl mt-3 mb-6 leading-tight">
              Constantly Varied.<br />Never Boring.
            </h2>
            <p className="text-white/70 leading-relaxed max-w-lg mb-8">
              Olympic lifting, gymnastics, metabolic conditioning, and strongman work — our coaches
              rotate the stimulus every day so your body never plateaus and your mind never checks out.
              Track your PRs, chase the leaderboard, and train alongside a crew that shows up for you.
            </p>
            <motion.a
              href="#free-trial"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 400 }}
              className="inline-block bg-[#FFD600] text-[#171717] font-['DM_Sans'] font-semibold uppercase tracking-wider text-sm px-8 py-4 rounded-full shadow-[0_4px_12px_rgba(0,0,0,0.3)]"
            >
              Claim Your Free Week
            </motion.a>
          </motion.div>
        </div>
      </section>

      <EventCalendar />
      <MemberGallery />

      {/* PROOF — stat band */}
      <section className="py-20 md:py-24 bg-[#171717] border-y border-white/10">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              variants={fadeUp}
            >
              <div className="font-['Cormorant_Garamond'] font-bold text-5xl md:text-6xl text-[#FFD600]">
                {s.number}
              </div>
              <div className="uppercase tracking-widest text-xs text-white/60 mt-2">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      <div id="free-trial">
        <FreeTrialForm />
      </div>

      <MapAndLocation />

      {/* CTA BAND */}
      <section className="py-20 md:py-28 bg-[#FFD600]">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          variants={fadeUp}
          className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col md:flex-row md:items-center md:justify-between gap-8"
        >
          <div>
            <h2 className="font-['Cormorant_Garamond'] font-bold text-[#171717] text-4xl md:text-5xl leading-tight text-left max-w-xl">
              Pune's Rawest Box Is Waiting For You.
            </h2>
            <p className="text-[#171717]/70 mt-3 max-w-lg">
              One free trial week. No contracts, no gimmicks — just show up and work.
            </p>
          </div>
          <motion.a
            href="#free-trial"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 400 }}
            className="inline-block bg-[#171717] text-white font-['DM_Sans'] font-semibold uppercase tracking-wider text-sm px-8 py-4 rounded-full shadow-[0_4px_12px_rgba(0,0,0,0.3)] whitespace-nowrap self-start md:self-center"
          >
            Start Free Trial
          </motion.a>
        </motion.div>
      </section>

      <ScheduleModal />
      <PricingModal />

      <Footer />
    </div>
  );
}
