import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { images } from "../data/images";

export function ExperienceSection() {
  const experiences = [
    {
      id: "01",
      title: "Private Villa Living",
      desc: "Whole-villa exclusivity with sunlit courtyards, two bedrooms and quiet corners to call your own.",
      image: images.villaExterior,
      link: "/properties/kanchipuram",
    },
    {
      id: "02",
      title: "Temple Heritage Journey",
      desc: "Walk into a thousand years of devotion — the great temples of Kanchipuram begin at your doorstep.",
      image: images.darkRoom,
      link: "/about",
    },
    {
      id: "03",
      title: "Family Retreat",
      desc: "Designed for slow mornings, long lunches and evenings together under the lantern light.",
      image: images.villaEventHall,
      link: "/properties/sharavanam",
    },
  ];

  return (
    <section className="py-24 md:py-32 px-6 lg:px-12 bg-brand-dark text-white">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-16 gap-8">
          <div className="max-w-2xl">
            <div className="flex items-center space-x-4 mb-6">
              <div className="w-8 h-[1px] bg-brand-gold" />
              <span className="text-[10px] uppercase tracking-[0.2em] font-sans text-brand-gold">
                THE EXPERIENCE
              </span>
            </div>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-4xl md:text-5xl lg:text-6xl font-serif leading-[1.1]"
            >
              Three ways to{" "}
              <span className="italic text-brand-gold">arrive,</span>
              <br /> one way to remember it.
            </motion.h2>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="max-w-xs"
          >
            <p className="text-white/60 font-sans text-sm leading-relaxed">
              Every stay at Royal Stay is shaped around how you wish to spend
              your hours — privately, culturally, or together.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 lg:h-[80vh]">
          {/* Main Large Card */}
          <Link to={experiences[0].link} className="lg:col-span-7 relative group overflow-hidden bg-[#1A1A1A] flex flex-col justify-end min-h-[500px]">
             <img 
              src={experiences[0].image} 
              alt={experiences[0].title}
              className="absolute inset-0 w-full h-full object-cover opacity-70 group-hover:opacity-100 group-hover:scale-105 transition-all duration-1000 ease-out" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent pointer-events-none" />
            
            <div className="relative z-10 p-8 md:p-12 lg:p-16 flex flex-col justify-end transform lg:translate-y-8 lg:group-hover:translate-y-0 transition-transform duration-700">
               <div className="flex items-center space-x-4 mb-4">
                  <span className="text-[10px] tracking-[0.2em] font-sans text-brand-gold">{experiences[0].id}</span>
                  <div className="h-[1px] w-12 bg-brand-gold/50 lg:w-8 group-hover:w-24 transition-all duration-700 pointer-events-none" />
               </div>
               <h3 className="text-4xl md:text-5xl font-serif text-white mb-4 lg:group-hover:text-brand-gold transition-colors duration-700">{experiences[0].title}</h3>
               <p className="text-white/80 font-sans max-w-md text-sm md:text-base leading-relaxed lg:opacity-0 lg:group-hover:opacity-100 transition-opacity duration-700 lg:delay-100 pointer-events-none">
                 {experiences[0].desc}
               </p>
            </div>
          </Link>

          {/* Right Column Stack */}
          <div className="lg:col-span-5 flex flex-col gap-4 lg:gap-6">
             <Link to={experiences[1].link} className="relative group overflow-hidden bg-[#1A1A1A] flex-1 flex flex-col justify-end min-h-[350px]">
                <img 
                  src={experiences[1].image} 
                  alt={experiences[1].title}
                  className="absolute inset-0 w-full h-full object-cover opacity-70 group-hover:opacity-100 group-hover:scale-105 transition-all duration-1000 ease-out" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent pointer-events-none" />
                <div className="relative z-10 p-8 md:p-10 transform lg:translate-y-8 lg:group-hover:translate-y-0 transition-transform duration-700">
                   <div className="flex items-center space-x-4 mb-3">
                      <span className="text-[10px] tracking-[0.2em] font-sans text-brand-gold">{experiences[1].id}</span>
                      <div className="h-[1px] w-8 bg-brand-gold/50 lg:w-6 group-hover:w-16 transition-all duration-700 pointer-events-none" />
                   </div>
                   <h3 className="text-2xl md:text-3xl font-serif text-white mb-3 lg:group-hover:text-brand-gold transition-colors duration-700">{experiences[1].title}</h3>
                   <p className="text-white/80 font-sans text-sm leading-relaxed lg:opacity-0 lg:group-hover:opacity-100 transition-opacity duration-700 lg:delay-100 pointer-events-none">
                     {experiences[1].desc}
                   </p>
                </div>
             </Link>
             
             <Link to={experiences[2].link} className="relative group overflow-hidden bg-[#1A1A1A] flex-1 flex flex-col justify-end min-h-[350px]">
                <img 
                  src={experiences[2].image} 
                  alt={experiences[2].title}
                  className="absolute inset-0 w-full h-full object-cover opacity-70 group-hover:opacity-100 group-hover:scale-105 transition-all duration-1000 ease-out" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent pointer-events-none" />
                <div className="relative z-10 p-8 md:p-10 transform lg:translate-y-8 lg:group-hover:translate-y-0 transition-transform duration-700">
                   <div className="flex items-center space-x-4 mb-3">
                      <span className="text-[10px] tracking-[0.2em] font-sans text-brand-gold">{experiences[2].id}</span>
                      <div className="h-[1px] w-8 bg-brand-gold/50 lg:w-6 group-hover:w-16 transition-all duration-700 pointer-events-none" />
                   </div>
                   <h3 className="text-2xl md:text-3xl font-serif text-white mb-3 lg:group-hover:text-brand-gold transition-colors duration-700">{experiences[2].title}</h3>
                   <p className="text-white/80 font-sans text-sm leading-relaxed lg:opacity-0 lg:group-hover:opacity-100 transition-opacity duration-700 lg:delay-100 pointer-events-none">
                     {experiences[2].desc}
                   </p>
                </div>
             </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
