import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";
import { Plus, Minus } from "lucide-react";

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: "How many guests can the properties host?",
      a: "Royal Stay Kanchipuram (Villa) can host up to 7 guests comfortably. Kanchi Shantivan (Homestay Suite) is larger and can accommodate up to 16 members, making it perfect for 2-3 families.",
    },
    {
      q: "Are the properties completely private?",
      a: "Yes, both properties offer complete exclusivity. You and your group will have the entire villa or homestay suite to yourselves, ensuring full privacy and peace during your stay.",
    },
    {
      q: "Is food provided during the stay?",
      a: "We provide pure vegetarian, traditional South Indian home-cooked meals. At Kanchi Shantivan, breakfast is included free of charge. Full meals can be customized to your spice levels on request.",
    },
    {
      q: "Do you offer airport transfers from Chennai?",
      a: "Yes, we can arrange safe and comfortable airport pickups and drop-offs from Chennai International Airport (approx. 65 km away) upon prior request for an additional fee.",
    },
    {
      q: "Can you arrange temple tours and silk visits?",
      a: "Absolutely. Our hosts are locals who can guide you on the best temple routes, arrange local transport if needed, and point you toward authentic Kanchipuram silk weavers.",
    },
  ];

  return (
    <section className="py-24 md:py-40 px-6 lg:px-12 bg-[#FBFBF9]">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-16 lg:gap-24">
        <div className="w-full md:w-1/3">
          <div className="flex items-center space-x-4 mb-6">
            <div className="w-8 h-[1px] bg-brand-gold" />
            <span className="text-[10px] uppercase tracking-[0.2em] font-sans text-brand-gold">
              FAQ
            </span>
          </div>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-5xl font-serif text-brand-dark leading-tight"
          >
            Quietly <br />
            <span className="italic text-brand-gold">answered.</span>
          </motion.h2>
        </div>

        <div className="w-full md:w-2/3">
          <div className="border-t border-brand-dark/20 text-brand-dark">
            {faqs.map((faq, index) => (
              <div key={index} className="border-b border-brand-dark/10">
                <button
                  onClick={() =>
                    setOpenIndex(openIndex === index ? null : index)
                  }
                  className="w-full py-6 flex justify-between items-center text-left hover:text-brand-gold transition-colors focus:outline-none"
                >
                  <span className="text-lg md:text-xl font-serif pr-8">
                    {faq.q}
                  </span>
                  <span className="text-brand-gold flex-shrink-0">
                    {openIndex === index ? (
                      <Minus className="w-5 h-5" />
                    ) : (
                      <Plus className="w-5 h-5" />
                    )}
                  </span>
                </button>
                <AnimatePresence>
                  {openIndex === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <p className="pb-8 text-gray-500 font-sans leading-relaxed">
                        {faq.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
