import { motion } from 'framer-motion';
import { ArrowUpRight, BatteryCharging, MapPin, Shield, Zap } from 'lucide-react';
import { ALL_VEHICLES } from '../data/fleet';

const FEATURES = [
  {
    icon: MapPin,
    title: 'Live Fleet Radar',
    desc: 'Pinpoint nearby charged EVs and open bays across every metro station in real time.',
  },
  {
    icon: BatteryCharging,
    title: 'Battery Health Sync',
    desc: 'Verify live charge percentage, estimated range, and kW charger compatibility before booking.',
  },
  {
    icon: Shield,
    title: 'Digital Key & Pay',
    desc: 'Reserve in under 30 seconds, unlock straight from your phone, and pay seamlessly.',
  },
];

export default function FleetPreview({ onReserveVehicle }) {
  return (
    <section
      id="fleet"
      className="relative border-t border-white/[0.06] bg-[#07090d] px-4 py-20 sm:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#b6ff3b]">
              Live Electric Fleet
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Ready to Unlock Right Now
            </h2>
          </div>
          <p className="max-w-md text-sm text-slate-400">
            Every VoltRide vehicle is pre-checked for battery level, cabin climate, and fast-charge
            readiness before you step up.
          </p>
        </div>

        {/* Fleet Cards */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
          {ALL_VEHICLES.map((ev, index) => (
            <motion.div
              key={ev.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: index * 0.08 }}
              className="group flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#0c1017] p-5 transition-all hover:border-[#b6ff3b]/35 hover:bg-[#101620]"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-slate-300">
                    {ev.type}
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-[#b6ff3b]">
                    <Zap className="h-3.5 w-3.5 fill-current" />
                    {ev.battery}%
                  </span>
                </div>

                <h3 className="mt-4 font-display text-lg font-bold text-white">{ev.name}</h3>
                <p className="mt-1 text-xs text-slate-400">{ev.station}</p>

                {/* Battery Bar */}
                <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-[#b6ff3b]"
                    style={{ width: `${ev.battery}%` }}
                  />
                </div>

                <div className="mt-3 flex items-center justify-between font-mono text-[11px] text-slate-400">
                  <span>{ev.range} km range</span>
                  <span>{ev.chargeSpeed}</span>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-white/[0.07] pt-4">
                <div>
                  <span className="font-display text-xl font-bold text-white">${ev.pricePerHr}</span>
                  <span className="text-xs text-slate-400">/hr</span>
                </div>
                <button
                  type="button"
                  onClick={() => onReserveVehicle?.(ev)}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-xl border border-[#b6ff3b]/30 bg-[#b6ff3b]/10 px-3 py-1.5 text-xs font-semibold text-[#b6ff3b] transition-all group-hover:bg-[#b6ff3b] group-hover:text-[#07090d]"
                >
                  <span>Reserve</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Platform Highlights */}
        <div
          id="how-it-works"
          className="mt-16 grid grid-cols-1 gap-5 border-t border-white/[0.06] pt-14 md:grid-cols-3"
        >
          {FEATURES.map((feat) => {
            const Icon = feat.icon;
            return (
              <div
                key={feat.title}
                className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-6"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#b6ff3b]/10 text-[#b6ff3b]">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold text-white">
                  {feat.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{feat.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
