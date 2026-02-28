"use client";

import { motion } from "framer-motion";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
    },
  },
};

export default function Contact() {
  return (
    <section
      id="contact"
      className="py-28 px-6 bg-gradient-to-b from-black to-gray-900 text-white"
    >
      {/* Top Section */}
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="max-w-4xl mx-auto text-center mb-16"
      >
        {/* Contact Badge */}
        <motion.div
          variants={item}
          className="inline-block px-6 py-2 mb-6 text-sm tracking-widest uppercase rounded-full border border-purple-500/40 bg-purple-500/10 text-purple-400"
        >
          Contact
        </motion.div>

        <motion.h2
          variants={item}
          className="text-5xl font-extrabold mb-6 bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 bg-clip-text text-transparent"
        >
          Let’s Create Something Amazing
        </motion.h2>

        <motion.p
          variants={item}
          className="text-gray-400 text-lg"
        >
          Have a project in mind? We'd love to hear from you.
        </motion.p>
      </motion.div>

      {/* Contact Form */}
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="max-w-3xl mx-auto bg-white/5 backdrop-blur-lg p-10 rounded-3xl border border-white/10"
      >
        <motion.div variants={item} className="mb-6">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full p-4 rounded-xl bg-black/40 border border-gray-700 focus:border-purple-500 outline-none transition"
          />
        </motion.div>

        <motion.div variants={item} className="mb-6">
          <input
            type="email"
            placeholder="Your Email"
            className="w-full p-4 rounded-xl bg-black/40 border border-gray-700 focus:border-purple-500 outline-none transition"
          />
        </motion.div>

        <motion.div variants={item} className="mb-8">
          <textarea
            rows={5}
            placeholder="Your Message"
            className="w-full p-4 rounded-xl bg-black/40 border border-gray-700 focus:border-purple-500 outline-none transition"
          />
        </motion.div>

        <motion.button
          variants={item}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          className="w-full py-4 rounded-xl font-semibold bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 hover:opacity-90 transition"
        >
          Send Message 🚀
        </motion.button>
      </motion.div>
    </section>
  );
}