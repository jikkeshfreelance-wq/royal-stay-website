import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { images } from "../data/images";

export function ProjectsPreview() {
  const projects = [
    {
      image: images.villaExterior,
      title: "Royal Stay Kanchipuram",
      link: "/properties/kanchipuram",
    },
    {
      image: images.aptLiving,
      title: "Kanchi Sharavanam",
      link: "/properties/sharavanam",
    },
  ];

  return (
    <section className="py-24 px-6 lg:px-12 bg-white">
      <div className="max-w-7xl mx-auto space-y-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16">
          {projects.map((project, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.2 }}
              className="group cursor-pointer"
            >
              <div className="overflow-hidden bg-gray-100 aspect-[4/3] mb-6">
                <Link to={project.link}>
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                </Link>
              </div>
              <Link to={project.link} className="block text-center">
                <h3 className="text-xl font-serif text-brand-dark group-hover:text-brand-gold transition-colors">
                  {project.title}
                </h3>
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="flex justify-center mt-16">
          <Link
            to="/properties"
            className="border border-brand-dark px-10 py-4 text-xs font-sans tracking-[0.2em] uppercase hover:bg-brand-dark hover:text-white transition-all duration-300"
          >
            VIEW PROPERTIES
          </Link>
        </div>
      </div>
    </section>
  );
}
