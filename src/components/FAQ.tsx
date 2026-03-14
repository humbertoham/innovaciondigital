"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiChevronDown } from "react-icons/fi";

const faqs = [
  {
    question: "¿Cuánto cuesta el servicio de gestión de redes sociales?",
    answer:
      "El precio depende del tipo de servicio, la cantidad de contenido y las redes sociales que deseas administrar. Contáctanos para recibir una propuesta personalizada.",
  },
  {
    question: "¿En cuánto tiempo se ven resultados?",
    answer:
      "Los primeros resultados suelen verse entre 30 y 90 días dependiendo de la estrategia, la industria y el estado actual de tus redes sociales.",
  },
  {
    question: "¿Qué redes sociales manejan?",
    answer:
      "Trabajamos principalmente con Instagram, Facebook y TikTok, aunque también podemos ayudarte con LinkedIn dependiendo de tu tipo de negocio.",
  },
  {
    question: "¿Incluyen publicidad pagada?",
    answer:
      "Sí. Podemos crear y administrar campañas de publicidad digital optimizadas para generar clientes potenciales y aumentar tus ventas.",
  },
  {
    question: "¿Trabajan con cualquier tipo de negocio?",
    answer:
      "Sí. Hemos trabajado con emprendedores, negocios locales y empresas que buscan crecer su presencia digital y generar más clientes.",
  },
];

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-24">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">

        {/* Section title */}
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--color-primary)]">
            Preguntas <span className="text-[var(--color-secondary)]">Frecuentes</span>
          </h2>

          <p className="mt-4 text-[var(--color-text-muted)]">
            Respondemos algunas de las preguntas más comunes sobre nuestros servicios.
          </p>
        </div>

        {/* FAQ list */}
        <div className="space-y-4">

          {faqs.map((faq, index) => {
            const isOpen = activeIndex === index;

            return (
              <div
                key={index}
                className="border border-[var(--border-color)] rounded-xl overflow-hidden"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full flex items-center justify-between text-left px-6 py-5 font-medium text-[var(--color-primary)] hover:bg-[var(--background-soft)] transition"
                >
                  {faq.question}

                  <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.25 }}
                  >
                    <FiChevronDown />
                  </motion.div>
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="px-6 pb-5 text-[var(--color-text-muted)]"
                    >
                      {faq.answer}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}

        </div>
      </div>
    </section>
  );
}
