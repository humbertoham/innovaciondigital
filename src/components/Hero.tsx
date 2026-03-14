"use client";

import { motion } from "framer-motion";
import { FiArrowRight } from "react-icons/fi";

export default function Hero() {
  return (
    <section className="relative pt-32 pb-24 overflow-hidden">

      {/* Background glow */}
      <div className="absolute inset-0 -z-10 flex justify-center">
        <div className="w-[600px] h-[600px] bg-[var(--color-secondary-soft)] blur-[120px] opacity-40 rounded-full"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        <div className="max-w-3xl">

          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--background-soft)] border border-[var(--border-color)] text-sm text-[var(--color-text-muted)] mb-6"
          >
            Marketing Inteligente
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-[var(--color-primary)]"
          >
            Crecemos tus redes sociales{" "}
            <span className="text-[var(--color-secondary)]">
              para generar ventas
            </span>
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-6 text-lg text-[var(--color-text-muted)] max-w-xl"
          >
            Administramos tus redes sociales mediante creación de contenido
            digital estratégico enfocado en atraer clientes y aumentar las
            ventas de tu negocio.
          </motion.p>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
            className="flex flex-col sm:flex-row gap-4 mt-8"
          >

            {/* Primary CTA */}
            <a
              href="#contacto"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[var(--color-secondary)] text-black font-semibold hover:bg-[var(--color-accent)] transition shadow-md"
            >
              Agenda una consulta
              <FiArrowRight />
            </a>

            {/* Secondary CTA */}
            <a
              href="#servicios"
              className="inline-flex items-center justify-center px-6 py-3 rounded-xl border border-[var(--border-color)] text-[var(--color-primary)] font-medium hover:bg-[var(--background-soft)] transition"
            >
              Ver servicios
            </a>

          </motion.div>

          {/* Trust text */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mt-8 text-sm text-[var(--color-text-muted)]"
          >
            Estrategia · Contenido · Crecimiento
          </motion.p>

        </div>

      </div>

    </section>
  );
}
