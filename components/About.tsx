"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function About() {
  const sectionRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.fromTo(
        sectionRef.current,
        { opacity: 0, y: 100 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="min-h-screen px-10 py-28 bg-gradient-to-b from-black to-gray-900 text-white"
    >
      <div className="max-w-6xl mx-auto">

        {/* Top Badge */}
        <div className="text-center mb-16">
          <div className="inline-block px-6 py-2 mb-6 text-sm tracking-widest uppercase rounded-full border border-purple-500/40 bg-purple-500/10 text-purple-400">
            About
          </div>

          <h2 className="text-5xl font-extrabold bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 bg-clip-text text-transparent">
            Crafting Digital Stories
          </h2>
        </div>

        {/* Glass Card Box */}
        <div className="grid md:grid-cols-2 gap-12 items-center rounded-3xl border border-white/10 bg-white/5 backdrop-blur-lg p-10">

          {/* Left Content */}
          <div>
            <h3 className="text-2xl font-semibold mb-4 text-white">
              Who We Are
            </h3>

            <p className="text-gray-400 leading-relaxed mb-4">
              At <span className="text-white font-semibold">The Kreativerse</span>, 
              we specialize in crafting immersive digital experiences that blend 
              creativity, motion, and technology.
            </p>

            <p className="text-gray-400 leading-relaxed">
              From animated interfaces to interactive web platforms, 
              every detail is thoughtfully designed to elevate brand identity 
              and captivate audiences worldwide.
            </p>
          </div>

          {/* Right Image */}
          <div className="relative h-80 rounded-2xl overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1492724441997-5dc865305da7?auto=format&fit=crop&w=800&q=80"
              alt="Creative workspace"
              className="w-full h-full object-cover rounded-2xl"
            />

            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-tr from-purple-600 via-pink-600 to-blue-600 opacity-20"></div>
          </div>

        </div>
      </div>
    </section>
  );
}