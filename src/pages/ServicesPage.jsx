import React from 'react';
import { motion } from 'framer-motion';
import { Phone, Globe, Wrench, Shield, GraduationCap, HeadphonesIcon } from 'lucide-react';

function ServicesPage() {
  const services = [
    {
      title: "Moyens d'assistance",
      icon: <HeadphonesIcon size={32} />,
      items: [
        "Par téléphone",
        "Via Internet",
        "Via le logiciel de maintenance à distance TeamViewer 7",
        "Sur site"
      ]
    },
    {
      title: "Assistance",
      icon: <Wrench size={32} />,
      items: [
        "Réparation de données",
        "Démarrage de logiciels",
        "Personnalisation des états de sortie"
      ]
    },
    {
      title: "Installations et configurations",
      icon: <Shield size={32} />,
      items: [
        "Outils et Systèmes informatiques",
        "Programmes anti-virus",
        "Réseaux",
        "Logiciels",
        "Mises à jours de logiciels"
      ]
    },
    {
      title: "Conseils",
      icon: <Globe size={32} />,
      items: [
        "Choix des matériels",
        "Choix des logiciels utilitaires"
      ]
    },
    {
      title: "Formations",
      icon: <GraduationCap size={32} />,
      items: [
        "Formation sur les fonctionnalités des logiciels au démarrage",
        "Stages complémentaires sur les logiciels"
      ]
    }
  ];

  return (
    <div className="min-h-screen pt-32 px-6 pb-20">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-sky-500 to-purple-500 bg-clip-text text-transparent">
              Services
            </span>
          </h1>
        </motion.div>

        <div className="space-y-12">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8 hover:border-white/30 transition-all"
            >
              <div className="flex items-start gap-6">
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-sky-500 to-purple-500 flex items-center justify-center flex-shrink-0">
                  {service.icon}
                </div>
                <div className="flex-1">
                  <h2 className="text-3xl font-bold text-sky-500 mb-6">{service.title}</h2>
                  <ul className="space-y-3">
                    {service.items.map((item, i) => (
                      <li key={i} className="flex items-start gap-3 text-gray-300">
                        <span className="w-2 h-2 bg-sky-500 rounded-full mt-2 flex-shrink-0"></span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default ServicesPage;