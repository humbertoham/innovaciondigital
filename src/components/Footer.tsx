"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { FiMail, FiPhone, FiMapPin } from "react-icons/fi";
import { FaInstagram, FaFacebook, FaLinkedin } from "react-icons/fa";

export default function Footer() {
  return (
   <footer className="bg-[var(--background-soft)] text-[var(--color-text)] mt-24 border-t border-[var(--border-color)]">


      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 grid md:grid-cols-4 gap-10">

        {/* Brand */}
        <div className="space-y-4">
          <h3 className="text-xl font-bold text-[var(--color-primary)]">
            Innovación <span className="text-[var(--color-secondary)]">Digital</span>
          </h3>

          <p className="text-[var(--color-text-muted)] text-sm leading-relaxed">
            Administramos tus redes sociales mediante la creación de contenido
            digital inteligente enfocado en generar ventas y crecimiento para
            tu negocio.
          </p>

          {/* Social Icons */}
          <div className="flex gap-4 pt-2">
            <motion.a
              whileHover={{ scale: 1.2 }}
              href="#"
              className="text-lg text-[var(--color-text-muted)] hover:text-[var(--color-secondary)] transition"
            >
              <FaInstagram />
            </motion.a>

            <motion.a
              whileHover={{ scale: 1.2 }}
              href="#"
              className="text-lg text-[var(--color-text-muted)] hover:text-[var(--color-secondary)] transition"
            >
              <FaFacebook />
            </motion.a>

            <motion.a
              whileHover={{ scale: 1.2 }}
              href="#"
              className="text-lg text-[var(--color-text-muted)] hover:text-[var(--color-secondary)] transition"
            >
              <FaLinkedin />
            </motion.a>
          </div>
        </div>

        {/* Navigation */}
        <div>
          <h4 className="font-semibold mb-4 text-[var(--color-secondary)]">
            Navegación
          </h4>

          <ul className="space-y-3 text-sm text-[var(--color-text-muted)]">
            <li>
              <Link href="#" className="hover:text-[var(--color-primary)] transition">
                Inicio
              </Link>
            </li>

            <li>
              <Link href="#servicios" className="hover:text-[var(--color-primary)] transition">
                Servicios
              </Link>
            </li>

            <li>
              <Link href="#proceso" className="hover:text-[var(--color-primary)] transition">
                Proceso
              </Link>
            </li>

            <li>
              <Link href="#resultados" className="hover:text-[var(--color-primary)] transition">
                Resultados
              </Link>
            </li>

            <li>
              <Link href="#contacto" className="hover:text-[var(--color-primary)] transition">
                Contacto
              </Link>
            </li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h4 className="font-semibold mb-4 text-[var(--color-secondary)]">
            Servicios
          </h4>

          <ul className="space-y-3 text-sm text-[var(--color-text-muted)]">
            <li>Gestión de Redes Sociales</li>
            <li>Creación de Contenido</li>
            <li>Estrategia de Marketing</li>
            <li>Publicidad Digital</li>
            <li>Optimización de Ventas</li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-semibold mb-4 text-[var(--color-secondary)]">
            Contacto
          </h4>

          <ul className="space-y-4 text-sm text-[var(--color-text-muted)]">

            <li className="flex items-center gap-3">
              <FiPhone className="text-[var(--color-secondary)]" />
              +52 81 0000 0000
            </li>

            <li className="flex items-center gap-3">
              <FiMail className="text-[var(--color-secondary)]" />
              contacto@innovaciondigital.com
            </li>

            <li className="flex items-center gap-3">
              <FiMapPin className="text-[var(--color-secondary)]" />
              Nuevo León, México
            </li>

          </ul>
        </div>

      </div>

      {/* Bottom Bar */}
      <div className="border-t border-[var(--border-color)]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-6 flex flex-col md:flex-row justify-between items-center gap-3 text-sm text-[var(--color-text-muted)]">

          <p>
            © {new Date().getFullYear()} Innovación Digital. Todos los derechos reservados.
          </p>

          <div className="flex gap-6">
            <Link href="#" className="hover:text-[var(--color-primary)] transition">
              Privacidad
            </Link>

            <Link href="#" className="hover:text-[var(--color-primary)] transition">
              Términos
            </Link>
          </div>

        </div>
      </div>

    </footer>
  );
}
