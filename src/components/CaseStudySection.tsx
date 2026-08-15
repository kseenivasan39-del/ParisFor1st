import React from 'react';
import { motion } from 'motion/react';

interface Metric {
  value: string;
  label: string;
}

export const CaseStudySection: React.FC = () => {
  const metrics: Metric[] = [
    {
      value: '$15-25',
      label: 'CPL',
    },
    {
      value: '263',
      label: 'VIP conversation leads',
    },
    {
      value: '11.11X',
      label: 'ROAS for Crash Course',
    },
  ];

  return (
    <section
      id="case-study-section"
      className="relative w-full bg-transparent text-white py-24 sm:py-32 px-6 sm:px-10 lg:px-14 border-t border-white/[0.08] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex items-center gap-2 mb-10 sm:mb-14">
          <span className="w-2 h-2 rounded-full bg-[#0052FF]" />
          <span className="text-xs sm:text-sm font-semibold tracking-wider text-[#0052FF] uppercase font-['DM_Sans',sans-serif]">
            Client Success Story
          </span>
        </div>

        {/* Case Study Grid: Left Photo Card + Right Blue Gradient Story Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
          
          {/* Left Column: Portrait Card */}
          <motion.div
            id="testimonial-author-card"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-4 relative rounded-[28px] overflow-hidden border border-white/10 bg-[#141414] min-h-[380px] sm:min-h-[440px] lg:min-h-full shadow-2xl flex flex-col justify-end group"
          >
            {/* Author Portrait Image */}
            <img
              src="/elif.png"
              alt="Elif - Verified Partner"
              className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
              referrerPolicy="no-referrer"
            />
            {/* Subtle Gradient Overlay at the base for contrast */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />

            <div className="relative z-10 p-6 sm:p-7">
              <span className="inline-block px-3 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-xs font-semibold text-white tracking-wide">
                Verified Partner
              </span>
            </div>
          </motion.div>

          {/* Right Column: Blue Gradient Case Study & Metrics Card */}
          <motion.div
            id="testimonial-content-card"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="lg:col-span-8 relative rounded-[28px] border border-blue-500/20 bg-gradient-to-br from-[#002B7A]/50 via-[#0047CC]/25 to-[#001438]/70 backdrop-blur-2xl p-7 sm:p-10 lg:p-12 shadow-2xl overflow-hidden flex flex-col justify-between"
          >
            {/* Blue Color Ambient Aura Glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-16 -right-16 w-80 sm:w-96 h-80 sm:h-96 bg-[#0052FF]/30 blur-[90px] rounded-full"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-12 -left-12 w-64 h-64 bg-[#003B95]/30 blur-[80px] rounded-full"
            />

            {/* Top: Uppercase High-Impact Quote */}
            <div className="relative z-10 mb-10 sm:mb-12">
              <blockquote className="text-xl sm:text-2xl md:text-[26px] lg:text-[28px] font-normal leading-[1.3] text-white tracking-tight font-['DM_Sans',sans-serif]">
                &laquo;I WASTED MY TIME WITH OTHER AGENCIES, BUT WITH OMNI, WE INCREASED OUR REVENUE AND GOT MORE STUDENTS WITH LOW CPL AND HIGH ROAS&raquo;
              </blockquote>
            </div>

            {/* Middle: 3 Key Metrics Columns */}
            <div className="relative z-10 grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 pt-8 border-t border-white/10 mb-10 sm:mb-12">
              {metrics.map((metric, idx) => (
                <div key={idx} className="flex flex-col">
                  <span className="text-3xl sm:text-4xl md:text-5xl font-normal tracking-tight text-white mb-2 font-['DM_Sans',sans-serif]">
                    {metric.value}
                  </span>
                  <span className="text-xs sm:text-[13px] uppercase tracking-wider text-white/65 font-medium">
                    {metric.label}
                  </span>
                </div>
              ))}
            </div>

            {/* Bottom: Author Name & Company Signature */}
            <div className="relative z-10 flex flex-col">
              <span className="text-sm sm:text-base font-bold text-white tracking-wider uppercase font-['DM_Sans',sans-serif]">
                — BERNICE TAY
              </span>
              <span className="text-xs sm:text-sm text-white/60 font-normal mt-0.5">
                Bright Culture
              </span>
            </div>

          </motion.div>

        </div>

      </div>
    </section>
  );
};
