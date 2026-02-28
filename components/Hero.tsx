"use client";

import { motion } from "framer-motion";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.25 },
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

export default function Hero() {
  const scrollToSection = (id: string) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative h-screen flex flex-col justify-center items-center text-center overflow-hidden bg-gradient-to-b from-black to-gray-900 text-white">

      {/* ===== Professional Navbar ===== */}
      <div className="absolute top-6 left-1/2 -translate-x-1/2 z-30">
        <div className="flex items-center gap-8 px-8 py-3 rounded-full border border-purple-500/30 bg-black/40 backdrop-blur-md">
          
          <motion.h2
            animate={{ scale: [1, 1.08, 1] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="text-lg font-bold tracking-widest bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 bg-clip-text text-transparent"
          >
            GNANIKA
          </motion.h2>

          <div className="hidden md:flex gap-6 text-sm uppercase tracking-wide text-purple-300">
            {["about", "services", "portfolio", "contact"].map((section) => (
              <button
                key={section}
                onClick={() => scrollToSection(section)}
                className="hover:text-white transition"
              >
                {section}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile Navbar */}
      <div className="absolute top-6 right-6 md:hidden z-30">
        <button
          onClick={() => scrollToSection("portfolio")}
          className="px-4 py-2 rounded-full text-sm bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600"
        >
          Menu
        </button>
      </div>

      {/* ===== Animated Background Glow ===== */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.35, 0.6, 0.35],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
        }}
        className="absolute w-[500px] h-[500px] bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 rounded-full blur-3xl opacity-40"
      />

      {/* ===== Hero Content ===== */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="z-10 px-6"
      >
        <motion.div
          variants={item}
          className="inline-block px-6 py-2 mb-6 text-sm tracking-widest uppercase rounded-full border border-purple-500/40 bg-purple-500/10 text-purple-400"
        >
          Welcome
        </motion.div>

        <motion.h1
          variants={item}
          className="text-5xl md:text-8xl font-extrabold tracking-wide bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 bg-clip-text text-transparent"
        >
          The Kreativerse
        </motion.h1>

        <motion.p
          variants={item}
          className="mt-6 text-lg md:text-xl text-gray-400 max-w-2xl mx-auto"
        >
          Where Creativity Meets Motion.  
          We craft immersive digital experiences that inspire.
        </motion.p>

        <motion.button
          variants={item}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => scrollToSection("portfolio")}
          className="mt-10 px-8 md:px-10 py-3 md:py-4 rounded-full font-semibold bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 hover:opacity-90 transition"
        >
          Explore Projects 🚀
        </motion.button>
      </motion.div>

      {/* ===== Scroll Indicator ===== */}
      <div className="absolute bottom-8 flex flex-col items-center z-20">
        <motion.div
          animate={{ y: [0, 12, 0] }}
          transition={{ duration: 1.8, repeat: Infinity }}
          className="w-6 h-10 border-2 border-purple-400 rounded-full flex justify-center"
        >
          <div className="w-1 h-2 bg-purple-400 rounded-full mt-2" />
        </motion.div>
        <p className="text-xs mt-2 text-purple-300 tracking-widest">
          Scroll
        </p>
      </div>
    </section>
  );
}