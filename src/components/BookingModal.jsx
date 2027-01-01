import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, MapPin, X, Zap } from 'lucide-react';
import { useState } from 'react';
import { ALL_VEHICLES } from '../data/fleet';

export default function BookingModal({ isOpen, query, onClose }) {
  const [bookedId, setBookedId] = useState(null);

  const filtered = query?.vehicleClass
    ? ALL_VEHICLES.filter((v) => v.type.toLowerCase() === query.vehicleClass.toLowerCase())
    : ALL_VEHICLES;

  const list = filtered.length > 0 ? filtered : ALL_VEHICLES;

  const handleClose = () => {
    setBookedId(null);
    onClose?.();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-40 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="absolute inset-0 bg-black/75 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 14 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-2xl overflow-hidden rounded-3xl border border-white/10 bg-[#0c1017] shadow-[0_32px_90px_rgba(0,0,0,0.8)]"
          >
            <div className="flex items-start justify-between border-b border-white/[0.08] px-6 py-5">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#b6ff3b]">
                  Instant EV Match
                </p>
                <h3 className="mt-1 font-display text-2xl font-bold text-white">
                  Available Vehicles
                </h3>
                <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-slate-400">
                  <MapPin className="h-3.5 w-3.5 text-[#b6ff3b]" />
                  {query?.location || 'Central Metro Hub'}
                  {query?.date ? ` • ${query.date}` : ''}
                </p>
              </div>
              <button
                type="button"
                onClick={handleClose}
                className="cursor-pointer rounded-xl border border-white/10 p-2 text-slate-400 transition-colors hover:text-white"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>

            <div className="max-h-[60vh] space-y-3 overflow-y-auto p-6">
              {list.map((ev) => {
                const isBooked = bookedId === ev.id;
                return (
                  <div
                    key={ev.id}
                    className={`flex flex-col justify-between gap-4 rounded-2xl border p-4 transition-all sm:flex-row sm:items-center ${
                      isBooked
                        ? 'border-[#b6ff3b]/50 bg-[#b6ff3b]/[0.08]'
                        : 'border-white/[0.08] bg-white/[0.03]'
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="font-display text-base font-bold text-white">{ev.name}</h4>
                        <span className="inline-flex items-center gap-1 rounded-md bg-[#b6ff3b]/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#b6ff3b]">
                          <Zap className="h-3 w-3 fill-current" />
                          {ev.battery}%
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-slate-400">
                        {ev.distance} • {ev.range} km range • {ev.chargeSpeed} fast charge
                      </p>
                    </div>

                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <p className="font-display text-lg font-bold text-white">
                          ${ev.pricePerHr}
                          <span className="text-xs font-normal text-slate-400">/hr</span>
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => setBookedId(ev.id)}
                        className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition-all ${
                          isBooked
                            ? 'bg-emerald-500/20 text-emerald-300'
                            : 'bg-[#b6ff3b] text-[#07090d] hover:bg-[#c8ff66]'
                        }`}
                      >
                        {isBooked ? (
                          <>
                            <CheckCircle2 className="h-4 w-4" />
                            <span>Reserved</span>
                          </>
                        ) : (
                          <span>Reserve Now</span>
                        )}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
