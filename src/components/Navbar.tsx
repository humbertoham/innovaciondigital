"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { FiMenu, FiX, FiPhone, FiMail } from "react-icons/fi";

const navLinks = [
  { name: "Inicio", href: "#" },
  { name: "Servicios", href: "#servicios" },
  { name: "Proceso", href: "#proceso" },
  { name: "Resultados", href: "#resultados" },
  { name: "Contacto", href: "#contacto" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const menuVariants = {
    hidden: { opacity: 0, y: -10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: -8 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <header
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/80 backdrop-blur-lg shadow-md border-b border-gray-200"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between py-4">

        {/* Logo */}
        <Link
          href="/"
          className="text-xl font-bold text-brand-blue tracking-tight"
        >
          Innovación <span className="text-brand-gold">Digital</span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-10">

          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-gray-700 hover:text-brand-gold transition font-medium relative group"
            >
              {link.name}

              <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-brand-gold transition-all group-hover:w-full"></span>
            </Link>
          ))}

          {/* CTA */}
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            href="#contacto"
            className="bg-brand-gold hover:bg-brand-goldBright text-black px-6 py-2.5 rounded-xl font-semibold shadow-md transition"
          >
            Agenda una consulta
          </motion.a>

        </div>

        {/* Mobile button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-2xl text-brand-blue"
        >
          {isOpen ? <FiX /> : <FiMenu />}
        </button>

      </nav>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            variants={menuVariants}
            initial="hidden"
            animate="visible"
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden"
          >
            <div className="mx-6 mb-6 bg-white rounded-2xl shadow-xl border border-gray-200 p-6 flex flex-col gap-8">

              {/* Links */}
              <div className="flex flex-col gap-6">
                {navLinks.map((link) => (
                  <motion.div key={link.name} variants={itemVariants}>
                    <Link
                      href={link.href}
                      onClick={() => setIsOpen(false)}
                      className="text-lg font-medium text-gray-800 hover:text-brand-gold transition"
                    >
                      {link.name}
                    </Link>
                  </motion.div>
                ))}
              </div>

              {/* CTA */}
              <motion.a
                variants={itemVariants}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                href="#contacto"
                className="bg-brand-gold hover:bg-brand-goldBright text-black py-3 rounded-xl font-semibold text-center shadow"
              >
                Agenda una consulta
              </motion.a>

              {/* Divider */}
              <div className="border-t border-gray-200 pt-6 flex flex-col gap-4 text-sm text-gray-600">

                <motion.div
                  variants={itemVariants}
                  className="flex items-center gap-3"
                >
                  <FiPhone className="text-brand-gold" />
                  <span>+52 81 0000 0000</span>
                </motion.div>

                <motion.div
                  variants={itemVariants}
                  className="flex items-center gap-3"
                >
                  <FiMail className="text-brand-gold" />
                  <span>contacto@innovaciondigital.com</span>
                </motion.div>

              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </header>
  );
}
