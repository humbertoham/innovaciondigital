"use client";

import { motion } from "framer-motion";
import { FiUsers, FiTrendingUp, FiBarChart2, FiEye } from "react-icons/fi";

const stats = [
  {
    icon: <FiUsers />,
    value: "50+",
    label: "Empresas ayudadas",
  },
  {
    icon: <FiTrendingUp />,
    value: "120%",
    label: "Incremento promedio en engagement",
  },
  {
    icon: <FiEye />,
    value: "2M+",
    label: "Visualizaciones generadas",
  },
  {
    icon: <FiBarChart2 />,
    value: "150+",
    label: "Campañas lanzadas",
  },
];

export default function Stats() {
  return (
    <section className="py-20 bg-[var(--background-soft)]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        {/* Title */}
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--color-primary)]">
            Resultados que hablan por <span className="text-[var(--color-secondary)]">sí solos</span>
          </h2>

          <p className="mt-4 text-[var(--color-text-muted)]">
            Nuestra estrategia digital está enfocada en generar crecimiento real para tu negocio.
          </p>
        </div>

        {/* Stats grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">

          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -6 }}
              className="bg-white border border-[var(--border-color)] rounded-2xl p-8 text-center shadow-sm hover:shadow-lg transition"
            >
              <div className="flex justify-center text-3xl text-[var(--color-secondary)] mb-4">
                {stat.icon}
              </div>

              <div className="text-3xl font-bold text-[var(--color-primary)]">
                {stat.value}
              </div>

              <p className="mt-2 text-sm text-[var(--color-text-muted)]">
                {stat.label}
              </p>
            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}
