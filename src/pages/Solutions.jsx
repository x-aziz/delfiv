import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import logicom_box from "../assets/Gemini_Generated_Image_oyrfpnoyrfpnoyrf-removebg-preview.png";
import tsplus_box from "../assets/download (1).png";

function Solutions() {
  return (
    <section className="pt-32 pb-24 px-6 bg-gray-900">
      <div className="max-w-7xl mx-auto text-center">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl font-bold mb-6"
        >
          Nos{" "}
          <span className="bg-gradient-to-r from-sky-500 to-purple-500 bg-clip-text text-transparent">
            Solutions
          </span>
        </motion.h1>

        <p className="text-gray-400 max-w-3xl mx-auto mb-16">
          Des solutions logicielles robustes adaptées aux entreprises
          commerciales et industrielles.
        </p>

        <div className="grid md:grid-cols-2 gap-10">
          {/* LOGICOM */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white/5 border border-white/10 rounded-2xl p-8 text-left hover:border-sky-500/50 transition-all"
          >
            <img
              src={logicom_box}
              alt="LOGICOM"
              className="h-auto mb-6 mx-auto"
            />
            <h3 className="text-2xl font-bold mb-3">LOGICOM</h3>
            <p className="text-gray-400 mb-6">
              Logiciel de gestion commerciale et industrielle complet.
            </p>
            <a
              href="/contact"
              className="inline-flex items-center gap-2 text-sky-500 hover:underline font-semibold"
            >
              Demander une démo <ArrowRight size={18} />
            </a>
          </motion.div>

          {/* TS PLUS */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white/5 border border-white/10 rounded-2xl p-8 text-left hover:border-sky-500/50 transition-all"
          >
            <img
              src={tsplus_box}
              alt="TS PLUS"
              className="h-auto mb-6 mx-auto"
            />
            <h3 className="text-2xl font-bold mb-3">TS PLUS</h3>
            <p className="text-gray-400 mb-6">
              Accès distant sécurisé aux applications et bureaux.
            </p>
            <a
              href="/tsplus"
              className="inline-flex items-center gap-2 text-sky-500 hover:underline font-semibold"
            >
              Découvrir <ArrowRight size={18} />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default Solutions;