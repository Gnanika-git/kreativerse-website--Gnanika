"use client";

import { motion } from "framer-motion";

const services = [
  {
    title: "UI/UX Design",
    description:
      "Creating intuitive, user-centered designs that deliver seamless digital experiences.",
    image:
      "https://images.unsplash.com/photo-1559028012-481c04fa702d?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Web Development",
    description:
      "Building high-performance, scalable, and responsive websites for modern businesses.",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Brand Identity",
    description:
      "Crafting powerful visual identities that communicate your brand’s vision and values.",
    image:
      "https://images.unsplash.com/photo-1522199710521-72d69614c702?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Motion Graphics",
    description:
      "Bringing ideas to life through engaging animations and cinematic visuals.",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "3D Experiences",
    description:
      "Designing immersive 3D environments and interactive digital experiences.",
    image:
      "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Creative Strategy",
    description:
      "Developing innovative strategies to elevate brand growth and audience engagement.",
    image:
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=800&q=80",
  },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.2 },
  },
};

const item = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8 },
  },
};

export default function Services() {
  return (
    <section
      id="services"
      className="py-28 px-10 bg-gradient-to-b from-black to-gray-900 text-white"
    >
      {/* Top Badge + Heading */}
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="max-w-4xl mx-auto text-center mb-16"
      >
        <motion.div
          variants={item}
          className="inline-block px-6 py-2 mb-6 text-sm tracking-widest uppercase rounded-full border border-purple-500/40 bg-purple-500/10 text-purple-400"
        >
          Services
        </motion.div>

        <motion.h2
          variants={item}
          className="text-5xl font-extrabold bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 bg-clip-text text-transparent"
        >
          Our Expertise
        </motion.h2>
      </motion.div>

      {/* Services Grid */}
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="grid md:grid-cols-3 gap-10 max-w-7xl mx-auto"
      >
        {services.map((service, index) => (
          <motion.div
            key={index}
            variants={item}
            whileHover={{ scale: 1.05 }}
            className="rounded-3xl overflow-hidden border border-white/10 bg-white/5 backdrop-blur-lg group"
          >
            {/* Image */}
            <div className="h-48 overflow-hidden">
              <img
                src={service.image}
                alt={service.title}
                className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
              />
            </div>

            {/* Content */}
            <div className="p-6">
              <h3 className="text-xl font-semibold mb-3 bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
                {service.title}
              </h3>
              <p className="text-gray-400 text-sm">
                {service.description}
              </p>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}