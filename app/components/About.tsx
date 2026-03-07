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
          I am a second-year undergraduate at{" "}
          <strong className="text-white">IIT Kanpur</strong> pursuing a BS in
          Chemistry. Alongside my academic journey, I actively develop projects
          in <strong className="text-white">software engineering</strong>,{" "}
          <strong className="text-white">machine learning</strong>, and{" "}
          <strong className="text-white">AI systems</strong>.
          <br />
          <br />
          My passion lies in designing efficient algorithms, working with
          real-world data, and building scalable systems that deliver
          impactful results.
        </p>

        {/* Highlighted Skills / Badges */}
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          {["Software Engineering", "Machine Learning", "AI Systems", "Data Analysis"].map((skill) => (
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