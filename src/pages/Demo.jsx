import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import AmbientBackdrop from '@/components/dashboard/AmbientBackdrop';
import DemoHeader from '@/components/demo/DemoHeader';
import DemoBaseScore from '@/components/demo/DemoBaseScore';
import DemoPath from '@/components/demo/DemoPath';
import DemoCalendar from '@/components/demo/DemoCalendar';
import DemoGoal from '@/components/demo/DemoGoal';
import DemoMoneyTools from '@/components/demo/DemoMoneyTools';
import SpotlightTour from '@/components/tour/SpotlightTour';
import { DEMO_TOUR_STEPS } from '@/lib/tourSteps';
import { DEMO_BASE_SCORE, DEMO_SCORE_PER_LESSON, DEMO_COINS_PER_LESSON, DEMO_CHAPTERS } from '@/lib/demoData';

const SEEN_KEY = 'baseline_demo_tour_seen';
const TOTAL = DEMO_CHAPTERS.reduce((s, c) => s + c.lessons.length, 0);
const item = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 240, damping: 24 } } };

export default function Demo() {
  const [lessonsDone, setLessonsDone] = useState(2);
  const [tourOpen, setTourOpen] = useState(false);

  useEffect(() => {
    if (!localStorage.getItem(SEEN_KEY)) setTimeout(() => setTourOpen(true), 700);
  }, []);

  const closeTour = () => { localStorage.setItem(SEEN_KEY, '1'); setTourOpen(false); };

  return (
    <div className="relative min-h-screen bg-black overflow-hidden">
      <AmbientBackdrop />
      <DemoHeader coins={lessonsDone * DEMO_COINS_PER_LESSON} onHelp={() => setTourOpen(true)} />
      <motion.main initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: 0.08 } } }} className="relative z-10 max-w-6xl mx-auto px-5 py-10 space-y-6">
        <motion.div variants={item}>
          <p className="text-white/40 text-sm">Hi, Jordan (sample learner)</p>
          <h1 className="text-white text-3xl md:text-4xl font-extrabold mt-1">Take Baseline for a spin</h1>
        </motion.div>
        <div className="grid lg:grid-cols-5 gap-6">
          <motion.div variants={item} className="lg:col-span-2"><DemoBaseScore score={DEMO_BASE_SCORE + lessonsDone * DEMO_SCORE_PER_LESSON} bonus={lessonsDone * 3} /></motion.div>
          <motion.div variants={item} className="lg:col-span-3"><DemoPath lessonsDone={lessonsDone} onComplete={() => setLessonsDone((n) => Math.min(TOTAL, n + 1))} /></motion.div>
          <motion.div variants={item} className="lg:col-span-3"><DemoCalendar /></motion.div>
          <motion.div variants={item} className="lg:col-span-2"><DemoGoal /></motion.div>
          <motion.div variants={item} className="lg:col-span-5"><DemoMoneyTools /></motion.div>
        </div>
      </motion.main>
      <SpotlightTour steps={DEMO_TOUR_STEPS} open={tourOpen} onClose={closeTour} />
    </div>
  );
}