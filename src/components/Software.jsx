import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Download } from "lucide-react";

const Software = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const software = [
    { name: "LOGICOM", description: "Logiciel complet de gestion commerciale et industrielle", gradient: "from-blue-600 to-cyan-600", downloads: ["Version DEMO", "Dossier 2.5 Setup", "Firebird 2.5.4"] },
    { name: "TS PLUS", description: "Solution de connexion à distance et virtualisation", gradient: "from-purple-600 to-pink-600", downloads: ["TsePlusSetup", "Connection Client"] },
  ];

  return (
    <section id="solutions" ref={ref} className="py-32 px-6 bg-gray-900">
      <div className="max-w-7xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} className="text-center mb-20">
          <span className="text-sky-500 font-semibold text-sm uppercase tracking-wider">Nos Solutions</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4">Logiciels & <span className="bg-gradient-to-r from-sky-500 to-purple-500 bg-clip-text text-transparent">Téléchargements</span></h2>
        </motion.div>
        <div className="grid md:grid-cols-2 gap-12">
          {software.map((soft, index) => (
            <div key={soft.name} className="bg-gradient-to-br from-gray-800 to-gray-900 border border-white/10 rounded-3xl p-8">
              <div className={`h-48 rounded-2xl bg-gradient-to-br ${soft.gradient} flex items-center justify-center mb-8 relative overflow-hidden`}>
                <h3 className="text-4xl font-bold z-10">{soft.name}</h3>
                <div className="absolute inset-0 bg-black/20 backdrop-blur-sm" />
              </div>
              <p className="text-gray-400 mb-6 text-lg">{soft.description}</p>
              <div className="space-y-3">
                {soft.downloads.map((dl) => (
                  <button key={dl} className="w-full px-6 py-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl flex items-center justify-between group transition-all">
                    <span className="font-semibold">{dl}</span>
                    <Download className="group-hover:text-sky-500" size={20} />
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Software;