import React from 'react';
import { motion } from 'framer-motion';
import { Server, Shield, Zap, Globe } from 'lucide-react';

function TSPlus() {
  return (
    <div className="min-h-screen pt-32 px-6 pb-20">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">
              TS PLUS
            </span>
          </h1>
          <p className="text-xl text-gray-400">Solution de connexion à distance et virtualisation</p>
        </motion.div>
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {[
            { icon: <Server size={48} />, title: "Accès distant", desc: "Connectez-vous à vos applications depuis n'importe où" },
            { icon: <Shield size={48} />, title: "Sécurité", desc: "Connexions cryptées et sécurisées" },
            { icon: <Zap size={48} />, title: "Performance", desc: "Vitesse et fluidité optimales" },
            { icon: <Globe size={48} />, title: "Multi-plateforme", desc: "Windows, Mac, Linux, Android, iOS" }
          ].map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8 hover:border-purple-500/50 transition-all"
            >
              <div className="text-purple-500 mb-4">{feature.icon}</div>
              <h3 className="text-2xl font-bold mb-3">{feature.title}</h3>
              <p className="text-gray-400">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default TSPlus;