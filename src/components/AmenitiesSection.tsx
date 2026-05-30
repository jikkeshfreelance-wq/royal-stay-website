import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { Wifi, Car, Tv, Utensils, Music, Thermometer } from "lucide-react";

export function AmenitiesSection() {
  const amenities = [
    {
      icon: <Utensils className="w-6 h-6" />,
      title: "Pure Veg Home Food",
      desc: "Traditional South Indian cooking, customized to your taste.",
    },
    {
      icon: <Car className="w-6 h-6" />,
      title: "Private Parking",
      desc: "Ample gated parking space, even for large family travellers.",
    },
    {
      icon: <Tv className="w-6 h-6" />,
      title: "Smart Entertainment",
      desc: "Up to 50-inch Smart TVs with complimentary streaming.",
    },
    {
      icon: <Music className="w-6 h-6" />,
      title: "Surround Sound",
      desc: "Bluetooth music systems provided for your private events.",
    },
    {
      icon: <Thermometer className="w-6 h-6" />,
      title: "Climate Control",
      desc: "Powerful air-conditioning and hot water geysers in all suites.",
    },
    {
      icon: <Wifi className="w-6 h-6" />,
      title: "High-Speed Wi-Fi",
      desc: "Stay connected seamlessly throughout the property.",
    },
  ];

  return (
    <section className="py-24 md:py-32 px-6 lg:px-12 bg-white">
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="text-[10px] uppercase tracking-[0.2em] font-sans text-brand-gold mb-6 block">
            THOUGHTFUL COMFORTS
          </span>
          <h2 className="text-4xl md:text-5xl font-serif text-brand-dark mb-4">
            MODERN AMENITIES
          </h2>
          <p className="max-w-xl mx-auto text-gray-500 font-sans">
            Designed for ultimate comfort, our properties merge heritage charm
            with contemporary conveniences.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full">
          {amenities.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="p-8 border border-brand-dark/10 group hover:border-brand-gold hover:bg-brand-gold/5 transition-all duration-300 flex flex-col items-start cursor-default"
            >
              <div className="mb-6 p-4 rounded-full bg-[#FBFBF9] text-brand-dark group-hover:text-brand-gold group-hover:bg-white transition-colors duration-300 shadow-sm border border-brand-dark/5">
                {item.icon}
              </div>
              <h3 className="text-xl font-serif text-brand-dark mb-3 group-hover:text-brand-gold transition-colors duration-300">
                {item.title}
              </h3>
              <p className="text-sm font-sans text-gray-500 leading-relaxed">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
