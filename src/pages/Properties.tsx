import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { images } from "../data/images";

export function Properties() {
  const properties = [
    {
      id: "kanchipuram",
      name: "Royal Stay Kanchipuram",
      type: "PRIVATE VILLA & EVENT SPACE",
      description:
        "A private luxury villa stay surrounded by lush greenery, warm South Indian hospitality, and the gentle sounds of nature — just minutes away from Kanchipuram's sacred temples.",
      image: images.villaExterior,
      path: "/properties/kanchipuram",
    },
    {
      id: "shantivan",
      name: "Kanchi Shantivan",
      type: "ROYAL HOMESTAY SUITE",
      description:
        "Where the warmth of a South Indian home meets the convenience of a modern stay. A royal homestay perfect for multi-family pilgrimages and elegant retreats in the Land of Temples.",
      image: images.aptLiving,
      path: "/properties/sharavanam",
    },
  ];

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-[#FBFBF9] pb-24 min-h-screen"
    >
      <div className="relative pt-32 pb-24 mb-24 bg-brand-dark overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={images.hero}
            alt="Background"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-brand-dark/70" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 text-center text-white pt-12 pb-8">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-serif mb-6"
          >
            OUR <span className="italic">PROPERTIES</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-6 font-sans text-brand-gold uppercase tracking-[0.2em] text-xs"
          >
            DISCOVER YOUR PERFECT ESCAPE
          </motion.p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="space-y-32">
          {properties.map((property, index) => (
            <motion.div
              key={property.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className={`flex flex-col ${index % 2 === 1 ? "lg:flex-row-reverse" : "lg:flex-row"} items-center gap-12 lg:gap-24`}
            >
              <div className="w-full lg:w-3/5">
                <Link
                  to={property.path}
                  className="block overflow-hidden relative group"
                >
                  <div className="absolute inset-0 bg-brand-dark/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10" />
                  <img
                    src={property.image}
                    alt={property.name}
                    className="w-full h-[500px] object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                </Link>
              </div>
              <div className="w-full lg:w-2/5 flex flex-col items-start space-y-6">
                <span className="text-xs uppercase tracking-[0.2em] font-sans text-brand-gold">
                  {property.type}
                </span>
                <h2 className="text-4xl font-serif text-brand-dark">
                  {property.name}
                </h2>
                <p className="font-sans text-gray-500 leading-relaxed">
                  {property.description}
                </p>
                <div className="pt-4">
                  <Link
                    to={property.path}
                    className="border-b border-brand-dark pb-1 text-xs uppercase tracking-[0.1em] font-sans text-brand-dark hover:text-brand-gold hover:border-brand-gold transition-all"
                  >
                    EXPLORE PROPERTY
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.main>
  );
}
