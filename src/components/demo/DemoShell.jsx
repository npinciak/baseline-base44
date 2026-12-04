import { useEffect, useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from '@/components/Layout';
import Dashboard from '@/pages/Dashboard';
import Money from '@/pages/Money';
import GoalDetail from '@/pages/GoalDetail';
import Basecamp from '@/pages/Basecamp';
import Profile from '@/pages/Profile';
import BaseScore from '@/pages/BaseScore';
import LessonView from '@/pages/LessonView';
import SpotlightTour from '@/components/tour/SpotlightTour';
import DemoBar from '@/components/demo/DemoBar';
import { DEMO_TOUR_STEPS } from '@/lib/tourSteps';

/** The real app shell and screens, running on the demo's sample data. */
export default function DemoShell() {
  const [tourOpen, setTourOpen] = useState(false);

  // Start the walkthrough on arrival (after the shell mounts), and let the Help button reopen it.
  useEffect(() => {
    // Phones: keep the screen clear on arrival; the Help button still opens the walkthrough.
    const t = window.innerWidth >= 768 ? setTimeout(() => setTourOpen(true), 600) : null;
    const open = () => setTourOpen(true);
    window.addEventListener('demo-tour-open', open);
    return () => { clearTimeout(t); window.removeEventListener('demo-tour-open', open); };
  }, []);

  return (
    <>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/lesson/:moduleId" element={<LessonView />} />
          <Route path="/money" element={<Money />} />
          <Route path="/money/goals/:goalId" element={<GoalDetail />} />
          <Route path="/basecamp" element={<Basecamp />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/basescore" element={<BaseScore />} />
        </Route>
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
      <DemoBar onTour={() => setTourOpen(true)} />
      <SpotlightTour steps={DEMO_TOUR_STEPS} open={tourOpen} onClose={() => setTourOpen(false)} />
    </>
  );
}