import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { Link } from "react-router-dom";
import { images } from "../data/images";

export function PropertyKanchipuram() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-[#FBFBF9] pb-24"
    >
      <div
        ref={containerRef}
        className="relative h-[80vh] w-full overflow-hidden bg-brand-dark flex flex-col justify-end pb-24 pt-32 px-6 lg:px-12 mb-24"
      >
        <motion.div style={{ y, opacity }} className="absolute inset-0">
          <div className="absolute inset-0 bg-black/40 z-10" />
          <img
            src={images.villaExterior}
            alt="Villa Exterior"
            className="w-full h-full object-cover"
          />
        </motion.div>

        <div className="relative z-20 max-w-7xl mx-auto w-full text-white text-center">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xs uppercase tracking-[0.2em] font-sans text-brand-gold block mb-4"
          >
            PRIVATE VILLA & EVENT SPACE
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-5xl md:text-7xl font-serif mb-6"
          >
            ROYAL STAY KANCHIPURAM
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="max-w-2xl mx-auto text-white/80 font-sans leading-relaxed"
          >
            Experience the grandeur of a traditional Indian villa equipped with
            modern luxury. Perfect for hosting memorable events or enjoying a
            serene retreat in a culturally rich setting.
          </motion.p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 space-y-32">
        {/* Detail section 1 */}
        <div className="flex flex-col md:flex-row items-center gap-16">
          <div className="w-full md:w-1/2">
            <h2 className="text-3xl font-serif text-brand-dark mb-6">
              Exclusive Privacy & Nature
            </h2>
            <p className="text-gray-500 font-sans leading-relaxed mb-8">
              A private luxury villa stay surrounded by lush greenery, warm
              South Indian hospitality, and the gentle sounds of nature. You
              have the entire property to yourselves, complete with a garden
              that comes alive with birds, rabbits, and ducks. Whether for
              pilgrimage or a family escape, it feels exactly like a home away
              from home.
            </p>
            <ul className="space-y-4 font-sans text-sm text-brand-dark/80 tracking-wide uppercase">
              <li className="flex items-center">
                <span className="w-1.5 h-1.5 bg-brand-gold rounded-full mr-4" />{" "}
                Entire Private Villa — Exclusively Yours
              </li>
              <li className="flex items-center">
                <span className="w-1.5 h-1.5 bg-brand-gold rounded-full mr-4" />{" "}
                Accommodates up to 7 Guests
              </li>
              <li className="flex items-center">
                <span className="w-1.5 h-1.5 bg-brand-gold rounded-full mr-4" />{" "}
                5–10 Minutes to Major Temples
              </li>
            </ul>
          </div>
          <div className="w-full md:w-1/2 h-[500px]">
            <img
              src={images.villaEventHall}
              alt="Event Hall"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Detail section 2 */}
        <div className="flex flex-col md:flex-row-reverse items-center gap-16">
          <div className="w-full md:w-1/2">
            <h2 className="text-3xl font-serif text-brand-dark mb-6">
              Thoughtful Amenities
            </h2>
            <p className="text-gray-500 font-sans leading-relaxed mb-8">
              Features two spacious air-conditioned bedrooms, a modern kitchen,
              and generous parking for large family vehicles. Hosts Mr. Rajesh
              and Bhavani prepare fresh, customized pure vegetarian traditional
              South Indian meals, ensuring your comfort without compromise.
            </p>
            <ul className="space-y-4 font-sans text-sm text-brand-dark/80 tracking-wide uppercase">
              <li className="flex items-center">
                <span className="w-1.5 h-1.5 bg-brand-gold rounded-full mr-4" />{" "}
                Pure Vegetarian Home-cooked Meals
              </li>
              <li className="flex items-center">
                <span className="w-1.5 h-1.5 bg-brand-gold rounded-full mr-4" />{" "}
                2 Spacious Bedrooms & Bathrooms
              </li>
              <li className="flex items-center">
                <span className="w-1.5 h-1.5 bg-brand-gold rounded-full mr-4" />{" "}
                Large Free Private Parking
              </li>
            </ul>
          </div>
          <div className="w-full md:w-1/2 h-[500px]">
            <img
              src={images.villaBedroom}
              alt="Villa Bedroom"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Gallery Section Bento Grid */}
        <div className="pt-16 border-t border-brand-dark/10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif text-brand-dark mb-4">
              A Glimpse of Grandeur
            </h2>
            <p className="text-gray-500 font-sans uppercase tracking-[0.2em] text-xs">
              Curated moments at Royal Stay
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 auto-rows-[300px]">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="md:col-span-2 md:row-span-2 overflow-hidden bg-gray-100 group"
            >
              <img
                src={images.villaEventHall}
                alt="Event Hall"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="overflow-hidden bg-gray-100 group"
            >
              <img
                src={images.villaExterior}
                alt="Exterior Details"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="overflow-hidden bg-gray-100 group"
            >
              <img
                src={images.villaBedroom}
                alt="Bedroom Details"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </motion.div>
          </div>
        </div>

        <div className="flex justify-center pt-16 border-t border-brand-dark/10">
          <Link
            to="/book"
            className="inline-block px-12 py-5 bg-brand-dark text-white font-sans text-xs uppercase tracking-[0.15em] hover:bg-brand-dark/90 transition-all duration-300"
          >
            BOOK THIS PROPERTY
          </Link>
        </div>
      </div>
    </motion.main>
  );
}
