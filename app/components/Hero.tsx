"use client"

import { motion } from "framer-motion"

export default function Hero() {
  return (
    <section className="relative w-full h-screen flex items-center justify-center overflow-hidden">
      
      {/* Animated Gradient Background */}
      <div className="absolute inset-0 bg-[length:400%_400%] animate-gradient bg-gradient-to-r from-oceanBlue via-seaFoam to-indigo-500" />
      {/* Overlay for better contrast */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Content Container */}
      <div className="relative z-10 text-center px-6 max-w-3xl">
        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl lg:text-7xl font-extrabold text-white tracking-tight"
        >
          Hi, I'm <span className="bg-clip-text text-transparent bg-gradient-to-r from-pink-300 to-purple-300">Anushka Nim</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="mt-4 text-xl text-gray-200"
        >
          B.S. Chemistry, IIT Kanpur · Building AI and full-stack systems
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 1 }}
          className="mt-6 text-gray-200"
        >
          I build data-driven systems that combine <br />
          machine learning, optimization and full-stack engineering. <br />
          My latest work includes a cyclone evacuation planner and SevaSetu, a workforce platform. <br />
          Open to <strong className="text-white">AI/ML, Data Science, SDE and PM roles</strong>.
        </motion.p>

        <motion.a
          href="https://github.com/ANUSHKAANIM"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.2 }}
          className="inline-block mt-8 px-8 py-3 bg-white text-indigo-700 font-semibold rounded-xl shadow-lg hover:scale-105 transition-transform"
        >
          View My Work
        </motion.a>
      </div>

      {/* Your Image (rounded, dynamic shadow) */}
      <motion.img
  src="/clear_code.gif"   // NOT /public/clear_code.gif
  alt="Anushka Nim"
  className="absolute right-8 bottom-8 w-40 h-40 lg:w-56 lg:h-56 rounded-full border-4 border-white shadow-2xl object-cover"
  initial={{ opacity: 0, scale: 0.8 }}
  animate={{ opacity: 1, scale: 1 }}
  transition={{ delay: 1 }}
/>
    </section>
  )
}