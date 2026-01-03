import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Building2, Users, Award, TrendingUp } from 'lucide-react';

function Society() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <div className="min-h-screen pt-32 px-6 pb-20">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-primary-500 to-purple-500 bg-clip-text text-transparent">
              Société
            </span>
          </h1>
        </motion.div>

        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-12 mb-12"
        >
          <p className="text-xl text-gray-300 leading-relaxed mb-6">
            <strong className="text-white">DELFIV</strong> est une entreprise d'édition et de 
            commercialisation de logiciels. Il a pour mission de développer des logiciels intégrés 
            adaptés à la gestion des entreprises à caractère commercial et industriel.
          </p>
          
          <p className="text-xl text-gray-300 leading-relaxed">
            Il s'est fixé comme objectif de servir les différentes catégories de commerçants et 
            de producteurs en leur offrant une panoplie de logiciels simples, performants, 
            conviviaux et évolutifs destinés à améliorer leurs performances dans la gestion de 
            leurs entreprises.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { icon: <Building2 size={40} />, title: 'Depuis 1990', desc: 'Plus de 30 ans d\'expérience' },
            { icon: <Users size={40} />, title: '500+ Clients', desc: 'Entreprises satisfaites' },
            { icon: <Award size={40} />, title: 'Excellence', desc: 'Qualité garantie' },
            { icon: <TrendingUp size={40} />, title: 'Innovation', desc: 'Solutions modernes' }
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: i * 0.1 }}
              className="bg-gradient-to-br from-gray-800 to-gray-900 border border-primary-500/20 rounded-2xl p-8 text-center hover:border-primary-500/50 transition-all hover:scale-105"
            >
              <div className="text-primary-500 mb-4 flex justify-center">{item.icon}</div>
              <h3 className="text-2xl font-bold mb-2">{item.title}</h3>
              <p className="text-gray-400">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Society;