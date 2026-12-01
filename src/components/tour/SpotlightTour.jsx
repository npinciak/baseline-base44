import { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import TourCard from '@/components/tour/TourCard';

const findTarget = (key) =>
  [...document.querySelectorAll(`[data-tour="${key}"]`)].find((el) => el.getBoundingClientRect().width > 0);

/** Dims the page and highlights one [data-tour] element per step. Steps can switch routes. */
export default function SpotlightTour({ steps, open, onClose }) {
  const [index, setIndex] = useState(0);
  const [rect, setRect] = useState(null);
  const targetRef = useRef(null);
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const step = steps[index];

  useEffect(() => { if (open) setIndex(0); }, [open]);

  useEffect(() => {
    if (!open || !step) return;
    if (step.route && pathname !== step.route) { navigate(step.route); return; }
    setRect(null);
    targetRef.current = null;
    if (!step.target) return;
    let tries = 0;
    let timer;
    const locate = () => {
      const el = findTarget(step.target);
      if (el) {
        targetRef.current = el;
        el.scrollIntoView({ block: 'center', behavior: 'smooth' });
        timer = setTimeout(() => setRect(el.getBoundingClientRect()), 400);
      } else if (tries++ < 20) timer = setTimeout(locate, 150);
    };
    timer = setTimeout(locate, 60);
    return () => clearTimeout(timer);
  }, [open, index, pathname]);

  useEffect(() => {
    if (!open) return;
    const update = () => targetRef.current && setRect(targetRef.current.getBoundingClientRect());
    window.addEventListener('scroll', update, true);
    window.addEventListener('resize', update);
    return () => { window.removeEventListener('scroll', update, true); window.removeEventListener('resize', update); };
  }, [open]);

  if (!open || !step) return null;
  const pad = 8;
  const last = index === steps.length - 1;

  return (
    <div className="fixed inset-0 z-[100]" role="dialog" aria-modal="true" aria-label="Product tour">
      {rect ? (
        <div
          className="absolute rounded-2xl border-2 border-[#2EFD7A] pointer-events-none transition-all duration-300 ease-out"
          style={{
            top: rect.top - pad, left: rect.left - pad, width: rect.width + pad * 2, height: rect.height + pad * 2,
            boxShadow: '0 0 0 9999px rgba(0,0,0,0.78), 0 0 28px rgba(46,253,122,0.45)',
          }}
        />
      ) : (
        <div className="absolute inset-0 bg-black/80 transition-opacity" />
      )}
      <TourCard
        step={step}
        index={index}
        total={steps.length}
        rect={rect}
        onBack={() => setIndex(Math.max(0, index - 1))}
        onNext={() => (last ? onClose(true) : setIndex(index + 1))}
        onSkip={() => onClose(false)}
      />
    </div>
  );
}