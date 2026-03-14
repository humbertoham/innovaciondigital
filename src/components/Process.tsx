"use client";

import { motion } from "framer-motion";
import {
  FiSearch,
  FiTarget,
  FiEdit3,
  FiTrendingUp,
} from "react-icons/fi";

const steps = [
  {
    icon: <FiSearch />,
    title: "Análisis de tu negocio",
    description:
      "Estudiamos tu marca, tu mercado y tu audiencia para identificar oportunidades de crecimiento.",
  },
  {
    icon: <FiTarget />,
    title: "Estrategia digital",
    description:
      "Diseñamos una estrategia de contenido enfocada en atraer clientes potenciales y generar ventas.",
  },
  {
    icon: <FiEdit3 />,
    title: "Creación de contenido",
    description:
      "Creamos contenido visual atractivo optimizado para redes sociales y engagement.",
  },
  {
    icon: <FiTrendingUp />,
    title: "Optimización y crecimiento",
    description:
      "Analizamos resultados constantemente para mejorar el rendimiento y maximizar tus ventas.",
  },
];

export default function Process() {
  return (
    <section id="proceso" className="py-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        {/* Title */}
        <div className="max-w-2xl mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--color-primary)]">
            Nuestro <span className="text-[var(--color-secondary)]">Proceso</span>
          </h2>

          <p className="mt-4 text-[var(--color-text-muted)]">
            Trabajamos con una metodología clara para ayudarte a crecer en redes
            sociales y convertir seguidores en clientes.
          </p>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">

          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -6 }}
              className="relative bg-white border border-[var(--border-color)] rounded-2xl p-8 shadow-sm hover:shadow-lg transition"
            >
              {/* Step number */}
              <div className="absolute -top-4 -left-4 w-10 h-10 flex items-center justify-center rounded-full bg-[var(--color-secondary)] text-black font-bold text-sm">
                {index + 1}
              </div>

              {/* Icon */}
              <div className="text-3xl text-[var(--color-secondary)] mb-4">
                {step.icon}
              </div>

              {/* Title */}
              <h3 className="font-semibold text-lg text-[var(--color-primary)]">
                {step.title}
              </h3>

              {/* Description */}
              <p className="mt-3 text-sm text-[var(--color-text-muted)] leading-relaxed">
                {step.description}
              </p>
            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}
