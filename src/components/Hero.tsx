import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { Link } from "react-router-dom";
import { images } from "../data/images";

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <div
      ref={containerRef}
      className="relative h-screen w-full overflow-hidden bg-brand-dark flex items-center justify-center pt-20"
    >
      <motion.div
        style={{ y, opacity }}
        className="absolute inset-0 w-full h-full"
      >
        <div className="absolute inset-0 bg-black/40 z-10" />
        <img
          src={images.hero}
          alt="Royal Stay Exterior"
          className="w-full h-full object-cover"
        />
      </motion.div>

      <div className="relative z-20 text-center px-4 max-w-5xl mx-auto flex flex-col items-center">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
          className="text-5xl md:text-7xl lg:text-8xl font-serif text-white leading-tight tracking-tight mt-12"
        >
          ROYAL STAY
          <br />
          <span className="italic block mt-4 text-white/90">KANCHIPURAM</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
          className="mt-8 text-sm md:text-base font-sans tracking-[0.3em] uppercase text-white/80"
        >
          LUXURY PRIVATE VILLA
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8, ease: "easeOut" }}
          className="mt-12"
        >
          <Link
            to="/properties"
            className="inline-block px-8 py-4 bg-transparent border border-white text-white font-sans text-xs uppercase tracking-widest hover:bg-white hover:text-brand-dark transition-all duration-500"
          >
            EXPLORE PROPERTIES
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
