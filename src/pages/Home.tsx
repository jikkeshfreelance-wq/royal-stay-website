import { motion } from "motion/react";
import { Hero } from "../components/Hero";
import { ExperienceSection } from "../components/ExperienceSection";
import { GlimpseSection } from "../components/GlimpseSection";
import { AmenitiesSection } from "../components/AmenitiesSection";
import { LocationSection } from "../components/LocationSection";
import { TestimonialSection } from "../components/TestimonialSection";
import { FAQSection } from "../components/FAQSection";
import { CTASection } from "../components/CTASection";

export function Home() {
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-[#FBFBF9]"
    >
      <Hero />
      <ExperienceSection />
      <GlimpseSection />
      <AmenitiesSection />
      <LocationSection />
      <TestimonialSection />
      <FAQSection />
      <CTASection />
    </motion.main>
  );
}
