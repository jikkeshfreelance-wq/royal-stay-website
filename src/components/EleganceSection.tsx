import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { images } from "../data/images";

export function EleganceSection() {
  return (
    <section className="py-32 px-6 lg:px-12 bg-[#FBFBF9]">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row items-center gap-24">
          <div className="w-full lg:w-1/2 flex flex-col items-center lg:items-start text-center lg:text-left space-y-10 order-2 lg:order-1">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-brand-dark leading-tight">
                ELEGANCE <br />
                <span className="italic block mt-2">REDEFINED</span>
              </h2>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="h-[1px] w-24 bg-brand-gold mx-auto lg:mx-0"
            />

            <motion.p
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="font-sans text-gray-500 leading-relaxed max-w-lg"
            >
              We are a luxury interior design studio dedicated to transforming
              spaces into extraordinary, bespoke environments. Our design
              philosophy merges timeless elegance with modern comfort.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <Link
                to="/about"
                className="inline-block border-b border-brand-dark pb-1 text-xs uppercase tracking-[0.2em] font-sans text-brand-dark hover:text-brand-gold hover:border-brand-gold transition-colors"
              >
                READ OUR STORY
              </Link>
            </motion.div>
          </div>

          <div className="w-full lg:w-1/2 grid grid-cols-2 gap-4 lg:gap-8 order-1 lg:order-2">
            <motion.div
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1 }}
              className="pt-12"
            >
              <img
                src={images.bedroom}
                alt="Interior Design"
                className="w-full h-[300px] lg:h-[450px] object-cover"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 100 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, delay: 0.2 }}
            >
              <img
                src={images.darkRoom}
                alt="Interior Design"
                className="w-full h-[300px] lg:h-[450px] object-cover"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
