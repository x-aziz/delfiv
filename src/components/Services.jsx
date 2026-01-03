import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Server,
  Wrench,
  Shield,
  Globe,
  GraduationCap,
  Clock,
} from "lucide-react";

const Services = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const services = [
    {
      icon: <Server size={32} />,
      title: "Démonstration à Distance",
      description:
        "Présentations en ligne via TeamViewer et assistance technique.",
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: <Wrench size={32} />,
      title: "Assistance & Maintenance",
      description:
        "Réparation de données, démarrage logiciels, personnalisation.",
      color: "from-purple-500 to-pink-500",
    },
    {
      icon: <Shield size={32} />,
      title: "Installations & Configurations",
      description: "Systèmes informatiques, anti-virus, réseaux, mises à jour.",
      color: "from-green-500 to-emerald-500",
    },
    {
      icon: <Globe size={32} />,
      title: "Conseils Techniques",
      description: "Choix de matériels et logiciels adaptés à vos besoins.",
      color: "from-orange-500 to-red-500",
    },
    {
      icon: <GraduationCap size={32} />,
      title: "Formations",
      description:
        "Formation complète sur les fonctionnalités et stages complémentaires.",
      color: "from-indigo-500 to-purple-500",
    },
    {
      icon: <Clock size={32} />,
      title: "Support 24/7",
      description: "Assistance disponible par téléphone, internet et sur site.",
      color: "from-pink-500 to-rose-500",
    },
  ];

  return (
    <section
      id="services"
      ref={ref}
      className="py-32 px-6 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-20"
        >
          <span className="text-sky-500 font-semibold text-sm uppercase tracking-wider">
            Nos Services
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4">
            Solutions{" "}
            <span className="bg-gradient-to-r from-sky-500 to-purple-500 bg-clip-text text-transparent">
              complètes
            </span>
          </h2>
        </motion.div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="group relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:border-white/30 transition-all"
            >
              <div
                className={`w-16 h-16 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-6`}
              >
                {service.icon}
              </div>
              <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
              <p className="text-gray-400">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
