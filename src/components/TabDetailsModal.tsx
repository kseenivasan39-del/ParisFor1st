import React from 'react';
import { X, Sun, Shield, Layers, Award, ArrowUpRight, Zap, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface TabDetailsModalProps {
  tab: string | null;
  onClose: () => void;
  onOpenContact: () => void;
}

export const TabDetailsModal: React.FC<TabDetailsModalProps> = ({
  tab,
  onClose,
  onOpenContact,
}) => {
  if (!tab || tab === 'Home') return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/85 backdrop-blur-md"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-3xl bg-zinc-950 border border-white/20 rounded-3xl p-6 sm:p-8 shadow-2xl z-10 text-white overflow-hidden"
        >
          <button
            onClick={onClose}
            className="absolute top-6 right-6 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          {tab === 'Solutions' && (
            <div>
              <div className="flex items-center gap-2 text-blue-400 text-xs font-semibold uppercase tracking-wider mb-2">
                <Sun className="w-4 h-4" />
                <span>Enterprise Solar Infrastructure</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white mb-4">
                Tailor-Made Solar Solutions for Europe
              </h2>
              <p className="text-white/70 text-sm sm:text-base leading-relaxed mb-6">
                From logistics hubs and multi-hectare industrial rooftops to advanced battery storage (BESS) and high-speed EV charging hubs, Sunrock delivers end-to-end clean power.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                <div className="bg-white/5 border border-white/10 rounded-2xl p-4">
                  <div className="w-8 h-8 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center mb-3">
                    <Layers className="w-4 h-4" />
                  </div>
                  <h3 className="font-bold text-sm text-white mb-1">Rooftop Solar</h3>
                  <p className="text-xs text-white/60">Turn idle roof area into profitable clean energy assets with zero upfront CAPEX.</p>
                </div>
                <div className="bg-white/5 border border-white/10 rounded-2xl p-4">
                  <div className="w-8 h-8 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center mb-3">
                    <Zap className="w-4 h-4" />
                  </div>
                  <h3 className="font-bold text-sm text-white mb-1">Battery Storage (BESS)</h3>
                  <p className="text-xs text-white/60">Mitigate grid congestion and capture high-value peak energy arbitrage 24/7.</p>
                </div>
                <div className="bg-white/5 border border-white/10 rounded-2xl p-4">
                  <div className="w-8 h-8 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center mb-3">
                    <Shield className="w-4 h-4" />
                  </div>
                  <h3 className="font-bold text-sm text-white mb-1">Solar Carports</h3>
                  <p className="text-xs text-white/60">Dual-use parking canopies with integrated fast EV fleet charging stations.</p>
                </div>
              </div>

              <div className="flex justify-end gap-3">
                <button
                  onClick={onClose}
                  className="px-5 py-2.5 rounded-full text-xs font-medium text-white/70 hover:text-white"
                >
                  Close
                </button>
                <button
                  onClick={() => {
                    onClose();
                    onOpenContact();
                  }}
                  className="px-6 py-2.5 rounded-full bg-white text-black font-semibold text-xs flex items-center gap-1.5"
                >
                  <span>Explore for Your Business</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}

          {tab === 'Projects' && (
            <div>
              <div className="flex items-center gap-2 text-blue-400 text-xs font-semibold uppercase tracking-wider mb-2">
                <Award className="w-4 h-4" />
                <span>Selected Landmark Installations</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white mb-4">
                Powering Leading European Enterprises
              </h2>
              <p className="text-white/70 text-sm sm:text-base leading-relaxed mb-6">
                Over 946 GWh generated across the Netherlands, Germany, France, and Belgium.
              </p>

              <div className="space-y-3 mb-6">
                <div className="bg-white/5 border border-white/10 rounded-2xl p-4 flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold text-sm text-white">Bleiswijk Mega Logistics Hub</h3>
                    <p className="text-xs text-white/60">25 MWp Rooftop System • 48,000 Panels • South Holland</p>
                  </div>
                  <span className="text-xs px-3 py-1 bg-emerald-500/20 text-emerald-300 rounded-full font-medium">Active Grid</span>
                </div>
                <div className="bg-white/5 border border-white/10 rounded-2xl p-4 flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold text-sm text-white">Frankfurt Distribution Center</h3>
                    <p className="text-xs text-white/60">14 MWp Rooftop + 10 MWh BESS Storage • Hesse, Germany</p>
                  </div>
                  <span className="text-xs px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full font-medium">BESS Hybrid</span>
                </div>
              </div>

              <div className="flex justify-end gap-3">
                <button
                  onClick={onClose}
                  className="px-5 py-2.5 rounded-full text-xs font-medium text-white/70 hover:text-white"
                >
                  Close
                </button>
                <button
                  onClick={() => {
                    onClose();
                    onOpenContact();
                  }}
                  className="px-6 py-2.5 rounded-full bg-white text-black font-semibold text-xs flex items-center gap-1.5"
                >
                  <span>Submit Project RFP</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}

          {tab === 'About us' && (
            <div>
              <div className="flex items-center gap-2 text-blue-400 text-xs font-semibold uppercase tracking-wider mb-2">
                <Sun className="w-4 h-4" />
                <span>Our Heritage & Vision</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white mb-4">
                Accelerating Europe&apos;s Clean Energy Transition
              </h2>
              <p className="text-white/70 text-sm sm:text-base leading-relaxed mb-6">
                Founded with a singular mission: to make large-scale solar energy simple, reliable, and financially advantageous for asset owners across Europe.
              </p>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-white/5 border border-white/10 rounded-2xl p-4">
                  <div className="text-2xl font-bold text-white mb-1">946+ GWh</div>
                  <div className="text-xs text-white/60">Renewable energy produced to date</div>
                </div>
                <div className="bg-white/5 border border-white/10 rounded-2xl p-4">
                  <div className="text-2xl font-bold text-white mb-1">525,555+</div>
                  <div className="text-xs text-white/60">People positively impacted</div>
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  onClick={onClose}
                  className="px-6 py-2.5 rounded-full bg-white text-black font-semibold text-xs"
                >
                  Got It
                </button>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
