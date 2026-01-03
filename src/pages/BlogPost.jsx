import React from 'react';
import { motion } from 'framer-motion';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Calendar, Tag } from 'lucide-react';
// Import your thumbnails again so they match the logic
import thumb1 from "../assets/thumblines/Gemini_Generated_Image_5g9v2q5g9v2q5g9v.png";
import thumb2 from "../assets/thumblines/Gemini_Generated_Image_d6896ed6896ed689.png";
import thumb3 from "../assets/thumblines/Gemini_Generated_Image_evevnwevevnwevev.png";
import thumb4 from "../assets/thumblines/Gemini_Generated_Image_g8mffag8mffag8mf.png";
import thumb5 from "../assets/thumblines/Gemini_Generated_Image_kja2zqkja2zqkja2.png";
import thumb6 from "../assets/thumblines/Gemini_Generated_Image_kxvblokxvblokxvb.png";

// 1. Keep the data accessible (Ideally this should be in a separate data.js file)
const allPosts = [
  {
    id: 1,
    title: "ABONNEMENT ANNUEL 2026",
    description: "Toutes les informations concernant le nouvel abonnement annuel pour l'année 2026.",
    category: "Actualité",
    date: "Janvier 2026",
    videoUrl: "https://www.youtube.com/embed/pVcuz1F15sc", 
  },
  {
    id: 2,
    title: "FORMATION VENTES - LOGICOM",
    description: "Apprenez à gérer vos ventes, factures et clients avec le logiciel Logicom.",
    category: "Formation",
    date: "Mars 2021",
    videoUrl: "https://www.youtube.com/embed/G1Cq_O7FkpM",
  },
  {
    id: 3,
    title: "INSTALLATION DE LOGICOM",
    description: "Guide étape par étape pour installer correctement Logicom sur votre ordinateur.",
    category: "Tutoriel",
    date: "Juin 2018",
    videoUrl: "https://www.youtube.com/embed/rx1t3dd7aG4",
  },
  {
    id: 4,
    title: "SAUVEGARDE DE DONNÉES",
    description: "Comment effectuer une sauvegarde de votre base de données pour sécuriser vos infos.",
    category: "Sécurité",
    date: "Janvier 2021",
    videoUrl: "https://www.youtube.com/embed/NI4blKkoovI",
  },
  {
    id: 5,
    title: "FORMATION ACHATS",
    description: "Maîtrisez la gestion des fournisseurs et des bons de réception.",
    category: "Formation",
    date: "Avril 2021",
    videoUrl: "https://www.youtube.com/embed/9BHnAxvSN9k",
  },
  {
    id: 6,
    title: "APPLICATION MOBILE INVENTAIRE",
    description: "Découvrez comment utiliser l'application mobile pour vos inventaires physiques.",
    category: "Mobile",
    date: "Mai 2021",
    videoUrl: "https://www.youtube.com/embed/Y1Vx_ueHdLc",
  }
];

function BlogPost() {
  const { id } = useParams(); // Gets the ID from the URL (/blog/1)
  const navigate = useNavigate();

  // 2. Find the specific post based on the ID
  const post = allPosts.find((p) => p.id === parseInt(id));

  // 3. Handle if the post is not found
  if (!post) {
    return (
      <div className="min-h-screen pt-32 text-center">
        <h2 className="text-2xl">Article non trouvé</h2>
        <button onClick={() => navigate('/blog')} className="text-sky-500 mt-4">Retour au blog</button>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-32 px-6 pb-20 bg-gray-900">
      <div className="max-w-4xl mx-auto">
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={() => navigate('/blog')}
          className="flex items-center gap-2 text-sky-500 hover:text-sky-400 mb-8 transition-colors"
        >
          <ArrowLeft size={20} />
          Retour au blog
        </motion.button>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-center gap-4 mb-6">
            <span className="px-4 py-2 bg-sky-500/20 text-sky-400 border border-sky-500/30 rounded-full text-sm font-semibold flex items-center gap-2">
              <Tag size={16} />
              {post.category}
            </span>
            <span className="text-gray-400 flex items-center gap-2">
              <Calendar size={16} />
              {post.date}
            </span>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold mb-8 text-white">{post.title}</h1>

          <div className="aspect-video bg-black rounded-3xl overflow-hidden mb-8 border border-white/10 shadow-2xl">
            {/* The src must be a YouTube EMBED link, not a normal watch link */}
            <iframe
              width="100%"
              height="100%"
              src={post.videoUrl}
              title={post.title}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>

          <div className="prose prose-invert max-w-none">
            <p className="text-xl text-gray-300 leading-relaxed">
              {post.description}
            </p>
            {/* You can add more text here later */}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default BlogPost;