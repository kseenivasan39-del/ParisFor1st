import React from 'react';
import { X, ArrowUpRight, Zap, Sun, Shield, Layers, HelpCircle, PhoneCall } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenContact: () => void;
}

export const MobileMenu: React.FC<MobileMenuProps> = ({
  isOpen,
  onClose,
  activeTab,
  setActiveTab,
  onOpenContact,
}) => {
  if (!isOpen) return null;

  const links = [
    { label: 'Home', desc: 'Overview & solar impact' },
    { label: 'Solutions', desc: 'Commercial rooftops, carports & BESS' },
    { label: 'Projects', desc: 'European solar parks & case studies' },
    { label: 'About us', desc: 'Our mission, team & ESG leadership' },
    { label: 'Contact', desc: 'Get in touch with solar engineers' },
  ];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex justify-end">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/80 backdrop-blur-sm"
        />

        {/* Drawer */}
        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className="relative w-full max-w-md bg-zinc-950 border-l border-white/15 h-full p-6 sm:p-8 flex flex-col justify-between z-10 text-white overflow-y-auto"
        >
          <div>
            {/* Header */}
            <div className="flex items-center justify-between pb-6 border-b border-white/10">
              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-full bg-white text-black flex items-center justify-center font-bold text-xs">
                  S
                </div>
                <span className="font-extrabold text-lg tracking-[0.18em] uppercase">
                  SUNROCK
                </span>
              </div>
              <button
                id="close-mobile-menu-btn"
                onClick={onClose}
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Navigation links */}
            <div className="mt-8 space-y-2">
              {links.map((link) => {
                const isActive = activeTab === link.label;
                return (
                  <button
                    key={link.label}
                    id={`mobile-nav-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
                    onClick={() => {
                      setActiveTab(link.label);
                      onClose();
                      if (link.label === 'Contact') {
                        onOpenContact();
                      }
                    }}
                    className={`w-full text-left p-4 rounded-2xl transition-all cursor-pointer flex items-center justify-between group ${
                      isActive
                        ? 'bg-white text-black font-bold shadow-lg'
                        : 'bg-white/5 hover:bg-white/10 text-white'
                    }`}
                  >
                    <div>
                      <div className="text-lg font-semibold tracking-tight">{link.label}</div>
                      <div className={`text-xs mt-0.5 ${isActive ? 'text-black/70 font-normal' : 'text-white/50'}`}>
                        {link.desc}
                      </div>
                    </div>
                    <ArrowUpRight className={`w-5 h-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${isActive ? 'text-black' : 'text-white/40'}`} />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Bottom CTA in Drawer */}
          <div className="pt-6 border-t border-white/10 mt-8">
            <button
              id="mobile-drawer-cta-btn"
              onClick={() => {
                onClose();
                onOpenContact();
              }}
              className="w-full flex items-center justify-center gap-2 py-3.5 px-6 rounded-full bg-white hover:bg-neutral-100 text-black font-bold text-base shadow-xl transition-all cursor-pointer"
            >
              <span>Let&apos;s Talk Solar Solutions</span>
              <div className="w-7 h-7 rounded-full bg-[#0052FF] text-white flex items-center justify-center">
                <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
              </div>
            </button>

            <div className="mt-4 text-center text-xs text-white/40">
              Clean Energy Infrastructure Europe • Amsterdam • Frankfurt • Paris
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
