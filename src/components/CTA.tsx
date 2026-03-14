"use client";

import { motion } from "framer-motion";
import { FiArrowRight, FiMessageCircle } from "react-icons/fi";

export default function CTA() {
  return (
    <section className="py-24">

      <div className="max-w-6xl mx-auto px-6 lg:px-8">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-3xl p-12 md:p-16 bg-[var(--color-primary)] text-white"
        >

          {/* Background glow */}
          <div className="absolute -top-32 -right-32 w-[400px] h-[400px] bg-[var(--color-secondary)] opacity-20 blur-[120px] rounded-full"></div>

          <div className="relative max-w-3xl">

            {/* Heading */}
            <h2 className="text-3xl text-white md:text-4xl font-bold leading-tight">
              ¿Listo para hacer crecer tus{" "}
              <span className="text-[var(--color-secondary)]">
                redes sociales?
              </span>
            </h2>

            {/* Description */}
            <p className="mt-4 text-gray-300 text-lg">
              Agenda una consulta y descubre cómo podemos ayudarte a atraer
              más clientes y aumentar las ventas de tu negocio mediante
              estrategias digitales inteligentes.
            </p>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mt-8">

              {/* Primary CTA */}
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="#contacto"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[var(--color-secondary)] text-black font-semibold hover:bg-[var(--color-accent)] transition shadow-md"
              >
                Agenda una consulta
                <FiArrowRight />
              </motion.a>

              {/* WhatsApp CTA */}
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="https://wa.me/528100000000"
                target="_blank"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl border border-white/30 text-white font-medium hover:bg-white/10 transition"
              >
                Enviar WhatsApp
                <FiMessageCircle />
              </motion.a>

            </div>

          </div>

        </motion.div>

      </div>

    </section>
  );
}
