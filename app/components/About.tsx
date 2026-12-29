"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section
      id="about"
      className="mt-40 px-6 md:px-10 flex justify-center relative"
    >
      {/* Glass Card Container */}
      <motion.div
        className="glass p-10 max-w-4xl rounded-3xl shadow-2xl border border-white/10"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        {/* Section Heading */}
        <h2 className="text-4xl font-bold mb-6 text-center gradient-text">
          About Me
        </h2>

        {/* Content Paragraph */}
        <p className="text-gray-300 leading-relaxed text-lg md:text-xl text-justify">
          I am an undergraduate at{" "}
          <strong className="text-white">IIT Kanpur</strong> pursuing a B.S. in
          Chemistry (expected 2028). I work across{" "}
          <strong className="text-white">machine learning</strong>,{" "}
          <strong className="text-white">optimization</strong>, and{" "}
          <strong className="text-white">full-stack software</strong>.
          <br />
          <br />
          As an AI/ML Intern at PolicyBazaar, I built XGBoost revenue
          forecasts that reached 8.5% MAPE against a naive baseline. I also
          lead a team of 40+ Secretaries as Manager of IIT Kanpur's Outreach
          Cell, and my undergraduate project is a multi-van evacuation planner
          for cyclone response.
        </p>

        {/* Highlighted Skills / Badges */}
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          {["Machine Learning", "Reinforcement Learning", "Optimization", "Time-Series Forecasting", "Full-Stack Web", "Data Analysis"].map((skill) => (
            <span
              key={skill}
              className="px-4 py-2 rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white font-medium text-sm md:text-base shadow-lg"
            >
              {skill}
            </span>
          ))}
        </div>
      </motion.div>
    </section>
  );
}