"use client";
import { motion } from "framer-motion";

const projects = [
  {
    title: "Brand Identity",
    description: "Modern visual branding system for startups.",
    image: "https://images.unsplash.com/photo-1522199710521-72d69614c702",
  },
  {
    title: "E-Commerce Website",
    description: "High-performance online store experience.",
    image: "https://images.unsplash.com/photo-1492724441997-5dc865305da7",
  },
  {
    title: "Creative Portfolio",
    description: "Minimal portfolio for digital artists.",
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
  },
  {
    title: "Mobile App UI",
    description: "Clean and intuitive app interface design.",
    image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c",
  },
  {
    title: "Marketing Campaign",
    description: "Creative strategy for brand growth.",
    image: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429",
  },
  {
    title: "Landing Page Design",
    description: "Conversion-focused landing page design.",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
  },
];

export default function Portfolio() {
  return (
    <section
      id="portfolio"
      className="py-28 px-10 bg-gradient-to-b from-black to-gray-900 text-white"
    >
      {/* Top Navbar Box */}
      <div className="max-w-4xl mx-auto text-center mb-16">
        <div className="inline-block px-6 py-2 mb-6 text-sm tracking-widest uppercase rounded-full border border-purple-500/40 bg-purple-500/10 text-purple-400">
          Portfolio
        </div>

        <h2 className="text-5xl font-extrabold bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 bg-clip-text text-transparent">
          Selected Work
        </h2>
      </div>

      {/* Projects Grid */}
      <div className="grid md:grid-cols-3 gap-10 max-w-7xl mx-auto">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            className="relative h-80 rounded-3xl overflow-hidden group border border-white/10"
          >
            {/* Background Image */}
            <img
              src={`${project.image}?auto=format&fit=crop&w=800&q=80`}
              alt={project.title}
              className="absolute inset-0 w-full h-full object-cover"
            />

            {/* Dark Overlay */}
            <div className="absolute inset-0 bg-black/60 group-hover:bg-black/40 transition duration-300"></div>

            {/* Text Content */}
            <div className="relative z-10 flex flex-col justify-end h-full p-6">
              <h3 className="text-2xl font-bold mb-2">
                {project.title}
              </h3>
              <p className="text-gray-300 text-sm">
                {project.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}