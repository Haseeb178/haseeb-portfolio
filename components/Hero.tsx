"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import Particles from "@tsparticles/react";
import { loadFull } from "tsparticles";

export default function Hero() {
  const [pos, setPos] = useState({ x: 0, y: 0 });

  return (
    <section
      id="home"
      onMouseMove={(e) => setPos({ x: e.clientX, y: e.clientY })}
      className="relative min-h-[95vh] flex items-center overflow-hidden"
    >
      {/* floating particles */}
      <Particles
        id="tsparticles"
        options={{
          background: { color: "transparent" },
          particles: {
            number: { value: 40 },
            size: { value: 2 },
            move: { enable: true, speed: 0.5 },
            opacity: { value: 0.4 },
          },
        }}
        className="absolute inset-0 -z-10"
      />

      {/* mouse glow */}
      <div
        className="pointer-events-none absolute w-[500px] h-[500px] bg-blue-600/20 blur-[150px] rounded-full"
        style={{ left: pos.x - 250, top: pos.y - 250 }}
      />

      {/* image */}
      <motion.div
        initial={{ opacity: 0, x: -80 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
        className="absolute left-0 bottom-0 h-full hidden md:block"
      >
        <img
          src="/profile.png"
          className="h-full object-contain object-left drop-shadow-[0_0_90px_rgba(59,130,246,0.35)]"
        />
      </motion.div>

      {/* glass card text */}
      <motion.div
        initial={{ opacity: 0, y: 80 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="ml-auto w-full md:w-1/2 z-10"
      >
        <div className="backdrop-blur-xl bg-white/5 border border-white/10 p-10 rounded-2xl shadow-2xl space-y-6">
          <h1 className="text-5xl md:text-6xl font-bold leading-tight flex flex-wrap items-center gap-3">
            Hi, I’m
            <span className="relative w-[600px] h-[1.2em] overflow-hidden">
              <span className="absolute left-0 text-blue-400 whitespace-nowrap">
                <TypeAnimation
                  sequence={[
                    "Haseeb Ahmed",
                    2000,
                    "Full Stack Dev",
                    2000,
                  ]}
                  speed={50}
                  repeat={Infinity}
                />
              </span>
            </span>
          </h1>


          <h2 className="text-2xl text-blue-300 font-semibold">
            Creative Developer
          </h2>

          <p className="text-gray-400">
            I build modern, animated and high-performance web experiences.
          </p>

          <div className="flex gap-4">
            <a
              href="/cv.pdf"
              download
              className="bg-gradient-to-r from-blue-500 to-cyan-400 px-6 py-3 rounded-lg shadow-xl hover:scale-105 transition"
            >
              Download CV
            </a>

            <a
              href="#contact"
              className="border border-gray-600 px-6 py-3 rounded-lg hover:border-blue-400 hover:scale-105 transition"
            >
              Contact Me
            </a>
          </div>
        </div>

        {/* scroll button */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="text-center mt-10"
        >
          {/* <a href="#about" className="text-gray-400 text-sm">
            ↓ Scroll
          </a> */}
        </motion.div>
      </motion.div>
    </section>
  );
}
