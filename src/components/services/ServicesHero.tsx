/**
 * @component ServicesHero
 * @page Services (/app/services/page.tsx)
 * @description Hero section for the Services page with background image and particle effects.
 * @shared false
 * @props none
 */
"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";
import Particles, { ParticlesProvider } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";
import { type ISourceOptions, type Engine } from "@tsparticles/engine";

import Image from "next/image";
import { scrollToSection } from "@/utils/scrollToSection";

const particlesInit = async (engine: Engine) => {
  await loadSlim(engine);
};

const ServicesHero = () => {

  const particlesOptions: ISourceOptions = useMemo(
    () => ({
      fpsLimit: 120,
      particles: {
        number: { value: 180, density: { enable: true, area: 800 } },
        color: { value: "#222" },
        shape: { type: "circle" },
        opacity: { value: 0.3 },
        size: { value: { min: 1, max: 8 } },
        move: { enable: true, speed: 4, direction: "bottom", random: false, straight: false, outModes: { default: "out" } },
      },
      detectRetina: true,
      fullScreen: { enable: false },
    }),
    []
  );

  return (
    <motion.section
      initial={{ opacity: 0, y: -20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false }}
      transition={{ duration: 0.8 }}
      className="relative text-center w-full overflow-hidden pt-[56px] md:pt-[77px]"
    >
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/backgrounds/services-dark-bg-optimised.webp"
          alt="Services - TwentyPercent Designs"
          fill
          priority
          loading="eager"
          sizes="100vw"
          fetchPriority="high"
          className="object-cover"
        />
      </div>
      
      <div className="container relative z-10 min-h-[350px] md:min-h-[480px] flex items-center justify-center">
        <div className="absolute inset-0 z-[-1]">
          <ParticlesProvider init={particlesInit}>
            <Particles id="tsparticles" options={particlesOptions} className="w-full h-full" />
          </ParticlesProvider>
        </div>
        
        <div className="w-full">
          <div className="flex flex-col items-center justify-center py-12 md:py-0">
            <motion.h1
              initial={{ opacity: 0, y: -50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="text-[25px] md:text-[45px] text-white font-[100] mb-[30px] uppercase leading-[1.2]"
            >
              <span className="eyebrow block mb-[10px]">Web Design & Branding Services</span>
              digital. graphic design. branding. <br className="hidden md:block" />
              built for impact.
            </motion.h1>
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }}
              transition={{ duration: 0.8, delay: 1 }}
            >
              <a
                href="#digital-design"
                onClick={(e) => scrollToSection(e, "digital-design")}
                className="inline-block px-[16px] py-[9px] border border-white text-white rounded-full text-[15px] font-normal tracking-wide hover:bg-white hover:text-black transition-all duration-300 uppercase"
              >
                Our Services
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.section>
  );
};

export default ServicesHero;


