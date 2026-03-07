"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiOutlineMenu, HiOutlineX } from "react-icons/hi";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center backdrop-blur-lg bg-white/5 border-b border-white/10 rounded-b-xl shadow-lg">
        {/* Logo */}
        <motion.a
          href="#home"
          className="text-2xl font-bold gradient-text"
          whileHover={{ scale: 1.1 }}
        >
          Anushka Nim
        </motion.a>

        {/* Desktop Links */}
        <div className="hidden md:flex space-x-8">
          {navLinks.map((link) => (
            <motion.a
              key={link.name}
              href={link.href}
              className="text-gray-200 hover:text-white font-medium transition-colors"
              whileHover={{ y: -2 }}
            >
              {link.name}
            </motion.a>
          ))}
          <motion.a
            href="https://github.com/ANUSHKAANIM"
            className="px-5 py-2 rounded-lg bg-gradient-to-r from-oceanBlue via-seaFoam to-indigo-500 text-white font-semibold hover:scale-105 transition-transform shadow-lg"
            whileHover={{ scale: 1.05 }}
          >
            View Work
          </motion.a>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? (
              <HiOutlineX className="w-7 h-7 text-white" />
            ) : (
              <HiOutlineMenu className="w-7 h-7 text-white" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden bg-white/5 backdrop-blur-lg border-b border-white/10 shadow-lg"
          >
            <div className="flex flex-col space-y-4 px-6 py-6">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-gray-200 hover:text-white font-medium text-lg"
                  onClick={() => setMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <a
                href="https://github.com/ANUSHKAANIM"
                className="px-5 py-2 rounded-lg bg-gradient-to-r from-oceanBlue via-seaFoam to-indigo-500 text-white font-semibold hover:scale-105 transition-transform shadow-lg text-center"
              >
                View Work
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}