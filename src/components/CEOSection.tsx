import { motion } from "motion/react";
import { images } from "../data/images";
import { Link } from "react-router-dom";

export function CEOSection() {
  return (
    <section className="py-32 px-6 lg:px-12 bg-white">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-16 lg:gap-24">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="w-full md:w-1/2"
        >
          <img
            src={images.ceo}
            alt="Marcus Finn, Founder"
            className="w-full max-w-sm mx-auto object-cover h-[500px]"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2 }}
          className="w-full md:w-1/2 flex flex-col items-center md:items-start text-center md:text-left space-y-8"
        >
          <span className="text-xs uppercase tracking-[0.2em] font-sans text-brand-gold">
            WELCOME
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-brand-dark uppercase">
            I'M MARCUS <br /> FINN
          </h2>
          <p className="font-sans text-gray-500 leading-relaxed max-w-md">
            As the founder of Royal Stay, I've always believed that interior
            design is more than just creating beautiful spaces. It's about
            crafting environments that inspire, comfort, and elevate the
            everyday experience.
          </p>
          <div className="flex space-x-6 pt-4">
            <Link
              to="/contact"
              className="border-b border-brand-dark pb-1 text-xs uppercase tracking-[0.1em] font-sans text-brand-dark hover:text-brand-gold hover:border-brand-gold transition-all"
            >
              CONTACT US
            </Link>
            <Link
              to="/about"
              className="px-6 py-3 border border-brand-dark text-xs uppercase tracking-[0.1em] font-sans text-brand-dark hover:bg-brand-dark hover:text-white transition-all"
            >
              MEET OUR TEAM
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
