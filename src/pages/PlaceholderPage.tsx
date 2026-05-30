import { motion } from "motion/react";

interface PlaceholderPageProps {
  title: string;
}

export function PlaceholderPage({ title }: PlaceholderPageProps) {
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen bg-brand-light pt-40 px-6 lg:px-12 flex flex-col items-center pb-32"
    >
      <span className="text-xs uppercase tracking-[0.2em] font-sans text-gray-500 mb-6 block border-b border-brand-dark/20 pb-2">
        OVERVIEW
      </span>
      <h1 className="text-5xl md:text-7xl font-serif text-brand-dark uppercase tracking-wide mb-12">
        {title}
      </h1>
      <div className="w-full max-w-4xl h-[400px] bg-white border border-brand-dark/10 flex items-center justify-center">
        <p className="text-gray-400 font-sans tracking-widest uppercase text-xs">
          Content for {title} page
        </p>
      </div>
    </motion.main>
  );
}
