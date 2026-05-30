import { motion } from "motion/react";
import { images } from "../data/images";

export function GlimpseSection() {
  return (
    <section className="py-24 md:py-32 px-6 lg:px-12 bg-[#FBFBF9]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-5xl lg:text-6xl font-serif text-brand-dark mb-6"
          >
            An evening at{" "}
            <span className="italic text-brand-gold">Royal Stay.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-gray-500 font-sans max-w-2xl mx-auto leading-relaxed text-sm md:text-base"
          >
            Lantern-lit courtyards, hand-set stone underfoot, and a private
            pavilion dressed for the occasion — the estate softens as the sky
            turns to indigo.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="flex flex-col group"
          >
            <div className="overflow-hidden aspect-[4/3] mb-8">
              <img
                src={images.villaExterior}
                alt="Twilight"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
              />
            </div>
            <div className="flex justify-between items-end border-b border-brand-dark/10 pb-6">
              <div>
                <h3 className="text-xl font-serif text-brand-dark mb-2">
                  Twilight
                </h3>
                <p className="text-[10px] uppercase tracking-[0.2em] font-sans text-brand-gold">
                  GOLDEN-HOUR LIT ESTATE
                </p>
              </div>
              <div>
                <h3 className="text-xl font-serif text-brand-dark mb-2">
                  Pavilion
                </h3>
                <p className="text-[10px] uppercase tracking-[0.2em] font-sans text-brand-gold">
                  PRIVATE DINING SETUP
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2 }}
            className="flex flex-col group"
          >
            <div className="overflow-hidden aspect-[4/3] mb-8">
              <img
                src={images.villaEventHall}
                alt="Event Hall"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
              />
            </div>
            <div className="flex justify-between items-end border-b border-brand-dark/10 pb-6">
              <div>
                <h3 className="text-xl font-serif text-brand-dark mb-2">
                  Courtyard
                </h3>
                <p className="text-[10px] uppercase tracking-[0.2em] font-sans text-brand-gold">
                  HAND-SET STONE PAVING
                </p>
              </div>
              <div>
                <h3 className="text-xl font-serif text-brand-dark mb-2">
                  Lounge
                </h3>
                <p className="text-[10px] uppercase tracking-[0.2em] font-sans text-brand-gold">
                  OPEN-AIR SEATING BAY
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
