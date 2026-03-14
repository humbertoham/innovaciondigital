"use client";

import { motion } from "framer-motion";
import {
  FiInstagram,
  FiEdit3,
  FiTrendingUp,
  FiBarChart2,
} from "react-icons/fi";

const services = [
  {
    icon: <FiInstagram />,
    title: "Gestión de Redes Sociales",
    description:
      "Administramos tus redes sociales con una estrategia enfocada en atraer clientes y fortalecer tu marca.",
  },
  {
    icon: <FiEdit3 />,
    title: "Creación de Contenido",
    description:
      "Diseñamos contenido visual y estratégico que conecta con tu audiencia y genera interacción.",
  },
  {
    icon: <FiTrendingUp />,
    title: "Publicidad Digital",
    description:
      "Creamos campañas publicitarias optimizadas para atraer nuevos clientes y aumentar tus ventas.",
  },
  {
    icon: <FiBarChart2 />,
    title: "Estrategia de Marketing",
    description:
      "Analizamos tu negocio y desarrollamos estrategias digitales para lograr crecimiento sostenible.",
  },
];

export default function Services() {
  return (
    <section id="servicios" className="py-24 bg-[var(--background-soft)]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        {/* Section header */}
        <div className="max-w-2xl mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--color-primary)]">
            Nuestros <span className="text-[var(--color-secondary)]">Servicios</span>
          </h2>

          <p className="mt-4 text-[var(--color-text-muted)]">
            Ayudamos a empresas y emprendedores a crecer en redes sociales
            mediante estrategias digitales enfocadas en resultados.
          </p>
        </div>

        {/* Services grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -6 }}
              className="bg-white border border-[var(--border-color)] rounded-2xl p-6 shadow-sm hover:shadow-lg transition"
            >
              <div className="text-2xl text-[var(--color-secondary)] mb-4">
                {service.icon}
              </div>

              <h3 className="font-semibold text-lg text-[var(--color-primary)]">
                {service.title}
              </h3>

              <p className="mt-3 text-sm text-[var(--color-text-muted)] leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
}
