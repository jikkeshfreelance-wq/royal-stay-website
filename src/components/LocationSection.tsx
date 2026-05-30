import { motion } from "motion/react";
import { Link } from "react-router-dom";

export function LocationSection() {
  const locations = [
    { name: "EKAMBARESWARAR TEMPLE", dist: "1.2 km" },
    { name: "KAMAKSHI AMMAN TEMPLE", dist: "1.5 km" },
    { name: "VARADHARAJA PERUMAL", dist: "3.0 km" },
    { name: "KANCHIPURAM RAIL STATION", dist: "2.4 km" },
    { name: "CHENNAI AIRPORT (MAA)", dist: "65 km" },
    { name: "SILK WEAVING DISTRICT", dist: "1.8 km" },
  ];

  return (
    <section className="py-24 md:py-32 px-6 lg:px-12 bg-[#F5F2EB]">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-16 lg:gap-24">
        <div className="w-full md:w-1/2 flex flex-col justify-center">
          <div className="flex items-center space-x-4 mb-8">
            <div className="w-8 h-[1px] bg-brand-gold" />
            <span className="text-[10px] uppercase tracking-[0.2em] font-sans text-brand-gold">
              LOCATION
            </span>
          </div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-5xl lg:text-6xl font-serif text-brand-dark leading-[1.1] mb-8"
          >
            At the centre of <br />{" "}
            <span className="italic text-brand-gold">everything</span> sacred.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-gray-600 font-sans leading-relaxed mb-12 max-w-md"
          >
            A short walk to Kanchipuram's most revered temples, a quick drive to
            the rail station, and well-connected to Chennai International
            Airport.
          </motion.p>

          <div className="grid grid-cols-2 gap-x-8 gap-y-12">
            {locations.map((loc, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
                className="border-t border-brand-dark/10 pt-4"
              >
                <div className="flex items-start space-x-2 mb-2">
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-brand-gold mt-0.5"
                  >
                    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  <span className="text-[10px] uppercase tracking-[0.15em] font-sans text-gray-500 leading-tight">
                    {loc.name}
                  </span>
                </div>
                <span className="text-lg font-serif text-brand-dark">
                  {loc.dist}
                </span>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="w-full md:w-1/2 aspect-square md:aspect-auto md:h-auto min-h-[500px] border border-brand-dark/10 p-2 bg-white"
        >
          {/* Embedded Google Map */}
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15555.242784532724!2d79.6917!3d12.8335!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a52c2f7b8b4a081%3A0xe53e839e44d56d78!2sKanchipuram%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1716301323112!5m2!1sen!2sin"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen={false}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="w-full h-full object-cover grayscale opacity-80 contrast-125"
          ></iframe>
        </motion.div>
      </div>
    </section>
  );
}
