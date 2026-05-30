import { motion } from "motion/react";
import { Link } from "react-router-dom";

export function CTASection() {
  return (
    <section className="py-40 px-6 lg:px-12 bg-white text-center">
      <div className="max-w-3xl mx-auto flex flex-col items-center">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-xs uppercase tracking-[0.2em] font-sans text-gray-500 mb-8 block"
        >
          READY FOR CHANGE?
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-4xl md:text-5xl lg:text-6xl font-serif text-brand-dark leading-snug mb-16"
        >
          Let us help you find <br /> your perfect spiritual <br />{" "}
          <span className="italic text-brand-gold">retreat.</span>
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <Link
            to="/book"
            className="inline-block px-10 py-5 border border-brand-dark text-brand-dark font-sans text-xs uppercase tracking-[0.15em] hover:bg-brand-dark hover:text-white transition-all duration-500"
          >
            START YOUR JOURNEY
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
