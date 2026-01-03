import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Play, ArrowRight } from "lucide-react";
import thumb1 from "../assets/thumblines/Gemini_Generated_Image_5g9v2q5g9v2q5g9v.png";
import thumb2 from "../assets/thumblines/Gemini_Generated_Image_d6896ed6896ed689.png";
import thumb3 from "../assets/thumblines/Gemini_Generated_Image_evevnwevevnwevev.png";
import thumb4 from "../assets/thumblines/Gemini_Generated_Image_g8mffag8mffag8mf.png";
import thumb5 from "../assets/thumblines/Gemini_Generated_Image_kja2zqkja2zqkja2.png";
import thumb6 from "../assets/thumblines/Gemini_Generated_Image_kxvblokxvblokxvb.png";

function BlogPage() {
  const navigate = useNavigate();
  const posts = [
    {
      id: 1,
      title: "ABONNEMENT ANNUEL 2026",
      description:
        "Toutes les informations concernant le nouvel abonnement annuel pour l'année 2026.",
      // Using YouTube HQ default thumbnail format
      thumbnail: thumb1,
      category: "Actualité",
      date: "Janvier 2026",
      videoUrl: "https://youtu.be/pVcuz1F15sc?si=d9rz_eqd9eICSOkR",
    },
    {
      id: 2,
      title: "FORMATION VENTES - LOGICOM",
      description:
        "Apprenez à gérer vos ventes, factures et clients avec le logiciel Logicom.",
      thumbnail: thumb2,

      category: "Formation",
      date: "Mars 2021",
      videoUrl: "https://youtu.be/G1Cq_O7FkpM?si=36ym2ShaK4GfnFV1",
    },
    {
      id: 3,
      title: "INSTALLATION DE LOGICOM",
      description:
        "Guide étape par étape pour installer correctement Logicom sur votre ordinateur.",
      thumbnail: thumb3,

      category: "Tutoriel",
      date: "Juin 2018",
      videoUrl: "https://youtu.be/rx1t3dd7aG4?si=FnqGOrVv7UIvaKcD",
    },
    {
      id: 4,
      title: "SAUVEGARDE DE DONNÉES",
      description:
        "Comment effectuer une sauvegarde de votre base de données pour sécuriser vos infos.",
      thumbnail: thumb4,

      category: "Sécurité",
      date: "Janvier 2021",
      videoUrl: "https://youtu.be/NI4blKkoovI?si=XyOf06OeQbwpSbpI",
    },
    {
      id: 5,
      title: "FORMATION ACHATS",
      description:
        "Maîtrisez la gestion des fournisseurs et des bons de réception.",
      thumbnail: thumb5,

      category: "Formation",
      date: "Avril 2021",
      videoUrl: "https://youtu.be/9BHnAxvSN9k?si=AY6y431H_vvDwQhs",
    },
    {
      id: 6,
      title: "APPLICATION MOBILE INVENTAIRE",
      description:
        "Découvrez comment utiliser l'application mobile pour vos inventaires physiques.",
      thumbnail: thumb6,
      category: "Mobile",
      date: "Mai 2021",
      videoUrl: "https://youtu.be/Y1Vx_ueHdLc?si=rjNnmuecAjhmHeKM",
    },
  ];

  return (
    <div className="min-h-screen pt-32 px-6 pb-20 bg-gray-900">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-sky-500 to-purple-500 bg-clip-text text-transparent">
              BLOG & TUTORIELS
            </span>
          </h1>
          <p className="text-xl text-gray-400">
            Retrouvez toutes nos formations Logicom en vidéo
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post, index) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              onClick={() => navigate(`/blog/${post.id}`)}
              className="group cursor-pointer"
            >
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl overflow-hidden hover:border-white/30 transition-all flex flex-col h-full">
                <div className="relative aspect-video overflow-hidden">
                  <img
                    src={post.thumbnail}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-center justify-center">
                    <div className="w-14 h-14 bg-sky-500 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg shadow-sky-500/20">
                      <Play size={24} fill="white" className="text-white" />
                    </div>
                  </div>
                </div>

                <div className="p-6 flex flex-col flex-grow">
                  <div className="flex items-center justify-between mb-3">
                    <span className="px-3 py-1 bg-sky-500/20 text-sky-400 border border-sky-500/30 rounded-full text-xs font-semibold">
                      {post.category}
                    </span>
                    <span className="text-sm text-gray-400">{post.date}</span>
                  </div>

                  <h3 className="text-xl font-bold mb-3 group-hover:text-sky-500 transition-colors line-clamp-2">
                    {post.title}
                  </h3>

                  <p className="text-gray-400 mb-6 line-clamp-3 text-sm flex-grow">
                    {post.description}
                  </p>

                  <div className="flex items-center text-sky-500 font-semibold mt-auto">
                    Regarder la vidéo
                    <ArrowRight
                      className="ml-2 group-hover:translate-x-2 transition-transform"
                      size={18}
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default BlogPage;
