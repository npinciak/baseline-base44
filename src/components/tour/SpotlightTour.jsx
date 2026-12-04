import { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import TourCard from '@/components/tour/TourCard';

const findTarget = (key) =>
  [...document.querySelectorAll(`[data-tour="${key}"]`)].find((el) => el.getBoundingClientRect().width > 0);

const EASE = 'cubic-bezier(0.22, 1, 0.36, 1)';
const PAD = 8;

/** Wait until the element stops moving (smooth scroll finished), then resolve its rect. */
function waitForStableRect(el, onStable) {
  let last = null;
  let still = 0;
  let frames = 0;
  let raf;
  const tick = () => {
    const r = el.getBoundingClientRect();
    const same = last && Math.abs(r.top - last.top) < 0.5 && Math.abs(r.left - last.left) < 0.5;
    still = same ? still + 1 : 0;
    last = r;
    if (still >= 4 || frames++ > 60) onStable(r);
    else raf = requestAnimationFrame(tick);
  };
  raf = requestAnimationFrame(tick);
  return () => cancelAnimationFrame(raf);
}

/** Dims the page and highlights one [data-tour] element per step. Steps can switch routes. */
export default function SpotlightTour({ steps, open, onClose }) {
  const [index, setIndex] = useState(0);
  const [rect, setRect] = useState(null);
  const [ready, setReady] = useState(false);
  const [following, setFollowing] = useState(false);
  const targetRef = useRef(null);
  const navigate = useNavigate();
  const { pathname } = useLocation();
  // Phones: some features live in a different place (no sidebar), so steps can override route/target/copy.
  const rawStep = steps[index];
  const step = rawStep?.mobile && window.innerWidth < 768 ? { ...rawStep, ...rawStep.mobile } : rawStep;

  useEffect(() => { if (open) { setIndex(0); setRect(null); } }, [open]);

  useEffect(() => {
    if (!open || !step) return;
    setReady(false);
    setFollowing(false);
    if (step.route && pathname !== step.route) { navigate(step.route); return; }
    targetRef.current = null;
    if (!step.target) {
      setRect(null);
      const t = setTimeout(() => setReady(true), 200);
      return () => clearTimeout(t);
    }
    let tries = 0;
    let timer;
    let cancelWait = () => {};
    const locate = () => {
      const el = findTarget(step.target);
      if (el) {
        targetRef.current = el;
        el.scrollIntoView({ block: 'center', behavior: 'smooth' });
        cancelWait = waitForStableRect(el, (r) => {
          setRect(r);
          timer = setTimeout(() => setReady(true), 250);
        });
      } else if (tries++ < 20) timer = setTimeout(locate, 150);
      else { setRect(null); setReady(true); }
    };
    timer = setTimeout(locate, 120);
    return () => { clearTimeout(timer); cancelWait(); };
  }, [open, index, pathname]);

  useEffect(() => {
    if (!open || !ready) return;
    const update = () => {
      if (!targetRef.current) return;
      setFollowing(true);
      setRect(targetRef.current.getBoundingClientRect());
    };
    window.addEventListener('scroll', update, true);
    window.addEventListener('resize', update);
    return () => { window.removeEventListener('scroll', update, true); window.removeEventListener('resize', update); };
  }, [open, ready]);

  if (!open || !step) return null;
  const last = index === steps.length - 1;
  const box = rect
    ? { top: rect.top - PAD, left: rect.left - PAD, width: rect.width + PAD * 2, height: rect.height + PAD * 2 }
    : { top: window.innerHeight / 2, left: window.innerWidth / 2, width: 0, height: 0 };

  return (
    <div className="fixed inset-0 z-[100]" role="dialog" aria-modal="true" aria-label="Product tour">
      <div
        className="absolute rounded-2xl pointer-events-none"
        style={{
          ...box,
          border: `2px solid ${rect ? '#2EFD7A' : 'transparent'}`,
          boxShadow: `0 0 0 9999px rgba(0,0,0,${rect ? 0.78 : 0.82}), 0 0 28px rgba(46,253,122,${rect ? 0.45 : 0})`,
          transition: following ? 'none' : `top 550ms ${EASE}, left 550ms ${EASE}, width 550ms ${EASE}, height 550ms ${EASE}, border-color 300ms ease, box-shadow 400ms ease`,
        }}
      />
      <TourCard
        step={step}
        index={index}
        total={steps.length}
        rect={rect}
        visible={ready}
        onBack={() => setIndex(Math.max(0, index - 1))}
        onNext={() => (last ? onClose(true) : setIndex(index + 1))}
        onSkip={() => onClose(false)}
      />
    </div>
  );
}