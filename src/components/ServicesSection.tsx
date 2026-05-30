import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { images } from "../data/images";

export function ServicesSection() {
  const services = [
    "RESIDENTIAL INTERIOR DESIGN",
    "COMMERCIAL DESIGN",
    "LIVING ROOM, KITCHEN RENOVATION",
  ];

  return (
    <section className="py-32 px-6 lg:px-12 bg-zinc-50 border-t border-zinc-200">
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-24"
        >
          <span className="text-xs uppercase tracking-[0.2em] font-sans text-gray-500 mb-6 block">
            WORLD CLASS
          </span>
          <h2 className="text-4xl md:text-5xl font-serif text-brand-dark">
            INTERIOR DESIGN SERVICES
          </h2>
        </motion.div>

        <div className="w-full max-w-4xl flex flex-col border-t border-brand-dark/10">
          {services.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="py-10 border-b border-brand-dark/10 flex flex-col md:flex-row justify-center md:justify-between items-center text-center md:text-left group cursor-pointer"
            >
              <h3 className="text-xl md:text-2xl font-serif text-brand-dark/60 group-hover:text-brand-dark transition-colors mb-4 md:mb-0">
                {service}
              </h3>
              <div className="overflow-hidden h-0 group-hover:h-auto opacity-0 group-hover:opacity-100 transition-all duration-300 hidden md:block">
                <Link
                  to="/services"
                  className="text-xs font-sans tracking-[0.2em] text-brand-dark uppercase border-b border-brand-dark pb-1"
                >
                  VIEW DETAILS
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
