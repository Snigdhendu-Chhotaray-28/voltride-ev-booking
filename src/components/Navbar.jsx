import { motion } from 'framer-motion';
import { ArrowUpRight, RotateCcw, Zap } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Fleet', href: '#fleet' },
  { label: 'Stations', href: '#stations' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Pricing', href: '#pricing' },
];

export default function Navbar({ isRevealed, onReplayIntro, onBookNow }) {
  return (
    <motion.header
      initial={{ opacity: 0, y: -18 }}
      animate={isRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: -18 }}
      transition={{ duration: 0.7, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-0 z-30 px-4 pt-4 sm:px-8 sm:pt-5"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between rounded-2xl border border-white/[0.08] bg-[#0a0d12]/70 px-4 py-2.5 shadow-[0_12px_40px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:px-6">
        {/* Brand */}
        <a href="#top" className="group flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#b6ff3b]/30 bg-[#b6ff3b]/10 text-[#b6ff3b] transition-transform duration-300 group-hover:scale-105">
            <Zap className="h-4.5 w-4.5 fill-current" />
          </div>
          <span className="font-display text-lg font-bold tracking-tight text-white">
            Volt<span className="text-[#b6ff3b]">Ride</span>
          </span>
        </a>

        {/* Navigation */}
        <nav className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-medium text-slate-300 transition-colors hover:text-[#b6ff3b]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <button
            type="button"
            onClick={onReplayIntro}
            title="Replay 0%–100% loading intro"
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-[#b6ff3b]/40 hover:text-white"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Replay Intro</span>
          </button>

          <button
            type="button"
            onClick={onBookNow}
            className="group inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#b6ff3b] px-4 py-2 text-xs font-semibold text-[#07090d] transition-all hover:bg-[#c8ff66] hover:shadow-[0_0_24px_rgba(182,255,59,0.45)] sm:text-sm"
          >
            <span>Book EV</span>
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </button>
        </div>
      </div>
    </motion.header>
  );
}
