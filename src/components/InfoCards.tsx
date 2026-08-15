import React from 'react';
import { motion } from 'motion/react';
import { Compass, ShieldCheck } from 'lucide-react';

interface InfoCardsProps {
  onLearnMoreEnergy?: () => void;
  onLearnMoreImpact?: () => void;
}

export const InfoCards: React.FC<InfoCardsProps> = ({
  onLearnMoreEnergy,
  onLearnMoreImpact,
}) => {
  return (
    <footer
      id="bottom-info-cards-section"
      className="relative z-20 w-full px-6 sm:px-10 lg:px-14 pb-5 sm:pb-6"
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-stretch md:items-end gap-4 sm:gap-6">
        
        {/* Bottom Left Card: Authentic Paris Experiences */}
        <motion.div
          id="card-authentic-paris-experiences"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.2 }}
          onClick={onLearnMoreEnergy}
          className="bg-white/[0.06] border border-white/10 p-5 sm:p-6 rounded-[24px] w-full md:w-[340px] lg:w-[360px] backdrop-blur-2xl shadow-2xl hover:bg-white/[0.10] hover:border-white/20 transition-all duration-300 cursor-pointer"
        >
          {/* White square icon container */}
          <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center mb-3 shadow-md">
            <Compass className="w-5 h-5 text-[#0052FF]" />
          </div>

          <h3 className="text-sm sm:text-base font-bold mb-1.5 text-white tracking-tight">
            Authentic Paris Experiences
          </h3>
          <p className="text-xs sm:text-[13px] text-white/70 leading-relaxed font-normal">
            Discover hidden cafés, charming streets, and iconic landmarks with expert local guides who know the city best.
          </p>
        </motion.div>

        {/* Bottom Right Card: Stress-Free Every Step */}
        <motion.div
          id="card-stress-free-every-step"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.25 }}
          onClick={onLearnMoreImpact}
          className="bg-white/[0.06] border border-white/10 p-5 sm:p-6 rounded-[24px] w-full md:w-[340px] lg:w-[360px] backdrop-blur-2xl shadow-2xl hover:bg-white/[0.10] hover:border-white/20 transition-all duration-300 cursor-pointer md:ml-auto"
        >
          {/* White square icon container */}
          <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center mb-3 shadow-md">
            <ShieldCheck className="w-5 h-5 text-[#0052FF]" />
          </div>

          <h3 className="text-sm sm:text-base font-bold mb-1.5 text-white tracking-tight">
            Stress-Free Every Step
          </h3>
          <p className="text-xs sm:text-[13px] text-white/70 leading-relaxed font-normal">
            From airport transfers to curated itineraries, we handle every detail so you can simply enjoy your Paris adventure.
          </p>
        </motion.div>

      </div>
    </footer>
  );
};



