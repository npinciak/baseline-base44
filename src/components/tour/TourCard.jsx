import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowLeft, ArrowRight } from 'lucide-react';

const CARD_W = 360;

function placement(rect) {
  if (!rect || window.innerWidth < 640) {
    return rect ? { className: 'left-4 right-4 bottom-6' } : { className: 'left-4 right-4 top-1/2 -translate-y-1/2 sm:left-1/2 sm:right-auto sm:-translate-x-1/2 sm:w-[360px]' };
  }
  const left = Math.min(Math.max(rect.left, 16), window.innerWidth - CARD_W - 16);
  if (rect.bottom + 260 < window.innerHeight) return { style: { top: rect.bottom + 20, left, width: CARD_W } };
  if (rect.top > 260) return { style: { bottom: window.innerHeight - rect.top + 20, left, width: CARD_W } };
  return { style: { bottom: 24, left, width: CARD_W } };
}

export default function TourCard({ step, index, total, rect, visible, onBack, onNext, onSkip }) {
  const last = index === total - 1;
  return (
    <AnimatePresence mode="wait">
      {visible && (
        <CardFrame key={index} rect={rect}>
          <CardBody step={step} index={index} total={total} last={last} onBack={onBack} onNext={onNext} onSkip={onSkip} />
        </CardFrame>
      )}
    </AnimatePresence>
  );
}

/** Positioning lives on a plain wrapper so the motion transform never fights the centering classes. */
function CardFrame({ rect, children }) {
  const { className = '', style } = placement(rect);
  return (
    <div className={`fixed ${className}`} style={style}>
      <motion.div
        initial={{ opacity: 0, y: 8, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -4, scale: 0.98 }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        className="rounded-3xl border border-white/15 bg-[#0B111C] p-5 shadow-[0_24px_60px_rgba(0,0,0,0.7)]"
      >
        {children}
      </motion.div>
    </div>
  );
}

function CardBody({ step, index, total, last, onBack, onNext, onSkip }) {
  return (
    <>
      <div className="flex items-center justify-between mb-3">
        <div className="flex gap-1">
          {Array.from({ length: total }).map((_, i) => (
            <span key={i} className={`h-1.5 rounded-full transition-all duration-300 ${i === index ? 'w-6 bg-[#2EFD7A]' : i < index ? 'w-1.5 bg-[#2EFD7A]/50' : 'w-1.5 bg-white/15'}`} />
          ))}
        </div>
        <button onClick={onSkip} aria-label="Close tour" className="text-white/40 hover:text-white transition-colors"><X className="w-4 h-4" /></button>
      </div>
      <p className="text-[11px] uppercase tracking-[0.2em] text-white/40 font-semibold">Step {index + 1} of {total}</p>
      <h3 className="text-white text-lg font-bold mt-1">{step.title}</h3>
      <p className="text-white/65 text-sm leading-relaxed mt-1.5">{step.body}</p>
      <div className="flex items-center justify-between mt-5">
        <button onClick={onSkip} className="text-xs font-semibold text-white/45 hover:text-white transition-colors">Skip tour</button>
        <div className="flex gap-2">
          {index > 0 && (
            <button onClick={onBack} className="inline-flex items-center gap-1 px-3 py-2 rounded-full border border-white/15 text-white/80 text-sm font-semibold hover:bg-white/5 transition-colors">
              <ArrowLeft className="w-3.5 h-3.5" /> Back
            </button>
          )}
          <button onClick={onNext} className="inline-flex items-center gap-1 px-4 py-2 rounded-full bg-[#2EFD7A] text-black text-sm font-semibold hover:bg-[#2EFD7A]/90 transition-colors">
            {last ? 'Finish' : 'Next'} {!last && <ArrowRight className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>
    </>
  );
}