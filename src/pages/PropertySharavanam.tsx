import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { images } from "../data/images";

export function PropertySharavanam() {
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-[#FBFBF9] pb-24"
    >
      {/* Unique Aesthetics Hero */}
      <div className="min-h-screen pt-32 pb-24 flex items-center px-6 lg:px-12 mb-16 relative">
        <div className="absolute right-0 top-0 w-1/3 h-full bg-[#EFECE5] z-0 hidden lg:block" />

        <div className="max-w-7xl mx-auto w-full relative z-10 flex flex-col lg:flex-row items-center gap-16">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-5/12 flex flex-col items-start"
          >
            <div className="flex items-center space-x-4 mb-8">
              <div className="w-8 h-[1px] bg-brand-gold" />
              <span className="text-xs uppercase tracking-[0.2em] font-sans text-brand-gold">
                ROYAL HOMESTAY SUITE
              </span>
            </div>
            <h1 className="text-5xl md:text-7xl font-serif text-brand-dark mb-8 leading-tight">
              KANCHI <br /> <span className="italic">SHANTIVAN</span>
            </h1>
            <p className="text-gray-500 font-sans leading-relaxed mb-12">
              Where the warmth of a South Indian home meets the convenience of a
              modern stay. Tucked in the calm lanes of KK Nagar, just 5-10
              minutes from every famous temple.
            </p>
            <Link
              to="/book"
              className="border-b border-brand-dark pb-1 text-xs uppercase tracking-[0.1em] font-sans text-brand-dark hover:text-brand-gold hover:border-brand-gold transition-all"
            >
              BOOK YOUR STAY
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="w-full lg:w-7/12 h-[60vh] lg:h-[80vh] relative pt-8 lg:pt-0"
          >
            {/* Offset decoration frame */}
            <div className="absolute inset-0 border border-brand-dark/10 transform translate-x-4 translate-y-4 lg:translate-x-8 lg:translate-y-8 z-0 hidden md:block" />
            <img
              src={images.aptLiving}
              alt="Apartment Living Room"
              className="w-full h-full object-cover relative z-10 shadow-2xl shadow-brand-dark/5"
            />
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 space-y-32">
        {/* Detail section 1 */}
        <div className="flex flex-col md:flex-row items-center gap-16">
          <div className="w-full md:w-1/2">
            <h2 className="text-3xl font-serif text-brand-dark mb-6">
              Grand Living Accents
            </h2>
            <p className="text-gray-500 font-sans leading-relaxed mb-8">
              A spacious modern living room offering a 50-inch Smart TV with
              Bluetooth surround sound. Large enough for multi-family
              pilgrimages and intimate enough for a quiet couple. Custom
              homemade native-style cooking makes it a true royal retreat.
            </p>
            <ul className="space-y-4 font-sans text-sm text-brand-dark/80 tracking-wide uppercase">
              <li className="flex items-center">
                <span className="w-1.5 h-1.5 bg-brand-gold rounded-full mr-4" />{" "}
                Accommodates up to 16 Members (2-3 Families)
              </li>
              <li className="flex items-center">
                <span className="w-1.5 h-1.5 bg-brand-gold rounded-full mr-4" />{" "}
                Free Native-style Breakfast Included
              </li>
              <li className="flex items-center">
                <span className="w-1.5 h-1.5 bg-brand-gold rounded-full mr-4" />{" "}
                Responsive English-Speaking Host
              </li>
            </ul>
          </div>
          <div className="w-full md:w-1/2 h-[500px] order-first md:order-last">
            <img
              src={images.aptLiving}
              alt="Living Area"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Detail section 2 */}
        <div className="flex flex-col md:flex-row-reverse items-center gap-16">
          <div className="w-full md:w-1/2">
            <h2 className="text-3xl font-serif text-brand-dark mb-6">
              King Bedrooms
            </h2>
            <p className="text-gray-500 font-sans leading-relaxed mb-8">
              Two spacious King bedrooms with attached bathrooms, equipped with
              memory foam mattresses and powerful air conditioning. Each room
              features its own Smart TV, high-speed Wi-Fi, and soundproofed
              walls.
            </p>
            <ul className="space-y-4 font-sans text-sm text-brand-dark/80 tracking-wide uppercase">
              <li className="flex items-center">
                <span className="w-1.5 h-1.5 bg-brand-gold rounded-full mr-4" />{" "}
                Memory Foam Mattresses
              </li>
              <li className="flex items-center">
                <span className="w-1.5 h-1.5 bg-brand-gold rounded-full mr-4" />{" "}
                3 Smart TVs across the Suite
              </li>
              <li className="flex items-center">
                <span className="w-1.5 h-1.5 bg-brand-gold rounded-full mr-4" />{" "}
                Gated Compound Parking
              </li>
            </ul>
          </div>
          <div className="w-full md:w-1/2 h-[500px] order-first lg:order-first">
            <img
              src={images.aptBedroom}
              alt="Apartment Bedroom"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Aesthetics Gallery & Details Grid */}
        <div className="pt-16 border-t border-brand-dark/10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif text-brand-dark mb-4">
              Aesthetic Details
            </h2>
            <p className="text-gray-500 font-sans uppercase tracking-[0.2em] text-xs">
              Curated for your senses
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-2 aspect-square lg:aspect-auto lg:h-[400px] overflow-hidden group bg-gray-100"
            >
              <img
                src={images.aptLiving}
                alt="Aesthetic Space"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex flex-col justify-center p-8 bg-white border border-brand-dark/10 text-center items-center aspect-square lg:aspect-auto lg:h-[400px]"
            >
              <span className="w-12 h-12 bg-brand-light rounded-full flex items-center justify-center mb-6">
                <div className="w-3 h-3 bg-brand-gold rounded-full" />
              </span>
              <h3 className="font-serif text-xl text-brand-dark mb-3">
                Quiet Focus
              </h3>
              <p className="text-sm font-sans text-gray-500 leading-relaxed">
                Dedicated acoustic treatments and soundproofing to keep the city
                noise entirely out of your personal sanctuary.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex flex-col justify-center p-8 bg-brand-dark text-white text-center items-center aspect-square lg:aspect-auto lg:h-[400px]"
            >
              <h3 className="font-serif text-xl mb-3">Nature Indoors</h3>
              <p className="text-sm font-sans leading-relaxed opacity-80 mb-6">
                Biophilic design principles integrating lush indoor plants and
                natural materials for a grounded feeling.
              </p>
              <div className="w-16 h-[1px] bg-brand-gold" />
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
