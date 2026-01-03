import React, { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { MapPin, Phone, Mail, Check } from "lucide-react";

const Contact = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [submitted, setSubmitted] = useState(false);

  const locations = [
    {
      city: "Alger",
      address: "36 El-Alia Bab Ezzouar Oued Smar – Alger",
      phone: "023757360",
      email: "delfiv@delfiv.com",
    },
    {
      city: "Oran",
      address: "Rue Belair, Oran",
      phone: "+2135522977494",
      email: "delfiv@delfiv.com",
    },
    {
      city: "Ghardaia",
      address: "Rte Nationale N°49, Ghardaia", // Updated
      phone: "+213 (0)29 74-08-60", // Updated
      email: "delfiv@delfiv.com", // Updated
    },
    {
      city: "El Eulma",
      address: "ترقوي lpa, عمارة c رقم 47",
      phone: "+213699300900",
      email: "delfiv@delfiv.com",
    },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section
      id="contact"
      ref={ref}
      className="py-32 px-6 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
          >
            <h2 className="text-4xl font-bold mb-8">
              Prêt à <span className="text-sky-500">commencer?</span>
            </h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <input
                type="text"
                placeholder="Nom complet"
                className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-xl focus:border-sky-500 outline-none"
                required
              />
              <input
                type="email"
                placeholder="Email"
                className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-xl focus:border-sky-500 outline-none"
                required
              />
              <textarea
                rows="5"
                placeholder="Votre message"
                className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-xl focus:border-sky-500 outline-none resize-none"
                required
              />
              <button
                type="submit"
                className="w-full py-4 bg-gradient-to-r from-sky-500 to-purple-500 rounded-xl font-bold"
              >
                {submitted ? (
                  <Check className="mx-auto" />
                ) : (
                  "Envoyer le message"
                )}
              </button>
            </form>
          </motion.div>
          <div className="space-y-6">
            {locations.map((loc) => (
              <div
                key={loc.city}
                className="bg-white/5 p-6 rounded-2xl border border-white/10"
              >
                <h3 className="text-xl font-bold mb-3">{loc.city}</h3>
                <div className="space-y-2 text-gray-400">
                  <p className="flex items-center gap-2">
                    <MapPin size={16} /> {loc.address}
                  </p>
                  <p className="flex items-center gap-2">
                    <Phone size={16} /> {loc.phone}
                  </p>
                  <p className="flex items-center gap-2">
                    <Mail size={16} /> {loc.email}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
