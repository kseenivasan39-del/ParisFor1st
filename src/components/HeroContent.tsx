import React from 'react';
import { motion } from 'motion/react';

interface HeroContentProps {
  onCtaClick: () => void;
}

export const HeroContent: React.FC<HeroContentProps> = ({ onCtaClick }) => {
  return (
    <div
      id="hero-main-content"
      className="relative z-20 flex flex-col items-center justify-center text-center px-6 sm:px-10 lg:px-12 max-w-4xl mx-auto my-auto mt-6 sm:mt-8 md:mt-10 lg:mt-12 py-2"
    >
      {/* Main Headline (54px, medium weight) */}
      <motion.h1
        id="hero-headline"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="text-3xl sm:text-4xl md:text-[48px] lg:text-[54px] leading-[1.12] font-medium max-w-3xl tracking-tight text-white mb-3"
      >
        Experience Paris Like<br className="hidden sm:inline" /> Never Before
      </motion.h1>

      {/* Sub-headline */}
      <motion.p
        id="hero-subheadline"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.08 }}
        className="text-sm sm:text-base text-white/70 font-normal max-w-2xl mb-5 leading-relaxed"
      >
        From iconic landmarks to hidden cafés and unforgettable moments, we create journeys that feel effortless and memorable
      </motion.p>

      {/* Signature Pill CTA Button with embedded blue circle arrow */}
      <motion.div
        id="hero-cta-wrapper"
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, delay: 0.15 }}
      >
        <button
          id="cta-explore-tours-btn"
          onClick={onCtaClick}
          className="inline-flex items-center pl-6 sm:pl-7 pr-2 sm:pr-2.5 py-2 bg-white text-black font-semibold text-sm sm:text-base rounded-full shadow-2xl hover:bg-neutral-100 transition-all duration-200 group cursor-pointer"
        >
          <span className="mr-3 tracking-tight">Explore tours</span>
          <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#0052FF] text-white flex items-center justify-center transition-transform duration-200 group-hover:scale-105">
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="white"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="7" y1="17" x2="17" y2="7"></line>
              <polyline points="7 7 17 7 17 17"></polyline>
            </svg>
          </div>
        </button>
      </motion.div>
    </div>
  );
};



