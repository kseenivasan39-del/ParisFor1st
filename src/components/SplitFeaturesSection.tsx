import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, BarChart3, Globe2, Cpu } from 'lucide-react';

interface FeatureCardItem {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

export const SplitFeaturesSection: React.FC = () => {
  const leftCards: FeatureCardItem[] = [
    {
      id: 'feature-1',
      title: 'Precision Audience Targeting',
      description:
        'Data-driven insights to reach high-value audiences and optimize campaign performance across every touchpoint.',
      icon: <Sparkles className="w-5 h-5 text-[#0052FF]" />,
    },
    {
      id: 'feature-2',
      title: 'Full-Funnel Analytics',
      description:
        'Real-time metrics and deep behavioral telemetry that turn raw conversion data into decisive business growth.',
      icon: <BarChart3 className="w-5 h-5 text-[#0052FF]" />,
    },
  ];

  const rightCards: FeatureCardItem[] = [
    {
      id: 'feature-3',
      title: 'Global Infrastructure & Scale',
      description:
        'Seamless deployment designed for cross-border reach, high reliability, and effortless international expansion.',
      icon: <Globe2 className="w-5 h-5 text-[#0052FF]" />,
    },
    {
      id: 'feature-4',
      title: 'Automated Optimization Engine',
      description:
        'Continuous algorithmic adjustments that maximize ROI, lower acquisition costs, and elevate overall engagement.',
      icon: <Cpu className="w-5 h-5 text-[#0052FF]" />,
    },
  ];

  return (
    <section
      id="split-features-section"
      className="relative w-full bg-transparent text-white py-24 sm:py-32 px-6 sm:px-10 lg:px-14 border-t border-white/[0.08] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto flex flex-col">
        
        {/* Section Tag */}
        <div className="flex items-center gap-2 mb-12 sm:mb-16">
          <span className="w-2 h-2 rounded-full bg-[#0052FF]" />
          <span className="text-xs sm:text-sm font-semibold tracking-wider text-[#0052FF] uppercase font-['DM_Sans',sans-serif]">
            Core Capabilities
          </span>
        </div>

        {/* 3-Column Split Layout: 2 Left Cards | Empty Center Space for Visual | 2 Right Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 sm:gap-8 items-center">
          
          {/* Left Column: 2 Stacked Cards */}
          <div className="md:col-span-1 lg:col-span-4 flex flex-col gap-6">
            {leftCards.map((card, index) => (
              <motion.div
                key={card.id}
                id={`split-card-${card.id}`}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="bg-white/[0.06] border border-white/10 p-5 sm:p-6 rounded-[24px] backdrop-blur-2xl shadow-2xl hover:bg-white/[0.10] hover:border-white/20 transition-all duration-300 cursor-pointer"
              >
                {/* White square icon container (Same as Banner Cards) */}
                <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center mb-3 shadow-md">
                  {card.icon}
                </div>

                <h3 className="text-sm sm:text-base font-bold mb-1.5 text-white tracking-tight">
                  {card.title}
                </h3>
                <p className="text-xs sm:text-[13px] text-white/70 leading-relaxed font-normal">
                  {card.description}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Center Column: Empty Space Reserved for Future Visual */}
          <div
            id="center-visual-empty-space"
            aria-label="Reserved space for visual"
            className="hidden lg:block lg:col-span-4 min-h-[380px] w-full"
          >
            {/* Kept empty as requested */}
          </div>

          {/* Right Column: 2 Stacked Cards */}
          <div className="md:col-span-1 lg:col-span-4 flex flex-col gap-6">
            {rightCards.map((card, index) => (
              <motion.div
                key={card.id}
                id={`split-card-${card.id}`}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="bg-white/[0.06] border border-white/10 p-5 sm:p-6 rounded-[24px] backdrop-blur-2xl shadow-2xl hover:bg-white/[0.10] hover:border-white/20 transition-all duration-300 cursor-pointer"
              >
                {/* White square icon container (Same as Banner Cards) */}
                <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center mb-3 shadow-md">
                  {card.icon}
                </div>

                <h3 className="text-sm sm:text-base font-bold mb-1.5 text-white tracking-tight">
                  {card.title}
                </h3>
                <p className="text-xs sm:text-[13px] text-white/70 leading-relaxed font-normal">
                  {card.description}
                </p>
              </motion.div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};
