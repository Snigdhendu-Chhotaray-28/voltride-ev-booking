import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  BatteryCharging,
  Calendar,
  Car,
  ChevronDown,
  Gauge,
  MapPin,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import { HERO_STATS, PICKUP_LOCATIONS, VEHICLE_CLASSES } from '../data/fleet';

const revealContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.09,
      delayChildren: 0.24,
    },
  },
};

const revealItem = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.72, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Hero({ isRevealed, onSearchEVs }) {
  const [location, setLocation] = useState(PICKUP_LOCATIONS[0]);
  const [selectedClass, setSelectedClass] = useState('sedan');
  const [pickupDate, setPickupDate] = useState(() => {
    const d = new Date();
    return d.toISOString().slice(0, 10);
  });

  const activeClass =
    VEHICLE_CLASSES.find((item) => item.id === selectedClass) || VEHICLE_CLASSES[0];

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearchEVs?.({ location, vehicleClass: selectedClass, date: pickupDate });
  };

  return (
    <section
      id="top"
      className="relative flex min-h-screen w-full items-center overflow-hidden bg-[#07090d] pt-24 pb-14 lg:pt-28 lg:pb-16"
    >
      {/* Background EV Studio Photograph with subtle zoom-settle as preloader lifts */}
      <motion.div
        initial={{ scale: 1.07, opacity: 0.85 }}
        animate={isRevealed ? { scale: 1, opacity: 1 } : { scale: 1.07, opacity: 0.85 }}
        transition={{ duration: 1.35, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute inset-0"
      >
        <img
          src="/images/hero-ev.jpg"
          alt="VoltRide electric vehicle studio view"
          className="h-full w-full object-cover object-[72%_center] sm:object-[68%_center]"
        />
        {/* Layered vignettes so left typography stays razor-sharp */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#07090d] via-[#07090d]/82 to-[#07090d]/15" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#07090d] via-transparent to-[#07090d]/55" />
      </motion.div>

      {/* Subtle architectural grid overlay */}
      <div className="ev-grid-bg pointer-events-none absolute inset-0 opacity-25" />

      {/* Main Content Container */}
      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-8 lg:grid-cols-12 lg:gap-8">
        {/* Left Column — Headline + Quick Booking Console */}
        <motion.div
          variants={revealContainer}
          initial="hidden"
          animate={isRevealed ? 'visible' : 'hidden'}
          className="lg:col-span-7"
        >
          {/* Live Status Badge */}
          <motion.div variants={revealItem} className="mb-6 inline-flex">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[#b6ff3b]/25 bg-[#b6ff3b]/[0.08] px-3.5 py-1.5 backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping-soft absolute inline-flex h-full w-full rounded-full bg-[#b6ff3b]" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#b6ff3b]" />
              </span>
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#d9ff85]">
                142 EVs Online Nearby • Instant Unlock
              </span>
            </div>
          </motion.div>

          {/* Animated Hero Headline */}
          <motion.h1
            variants={revealItem}
            className="font-display text-[clamp(2.65rem,5.4vw,4.9rem)] font-bold leading-[1.02] tracking-[-0.03em] text-white"
          >
            Drive the Future.
            <br />
            <span className="bg-gradient-to-r from-[#b6ff3b] via-[#d7ff82] to-emerald-400 bg-clip-text text-transparent">
              Book Electric
            </span>{' '}
            in Seconds.
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            variants={revealItem}
            className="mt-5 max-w-xl text-base leading-relaxed text-slate-300/90 sm:text-lg"
          >
            Locate nearby EVs, inspect real-time battery health, and reserve your ride with
            seamless digital unlock—powered by live fleet telemetry and fast-charge hubs.
          </motion.p>

          {/* Interactive Quick EV Booking Widget */}
          <motion.form
            variants={revealItem}
            onSubmit={handleSubmit}
            className="mt-8 rounded-2xl border border-white/[0.1] bg-[#0c1017]/80 p-4 shadow-[0_24px_80px_rgba(0,0,0,0.65)] backdrop-blur-xl sm:p-5"
          >
            {/* Vehicle Class Selector Pills */}
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex rounded-xl border border-white/[0.08] bg-black/40 p-1">
                {VEHICLE_CLASSES.map((item) => {
                  const active = item.id === selectedClass;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedClass(item.id)}
                      className={`relative cursor-pointer rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all sm:text-sm ${
                        active
                          ? 'bg-[#b6ff3b] text-[#07090d] shadow-[0_0_18px_rgba(182,255,59,0.35)]'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-4 font-mono text-xs text-slate-300">
                <span className="inline-flex items-center gap-1.5">
                  <Gauge className="h-3.5 w-3.5 text-[#b6ff3b]" />
                  Up to {activeClass.rangeKm} km
                </span>
                <span className="text-white/20">|</span>
                <span className="font-semibold text-[#b6ff3b]">
                  ${activeClass.pricePerHr}/hr
                </span>
              </div>
            </div>

            {/* Inputs Row */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-12">
              <label className="relative sm:col-span-5">
                <span className="mb-1 block font-mono text-[10px] uppercase tracking-[0.16em] text-slate-400">
                  Pickup Hub
                </span>
                <div className="relative flex items-center">
                  <MapPin className="pointer-events-none absolute left-3 h-4 w-4 text-[#b6ff3b]" />
                  <select
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="h-11 w-full cursor-pointer appearance-none rounded-xl border border-white/10 bg-white/[0.04] pl-9 pr-8 text-sm text-white outline-none transition-colors focus:border-[#b6ff3b]/60"
                  >
                    {PICKUP_LOCATIONS.map((hub) => (
                      <option key={hub} value={hub} className="bg-[#0d1117] text-white">
                        {hub}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-3 h-4 w-4 text-slate-400" />
                </div>
              </label>

              <label className="relative sm:col-span-4">
                <span className="mb-1 block font-mono text-[10px] uppercase tracking-[0.16em] text-slate-400">
                  Pickup Date
                </span>
                <div className="relative flex items-center">
                  <Calendar className="pointer-events-none absolute left-3 h-4 w-4 text-[#b6ff3b]" />
                  <input
                    type="date"
                    value={pickupDate}
                    onChange={(e) => setPickupDate(e.target.value)}
                    className="h-11 w-full rounded-xl border border-white/10 bg-white/[0.04] pl-9 pr-3 text-sm text-white outline-none transition-colors [color-scheme:dark] focus:border-[#b6ff3b]/60"
                  />
                </div>
              </label>

              <div className="flex items-end sm:col-span-3">
                <button
                  type="submit"
                  className="group flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#b6ff3b] px-4 text-sm font-bold text-[#07090d] transition-all hover:bg-[#c8ff66] hover:shadow-[0_0_28px_rgba(182,255,59,0.5)]"
                >
                  <span>Find EV</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1 text-xs text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
                Free cancellation up to 15 min
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Zap className="h-3.5 w-3.5 text-[#b6ff3b]" />
                Zero emissions • Unlimited charging
              </span>
            </div>
          </motion.form>

          {/* Compact Telemetry Metrics Strip */}
          <motion.div
            variants={revealItem}
            className="mt-8 grid max-w-lg grid-cols-3 gap-4 border-t border-white/[0.08] pt-6"
          >
            {HERO_STATS.map((stat) => (
              <div key={stat.label}>
                <p className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  {stat.value}
                </p>
                <p className="mt-0.5 text-xs text-slate-400">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Right Column — Floating Live EV Telemetry HUD Cards */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          animate={isRevealed ? { opacity: 1, x: 0 } : { opacity: 0, x: 24 }}
          transition={{ duration: 0.85, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex flex-col gap-4 lg:col-span-5 lg:h-[460px] lg:justify-between lg:pl-8"
        >
          {/* Floating Card 1: Station Charge Telemetry */}
          <div className="animate-float-slower self-start rounded-2xl border border-white/[0.1] bg-[#0c1017]/75 p-4 shadow-[0_18px_50px_rgba(0,0,0,0.5)] backdrop-blur-xl lg:ml-auto lg:w-64">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-medium text-slate-300">
                <BatteryCharging className="h-4 w-4 text-[#b6ff3b]" />
                <span>Station Telemetry</span>
              </div>
              <span className="rounded-md bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-emerald-400">
                FAST
              </span>
            </div>
            <div className="mt-3 flex items-baseline gap-1.5">
              <span className="font-display text-3xl font-bold text-white">150</span>
              <span className="font-mono text-xs text-[#b6ff3b]">kW DC</span>
            </div>
            <p className="mt-1 text-xs text-slate-400">
              10–80% rapid recharge in ~22 minutes
            </p>
          </div>

          {/* Floating Card 2: Featured Ready EV */}
          <div className="animate-float-slow rounded-2xl border border-[#b6ff3b]/20 bg-[#0c1017]/80 p-4 shadow-[0_22px_60px_rgba(0,0,0,0.65)] backdrop-blur-xl lg:ml-auto lg:w-80">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#b6ff3b]/15 text-[#b6ff3b]">
                  <Car className="h-4.5 w-4.5" />
                </div>
                <div>
                  <p className="font-display text-sm font-bold text-white">
                    Volt S1 Performance
                  </p>
                  <p className="text-[11px] text-slate-400">0.4 km • {location}</p>
                </div>
              </div>
              <span className="font-mono text-sm font-bold text-[#b6ff3b]">94%</span>
            </div>

            {/* Animated battery charge bar */}
            <div className="mt-3.5 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
              <motion.div
                initial={{ width: '0%' }}
                animate={isRevealed ? { width: '94%' } : { width: '0%' }}
                transition={{ duration: 1.2, delay: 0.75, ease: [0.22, 1, 0.36, 1] }}
                className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-[#b6ff3b] shadow-[0_0_12px_rgba(182,255,59,0.65)]"
              />
            </div>

            <div className="mt-3 flex items-center justify-between font-mono text-[11px] text-slate-300">
              <span>Range: 395 km</span>
              <span className="text-emerald-400">● Ready to Unlock</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
