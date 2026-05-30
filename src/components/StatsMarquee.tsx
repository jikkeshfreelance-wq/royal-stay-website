import { motion } from "motion/react";

const stats = [
  "100% CLIENT SATISFACTION",
  "200+ FIVE-STAR REVIEWS",
  "15+ YEARS EXPERIENCE",
  "AWARD-WINNING DESIGNS",
];

export function StatsMarquee() {
  return (
    <div className="py-12 border-y border-brand-dark/10 overflow-hidden bg-white flex">
      <motion.div
        className="flex whitespace-nowrap"
        animate={{ x: [0, -1035] }}
        transition={{
          repeat: Infinity,
          ease: "linear",
          duration: 20,
        }}
      >
        {/* Double the array for seamless looping */}
        {[...stats, ...stats, ...stats].map((stat, i) => (
          <div key={i} className="flex items-center mx-8 md:mx-16">
            <span className="text-sm md:text-lg font-serif tracking-widest uppercase text-brand-dark">
              {stat}
            </span>
            <div className="w-2 md:w-3 h-2 md:h-3 rounded-full bg-brand-dark/20 ml-8 md:ml-16" />
          </div>
        ))}
      </motion.div>
    </div>
  );
}
