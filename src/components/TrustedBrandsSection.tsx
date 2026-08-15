import React from 'react';
import { motion } from 'motion/react';

interface Brand {
  id: string;
  name: string;
  logo: React.ReactNode;
}

export const TrustedBrandsSection: React.FC = () => {
  const brands: Brand[] = [
    {
      id: 'condon-construction',
      name: 'Condon Construction',
      logo: (
        <div className="flex flex-col items-center justify-center gap-1.5 group-hover:opacity-100 opacity-70 transition-opacity">
          <svg className="w-8 h-8 text-white fill-current" viewBox="0 0 40 40">
            <path d="M20 4L34 12V28L20 36L6 28V12L20 4ZM20 9L11 14.5V25.5L20 31L29 25.5V14.5L20 9Z" fill="white" />
            <path d="M15 18H25V22H15V18Z" fill="white" />
          </svg>
          <div className="text-center">
            <span className="block text-xs font-black tracking-[0.25em] text-white uppercase font-['DM_Sans',sans-serif]">CONDON</span>
            <span className="block text-[8px] tracking-[0.3em] text-white/60 uppercase font-['DM_Sans',sans-serif]">CONSTRUCTION</span>
          </div>
        </div>
      ),
    },
    {
      id: 'morrison-construction',
      name: 'Morrison Construction',
      logo: (
        <div className="flex items-center gap-2.5 group-hover:opacity-100 opacity-70 transition-opacity">
          <div className="text-left font-['DM_Sans',sans-serif]">
            <div className="flex items-center gap-1">
              <span className="text-sm font-bold text-white tracking-tight">Morrison</span>
              <span className="w-2.5 h-2.5 rounded-full bg-[#E52E2E] inline-block shadow-sm"></span>
            </div>
            <span className="block text-[11px] font-semibold text-white/80 tracking-wide">Construction</span>
          </div>
        </div>
      ),
    },
    {
      id: 'skyline-architects',
      name: 'Skyline Architects',
      logo: (
        <div className="flex flex-col items-center justify-center gap-1 group-hover:opacity-100 opacity-70 transition-opacity">
          <svg className="w-8 h-7 text-white" viewBox="0 0 40 32" fill="none" stroke="currentColor" strokeWidth="1.5">
            <rect x="14" y="4" width="12" height="24" rx="1" />
            <rect x="4" y="12" width="8" height="16" rx="1" />
            <rect x="28" y="10" width="8" height="18" rx="1" />
            <line x1="18" y1="8" x2="22" y2="8" strokeWidth="2" />
            <line x1="18" y1="13" x2="22" y2="13" strokeWidth="2" />
            <line x1="18" y1="18" x2="22" y2="18" strokeWidth="2" />
            <path d="M2 30H38" strokeWidth="2" />
          </svg>
          <span className="text-[9px] font-bold tracking-[0.2em] text-white/80 uppercase font-['DM_Sans',sans-serif]">VALIANT TOWERS</span>
        </div>
      ),
    },
    {
      id: 'apex-infra',
      name: 'Apex Infrastructure',
      logo: (
        <div className="flex items-center gap-2 group-hover:opacity-100 opacity-70 transition-opacity">
          <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 2L2 22H22L12 2Z" />
            <path d="M12 8L7 18H17L12 8Z" fill="white" />
          </svg>
          <span className="text-xs font-extrabold tracking-widest text-white uppercase font-['DM_Sans',sans-serif]">APEX GROUP</span>
        </div>
      ),
    },
    {
      id: 'lumina-studios',
      name: 'Lumina Global',
      logo: (
        <div className="flex items-center gap-2 group-hover:opacity-100 opacity-70 transition-opacity">
          <div className="w-5 h-5 rounded-full border-2 border-white flex items-center justify-center">
            <div className="w-2 h-2 rounded-full bg-white"></div>
          </div>
          <span className="text-xs font-semibold tracking-wider text-white font-['DM_Sans',sans-serif]">LUMINA</span>
        </div>
      ),
    },
  ];

  return (
    <section
      id="trusted-brands-section"
      className="relative w-full bg-transparent text-white py-24 sm:py-32 px-6 sm:px-10 lg:px-14 overflow-hidden border-t border-white/[0.08]"
    >
      {/* Atmospheric Ambient Aura Glow Behind Headline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] sm:w-[850px] h-[350px] sm:h-[450px] opacity-40 blur-[130px] rounded-full bg-gradient-to-tr from-amber-600/30 via-orange-500/20 to-blue-600/20"
      />

      <div className="relative z-10 max-w-5xl mx-auto flex flex-col items-center text-center">
        
        {/* Main Headline in Italicized Serif & Display Typography */}
        <motion.h2
          id="trusted-brands-headline"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-4xl sm:text-6xl md:text-7xl lg:text-[76px] font-normal leading-[1.1] tracking-tight text-white mb-6 select-none"
        >
          <span className="font-['Instrument_Serif',serif] italic block font-normal text-white drop-shadow-sm">
            Proudly Trusted
          </span>
          <span className="font-['Instrument_Serif',serif] italic block font-normal text-white drop-shadow-sm">
            by Leading Brands
          </span>
          <span className="font-['Instrument_Serif',serif] italic inline-flex items-baseline justify-center font-normal text-white drop-shadow-sm">
            Across Industries
            <span
              id="registered-trademark-symbol"
              className="text-[#E52E2E] text-xl sm:text-2xl md:text-3xl font-sans not-italic font-bold ml-1.5 align-top inline-block"
              title="Registered Trademark"
            >
              ®
            </span>
          </span>
        </motion.h2>

        {/* Subtext with Italic Lead Line + DM Sans Body */}
        <motion.div
          id="trusted-brands-subtext"
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="max-w-xl mx-auto mb-16 sm:mb-20 text-center"
        >
          <p className="font-['Instrument_Serif',serif] italic text-lg sm:text-xl text-white/90 mb-1 leading-snug">
            We&apos;ve partnered with leading
          </p>
          <p className="font-['DM_Sans',sans-serif] text-sm sm:text-base text-white/65 font-normal leading-relaxed">
            brands to deliver innovative and impactful architectural solutions
          </p>
        </motion.div>

        {/* Brand Logos Row */}
        <motion.div
          id="brand-logos-container"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="w-full pt-6 border-t border-white/[0.08]"
        >
          <div className="flex flex-wrap items-center justify-center sm:justify-between gap-8 sm:gap-12 md:gap-16 px-4">
            {brands.map((brand) => (
              <div
                key={brand.id}
                id={`brand-logo-${brand.id}`}
                className="group cursor-default py-2 transition-transform duration-300 hover:scale-105"
                title={brand.name}
              >
                {brand.logo}
              </div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
};
