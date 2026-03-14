import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Innovación Digital | Marketing Inteligente",
  description:
    "Administramos tus redes sociales mediante creación de contenido digital estratégico enfocado en generar ventas y crecimiento para tu negocio.",
  keywords: [
    "marketing digital",
    "gestión de redes sociales",
    "contenido digital",
    "marketing para negocios",
    "agencia de marketing",
  ],
  authors: [{ name: "Innovación Digital" }],
  openGraph: {
    title: "Innovación Digital | Marketing Inteligente",
    description:
      "Impulsa tu negocio con contenido digital inteligente enfocado en ventas y crecimiento.",
    locale: "es_MX",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-white text-black`}
      >
        <Navbar/>
        {children}
        <Footer/>
      </body>
    </html>
  );
}
