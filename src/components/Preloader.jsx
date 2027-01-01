import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Zap } from 'lucide-react';

const STATUS_STEPS = [
  { threshold: 0, text: 'Initializing grid telemetry' },
  { threshold: 22, text: 'Connecting nearby EV fleet' },
  { threshold: 48, text: 'Checking real-time battery levels' },
  { threshold: 74, text: 'Syncing fast-charge stations' },
  { threshold: 95, text: 'Calibrating instant unlock' },
  { threshold: 100, text: 'VoltRide Ready — Launching' },
];

function getStatusText(value) {
  let current = STATUS_STEPS[0].text;
  for (const step of STATUS_STEPS) {
    if (value >= step.threshold) current = step.text;
  }
  return current;
}

// Smooth organic charging curve from 0 -> 1
function easeChargeProgress(t) {
  if (t < 0.7) {
    // Fast energetic ramp
    return (t / 0.7) * 0.78;
  }
  if (t < 0.92) {
    // Smooth steady deceleration
    const local = (t - 0.7) / 0.22;
    return 0.78 + Math.sin((local * Math.PI) / 2) * 0.17;
  }
  // Final crisp lock-in to 100%
  const local = (t - 0.92) / 0.08;
  return 0.95 + local * 0.05;
}

export default function Preloader({ onSlideStart, onComplete }) {
  const [progress, setProgress] = useState(0);
  const [isReady, setIsReady] = useState(false);
  const [isSliding, setIsSliding] = useState(false);
  const rafRef = useRef(null);
  const timersRef = useRef([]);

  useEffect(() => {
    const duration = 2300; // ms from 0% to 100%
    const startTime = performance.now();

    const tick = (now) => {
      const elapsed = now - startTime;
      const t = Math.min(elapsed / duration, 1);
      const eased = easeChargeProgress(t);
      const nextVal = Math.min(100, Math.round(eased * 100));
      setProgress(nextVal);

      if (t < 1) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        setProgress(100);
        setIsReady(true);

        const slideTimer = setTimeout(() => {
          setIsSliding(true);
          onSlideStart?.();
        }, 320);

        const doneTimer = setTimeout(() => {
          onComplete?.();
        }, 1280);

        timersRef.current.push(slideTimer, doneTimer);
      }
    };

    rafRef.current = requestAnimationFrame(tick);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      timersRef.current.forEach(clearTimeout);
    };
  }, [onComplete, onSlideStart]);

  const formatted = String(progress).padStart(2, '0');
  const powerOutput = Math.round((progress / 100) * 150);
  const voltage = (310 + (progress / 100) * 490).toFixed(0);
  const circleRadius = 46;
  const circumference = 2 * Math.PI * circleRadius;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <motion.div
      initial={{ y: '0%' }}
      animate={{ y: isSliding ? '-100%' : '0%' }}
      transition={{ duration: 0.92, ease: [0.76, 0, 0.24, 1] }}
      className="fixed inset-0 z-50 flex flex-col justify-between overflow-hidden bg-[#06080b] px-6 py-7 sm:px-10 sm:py-9 lg:px-16"
      aria-label="VoltRide loading screen"
    >
      {/* Subtle architectural grid & ambient glow */}
      <div className="ev-grid-bg pointer-events-none absolute inset-0 opacity-70" />
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[130px] transition-opacity duration-500"
        style={{
          background:
            'radial-gradient(circle, rgba(182,255,59,0.2) 0%, rgba(16,185,129,0.08) 45%, transparent 72%)',
          opacity: isReady ? 1 : 0.45 + (progress / 100) * 0.45,
        }}
      />

      {/* Horizontal scanning beam */}
      <div className="animate-scan-beam pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#b6ff3b]/70 to-transparent" />

      {/* Bottom glowing edge revealed as the slide lifts up */}
      <div
        className={`pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-transparent via-[#b6ff3b] to-transparent transition-opacity duration-300 ${
          isReady ? 'opacity-100 shadow-[0_0_24px_rgba(182,255,59,0.9)]' : 'opacity-40'
        }`}
      />

      {/* Top HUD Row */}
      <div className="relative z-10 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#b6ff3b]/30 bg-[#b6ff3b]/10 text-[#b6ff3b] shadow-[0_0_20px_rgba(182,255,59,0.18)]">
            <Zap className="h-4.5 w-4.5 fill-current" />
          </div>
          <div>
            <p className="font-display text-base font-bold tracking-tight text-white">
              Volt<span className="text-[#b6ff3b]">Ride</span>
            </p>
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-slate-400">
              EV Mobility OS
            </p>
          </div>
        </div>

        <div className="hidden items-center gap-6 font-mono text-[11px] uppercase tracking-[0.16em] text-slate-400 sm:flex">
          <div className="flex items-center gap-2">
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                isReady ? 'bg-[#b6ff3b] shadow-[0_0_10px_#b6ff3b]' : 'animate-pulse bg-emerald-400'
              }`}
            />
            <span>{voltage}V DC</span>
          </div>
          <div className="h-3 w-px bg-white/10" />
          <div>{powerOutput} kW Charge</div>
          <div className="h-3 w-px bg-white/10" />
          <div className={isReady ? 'text-[#b6ff3b]' : 'text-slate-300'}>
            {isReady ? 'ONLINE' : 'SYNCING'}
          </div>
        </div>
      </div>

      {/* Center Giant 0% -> 100% Display */}
      <div className="relative z-10 flex flex-1 flex-col items-center justify-center py-8">
        <motion.div
          animate={{ scale: isReady ? 1.03 : 1 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
          className="flex flex-col items-center"
        >
          {/* Circular Charge Gauge */}
          <div className="relative mb-6 flex h-28 w-28 items-center justify-center sm:h-32 sm:w-32">
            <svg className="h-full w-full -rotate-90" viewBox="0 0 112 112">
              <circle
                cx="56"
                cy="56"
                r={circleRadius}
                fill="none"
                stroke="rgba(255,255,255,0.08)"
                strokeWidth="3"
              />
              <circle
                cx="56"
                cy="56"
                r={circleRadius}
                fill="none"
                stroke="#b6ff3b"
                strokeWidth="3"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                style={{
                  filter: 'drop-shadow(0 0 8px rgba(182,255,59,0.65))',
                }}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <Zap
                className={`h-7 w-7 transition-all duration-300 ${
                  isReady
                    ? 'scale-110 fill-[#b6ff3b] text-[#b6ff3b] drop-shadow-[0_0_16px_rgba(182,255,59,0.9)]'
                    : 'text-[#b6ff3b]/90'
                }`}
              />
              <span className="mt-1 font-mono text-[10px] tracking-[0.2em] text-slate-400">
                {isReady ? 'CHARGED' : 'CHARGING'}
              </span>
            </div>
          </div>

          {/* Massive Tabular Percentage Counter */}
          <div className="flex items-start font-display font-bold leading-none tracking-[-0.04em] text-white tabular-nums">
            <span className="text-[clamp(5.2rem,17vw,12.5rem)] drop-shadow-[0_0_40px_rgba(182,255,59,0.12)]">
              {formatted}
            </span>
            <span className="ml-1 mt-[0.14em] font-mono text-[clamp(2rem,5vw,4.2rem)] font-medium text-[#b6ff3b]">
              %
            </span>
          </div>

          {/* Live Status Caption */}
          <div className="mt-5 flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 backdrop-blur-md">
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                isReady ? 'bg-[#b6ff3b]' : 'animate-pulse bg-[#b6ff3b]'
              }`}
            />
            <span className="font-mono text-xs tracking-[0.06em] text-slate-300 sm:text-[13px]">
              {getStatusText(progress)}
            </span>
          </div>
        </motion.div>
      </div>

      {/* Bottom Precision Battery Progress Bar */}
      <div className="relative z-10 w-full">
        <div className="mb-2.5 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.18em] text-slate-400">
          <span>Battery Readiness</span>
          <span className={isReady ? 'text-[#b6ff3b]' : 'text-slate-300'}>
            {isReady ? '100% — Ready to Drive' : `${progress}% Complete`}
          </span>
        </div>

        {/* Track */}
        <div className="relative h-2 w-full overflow-hidden rounded-full bg-white/[0.08]">
          <div
            className="relative h-full rounded-full bg-gradient-to-r from-emerald-400 via-[#b6ff3b] to-[#d9ff85] shadow-[0_0_20px_rgba(182,255,59,0.65)] transition-[width] duration-75 ease-out"
            style={{ width: `${progress}%` }}
          >
            <div className="animate-shimmer absolute inset-0 w-1/2 bg-gradient-to-r from-transparent via-white/45 to-transparent" />
          </div>
        </div>

        {/* Scale Ticks */}
        <div className="mt-2 flex items-center justify-between font-mono text-[10px] text-slate-500">
          <span>00%</span>
          <span>25%</span>
          <span>50%</span>
          <span>75%</span>
          <span className={progress === 100 ? 'font-semibold text-[#b6ff3b]' : ''}>100%</span>
        </div>
      </div>
    </motion.div>
  );
}
