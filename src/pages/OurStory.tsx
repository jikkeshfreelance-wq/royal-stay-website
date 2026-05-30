import { motion } from "motion/react";
import { images } from "../data/images";

export function OurStory() {
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-[#FBFBF9] pb-24"
    >
      {/* Editorial Hero */}
      <div className="flex flex-col lg:flex-row min-h-screen pt-20 mb-24">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="w-full lg:w-1/2 flex items-center justify-center p-12 lg:p-24"
        >
          <div className="max-w-xl">
            <span className="text-xs uppercase tracking-[0.2em] font-sans text-brand-gold mb-6 block">
              ABOUT ROYAL STAY
            </span>
            <h1 className="text-5xl md:text-7xl font-serif text-brand-dark leading-[1.1] mb-8">
              CRAFTING <br />
              <span className="italic">UNFORGETTABLE</span>
              <br /> EXPERIENCES
            </h1>
            <div className="w-16 h-[1px] bg-brand-dark border-none mb-8" />
            <p className="font-sans text-gray-500 leading-relaxed text-lg">
              At <strong>Royal Stay</strong>, we believe that true luxury lies
              in the details. Founded on the principles of impeccable design and
              unmatched hospitality, our properties are more than just places to
              stay—they are immersive experiences curated for the discerning
              traveler.
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="w-full lg:w-1/2 h-[60vh] lg:h-auto relative"
        >
          <img
            src={images.living}
            alt="Our Story Image"
            className="w-full h-full object-cover"
          />
        </motion.div>
      </div>

      <div className="max-w-3xl mx-auto px-6 lg:px-12 space-y-12 text-center font-sans text-gray-600 leading-relaxed text-lg mb-32">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          From the grand traditional architecture of{" "}
          <em>Royal Stay Kanchipuram</em> to the exquisite royal homestay of{" "}
          <em>Kanchi Shantivan</em>, each space in our portfolio is carefully
          designed to evoke a unique emotion, offering comfort, privacy, and an
          escape from the ordinary.
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          Whether you are hosting a monumental event or seeking a quiet,
          restorative weekend, our dedicated team ensures every aspect of your
          stay is flawless. Welcome to Royal Stay—where elegance is redefined,
          and you are entirely at home.
        </motion.p>
      </div>

      <div className="bg-white py-32 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <h2 className="text-4xl md:text-5xl font-serif text-brand-dark">
              Our Philosophy
            </h2>
            <div className="w-12 h-[1px] bg-brand-gold" />
            <p className="font-sans text-gray-500 leading-relaxed">
              We approach every property as a blank canvas, not merely filling
              it with furniture, but curating an atmosphere. Every material is
              selected for its tactile quality, every light fixture positioned
              to create mood, and every layout designed to intuitively serve the
              people within it.
            </p>
            <p className="font-sans text-gray-500 leading-relaxed">
              Our commitment is to absolute discretion and personalized luxury.
              When you step into a Royal Stay property, you step into a world
              built entirely around your comfort.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="grid grid-cols-2 gap-4"
          >
            <div className="space-y-4">
              <img
                src={images.bedroom}
                alt="Details"
                className="w-full h-48 object-cover"
              />
              <img
                src={images.ceo}
                alt="Founder"
                className="w-full h-64 object-cover"
              />
            </div>
            <div className="space-y-4 pt-12">
              <img
                src={images.darkRoom}
                alt="Atmosphere"
                className="w-full h-64 object-cover"
              />
              <img
                src={images.aptBedroom}
                alt="Comfort"
                className="w-full h-48 object-cover"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </motion.main>
  );
}
