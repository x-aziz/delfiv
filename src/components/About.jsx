import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const stats = [
    { number: "30+", label: "Années d'expérience" },
    { number: "500+", label: "Clients satisfaits" },
    { number: "24/7", label: "Support technique" },
    { number: "99%", label: "Taux de satisfaction" },
  ];

  return (
    <section id="société" ref={ref} className="py-32 px-6 bg-gray-900 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 50 }} animate={isInView ? { opacity: 1, y: 0 } : {}} className="text-center mb-20">
          <span className="text-sky-500 font-semibold text-sm uppercase tracking-wider">Qui sommes-nous?</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6">
            Votre <span className="bg-gradient-to-r from-sky-500 to-purple-500 bg-clip-text text-transparent">partenaire technologique</span> de confiance
          </h2>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto">
            DELFIV est une entreprise d'édition et de commercialisation de logiciels. Nous développons des solutions intégrées pour optimiser la gestion des entreprises.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div key={stat.label} initial={{ opacity: 0, scale: 0.5 }} animate={isInView ? { opacity: 1, scale: 1 } : {}} transition={{ delay: index * 0.1 }} className="relative group">
              <div className="bg-gradient-to-br from-gray-800 to-gray-900 border border-sky-500/20 rounded-2xl p-8 text-center hover:border-sky-500/50 transition-all hover:scale-105">
                <div className="text-4xl font-bold bg-gradient-to-r from-sky-500 to-purple-500 bg-clip-text text-transparent mb-2">{stat.number}</div>
                <div className="text-gray-400">{stat.label}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default About;