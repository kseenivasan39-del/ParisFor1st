import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Zap, TrendingUp, Layers, Users2 } from 'lucide-react';

interface StudioCard {
  id: string;
  tag: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  heightClass: string;
  delay: number;
}

export const AboutStudioSection: React.FC = () => {
  const cards: StudioCard[] = [
    {
      id: 'strategy',
      tag: 'Strategy',
      title: 'Bold strategies that shape identities',
      description: 'We craft concepts that define unique brands and strengthen their presence.',
      icon: <Zap className="w-4 h-4 fill-[#0052FF] text-[#0052FF]" />,
      heightClass: 'md:min-h-[380px]',
      delay: 0.1,
    },
    {
      id: 'growth',
      tag: 'Growth',
      title: 'Driving measurable growth through impact',
      description: 'Focused on reach, engagement, and real sales — not empty noise.',
      icon: <TrendingUp className="w-4 h-4 text-[#0052FF]" />,
      heightClass: 'md:min-h-[340px] md:mt-8',
      delay: 0.2,
    },
    {
      id: 'creative',
      tag: 'Creative',
      title: 'Creative processes with rapid delivery',
      description: 'Ideas turn into results fast, without losing quality or relevance.',
      icon: <Layers className="w-4 h-4 text-[#0052FF]" />,
      heightClass: 'md:min-h-[380px]',
      delay: 0.3,
    },
    {
      id: 'team',
      tag: 'Powerful',
      title: 'A dedicated team behind success',
      description: 'Our experts guide every step, from launch to scale.',
      icon: <Users2 className="w-4 h-4 text-[#0052FF]" />,
      heightClass: 'md:min-h-[340px] md:mt-8',
      delay: 0.4,
    },
  ];

  return (
    <section
      id="about-studio-section"
      className="relative w-full bg-transparent text-white py-24 sm:py-32 px-6 sm:px-10 lg:px-14 border-t border-white/[0.08] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto flex flex-col">
        
        {/* Top Header Block: Tag + Asymmetrical Display Headline + Subtext */}
        <div className="flex flex-col items-start max-w-5xl mb-16 sm:mb-20">
          {/* Eyebrow Label */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="flex items-center gap-2 mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-[#E52E2E]" />
            <span className="text-xs sm:text-sm font-semibold tracking-wider text-[#E52E2E] uppercase font-['DM_Sans',sans-serif]">
              About studio
            </span>
          </motion.div>

          {/* Main Statement Headline */}
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-[56px] font-medium leading-[1.18] tracking-tight text-white mb-6"
          >
            <span className="text-white font-bold">Kinetic Studio</span>{' '}
            <span className="text-white/80">— is an SMM agency of bold creators that delivers the power of social media with cutting-edge strategy</span>
          </motion.h2>

          {/* Subtext */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.18 }}
            className="text-sm sm:text-base text-white/60 max-w-2xl font-normal leading-relaxed"
          >
            We blend creative vision with strategic precision to scale brands, cultivate dedicated communities, and drive meaningful cultural relevance.
          </motion.p>
        </div>

        {/* 4 Cards Grid - Styled consistently with Banner Cards */}
        <div
          id="studio-cards-grid"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 items-start"
        >
          {cards.map((card) => (
            <motion.div
              key={card.id}
              id={`studio-card-${card.id}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: card.delay }}
              className={`bg-white/[0.06] border border-white/10 p-6 sm:p-7 rounded-[28px] backdrop-blur-2xl shadow-2xl hover:bg-white/[0.10] hover:border-white/20 transition-all duration-300 flex flex-col justify-between group cursor-pointer ${card.heightClass}`}
            >
              {/* Top: Pill Tag + White Icon Container */}
              <div className="flex items-center justify-between gap-3 mb-8 sm:mb-12">
                <span className="inline-block px-3.5 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-semibold text-white/90">
                  {card.tag}
                </span>

                <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-md shrink-0 transition-transform duration-300 group-hover:scale-105">
                  {card.icon}
                </div>
              </div>

              {/* Bottom: Red Accent Dot + Headline + Subtext */}
              <div className="mt-auto">
                <div className="flex items-center gap-2 mb-3">
                  <span className="w-2 h-2 rounded-full bg-[#E52E2E]" />
                  <span className="text-[11px] font-semibold text-white/40 uppercase tracking-wider">
                    Core Pillar
                  </span>
                </div>

                <h3 className="text-base sm:text-lg font-bold mb-2 text-white tracking-tight leading-snug">
                  {card.title}
                </h3>
                
                <p className="text-xs sm:text-[13px] text-white/70 leading-relaxed font-normal">
                  {card.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
