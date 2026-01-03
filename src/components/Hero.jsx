import React from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ChevronDown, ArrowRight } from "lucide-react";
import ParticleBackground from "./ParticleBackground";

const Hero = () => {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 150]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      <ParticleBackground />
      <motion.div className="relative z-10 text-center px-6 max-w-5xl" style={{ y, opacity }}>
        <motion.div initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="mb-6">
          <span className="px-6 py-2 bg-sky-500/20 border border-sky-500/50 rounded-full text-sky-400 text-sm font-semibold">
            Depuis 1990 • Votre partenaire technologique
          </span>
        </motion.div>

        <motion.h1 initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
          Solutions Logicielles<br />
          <span className="bg-gradient-to-r from-sky-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
            Innovantes & Performantes
          </span>
        </motion.h1>

        <motion.p initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="text-xl text-gray-400 mb-12 max-w-3xl mx-auto">
          DELFIV développe des logiciels intégrés adaptés à la gestion des entreprises commerciales et industrielles. Excellence technique depuis plus de 30 ans.
        </motion.p>

        <div className="flex flex-wrap gap-6 justify-center">
          <motion.a href="#contact" className="group px-8 py-4 bg-gradient-to-r from-sky-500 to-purple-500 rounded-full text-white font-semibold flex items-center gap-2 hover:shadow-2xl hover:shadow-sky-500/50" whileHover={{ scale: 1.05, y: -2 }}>
            Demander une démo <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
          </motion.a>
          <motion.a href="#services" className="px-8 py-4 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-white font-semibold hover:bg-white/20" whileHover={{ scale: 1.05, y: -2 }}>
            Découvrir nos services
          </motion.a>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;