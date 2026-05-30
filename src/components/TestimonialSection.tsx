import { motion } from "motion/react";

export function TestimonialSection() {
  return (
    <section className="py-32 px-6 lg:px-12 bg-white">
      <div className="max-w-4xl mx-auto text-center flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="w-12 h-12 mb-12 flex items-center justify-center opacity-40 text-brand-gold text-6xl font-serif"
        >
          &ldquo;
        </motion.div>

        <motion.h3
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-2xl md:text-3xl lg:text-4xl font-serif leading-relaxed text-brand-dark italic mb-12"
        >
          "This property offers a delightful stay surrounded by lush greenery
          and various friendly animals. The hosts Mr. Rajesh and Bhavani
          provided warm hospitality and delicious homemade food. A hidden gem
          for sure!"
        </motion.h3>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-col items-center space-y-4"
        >
          <span className="uppercase tracking-[0.2em] font-sans text-xs font-semibold text-brand-dark">
            FAMILY GUEST
          </span>
          <div className="flex space-x-2">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className={`w-2 h-2 rounded-full ${i === 1 ? "bg-brand-dark" : "bg-brand-dark/20"}`}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
