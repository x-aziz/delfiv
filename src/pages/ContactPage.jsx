import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Check } from 'lucide-react';

function ContactPage() {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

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
              CONTACT
            </span>
          </h1>
          <p className="text-xl text-gray-400">VOUS POUVEZ NOUS LA REJOINDRE</p>
        </motion.div>

        {/* Google Map */}
        <div className="mb-16 rounded-3xl overflow-hidden border border-white/10 h-96">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3196.3806928819565!2d3.184489!3d36.724167!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzbCsDQzJzI3LjAiTiAzwrAxMScwNC4yIkU!5e0!3m2!1sen!2sdz!4v1234567890"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
          />
        </div>

        {/* Contact Sections */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8"
          >
            <MapPin className="mx-auto text-sky-500 mb-4" size={48} />
            <h2 className="text-2xl font-bold text-sky-500 mb-4">Adresse</h2>
            <div className="space-y-2 text-gray-300 text-sm">
              <p><strong>ALGER:</strong> Madraque N° 34 El Alia Bab Ezzouar</p>
              <p><strong>ORAN:</strong> Bd Aïn EL Beida</p>
              <p><strong>OUARGLA:</strong> Rte Nationale N° 49</p>
              <p><strong>SETIF:</strong> El Ezhora Eifa Bat, Q, N° 47</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-center bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8"
          >
            <Phone className="mx-auto text-sky-500 mb-4" size={48} />
            <h2 className="text-2xl font-bold text-sky-500 mb-4">Téléphone</h2>
            <div className="space-y-2 text-gray-300 text-sm">
              <p>Alger: +213 (0)23 75-73-57</p>
              <p>Oran: +213 (0)41 84-37-34</p>
              <p>Ouargla: +213 (0)29 74-08-60</p>
              <p>Setif: +213 (0)44 77-86-66</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-center bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8"
          >
            <Mail className="mx-auto text-sky-500 mb-4" size={48} />
            <h2 className="text-2xl font-bold text-sky-500 mb-4">Email</h2>
            <div className="space-y-2 text-gray-300 text-sm">
              <p>contact@delfiv.com</p>
              <p>support@delfiv.com</p>
              <p>info@delfiv.com</p>
            </div>
          </motion.div>
        </div>

        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto"
        >
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8">
            <h2 className="text-3xl font-bold text-center mb-8">
              <span className="text-sky-500">Prêt à commencer?</span>
            </h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold mb-2">Nom complet</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-xl focus:border-sky-500 focus:outline-none transition-all text-white"
                    placeholder="Votre nom"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">Email</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-xl focus:border-sky-500 focus:outline-none transition-all text-white"
                    placeholder="votre@email.com"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold mb-2">Téléphone</label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-xl focus:border-sky-500 focus:outline-none transition-all text-white"
                    placeholder="+213 XXX XX XX XX"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">Sujet</label>
                  <input
                    type="text"
                    required
                    value={formData.subject}
                    onChange={(e) => setFormData({...formData, subject: e.target.value})}
                    className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-xl focus:border-sky-500 focus:outline-none transition-all text-white"
                    placeholder="Sujet de votre message"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Message</label>
                <textarea
                  required
                  rows="6"
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-xl focus:border-sky-500 focus:outline-none transition-all text-white resize-none"
                  placeholder="Décrivez votre projet..."
                />
              </div>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full px-8 py-4 bg-gradient-to-r from-sky-500 to-purple-500 rounded-xl font-semibold hover:shadow-2xl hover:shadow-sky-500/50 transition-all"
              >
                {submitted ? (
                  <span className="flex items-center justify-center gap-2">
                    <Check size={20} /> Message envoyé!
                  </span>
                ) : (
                  'Envoyer le message'
                )}
              </motion.button>
            </form>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default ContactPage;
             