import CTA from "@/components/CTA";
import FAQ from "@/components/FAQ";
import Hero from "@/components/Hero";
import Process from "@/components/Process";
import Services from "@/components/Services";
import Stats from "@/components/Stats";
import Image from "next/image";

export default function Home() {
  return (
    <>
    <Hero/>
    <Services/>
    <Process/>
    <Stats/>
    <FAQ/>
    <CTA/>
    </>
  );
}
