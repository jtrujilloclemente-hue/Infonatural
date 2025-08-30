import React from 'react';
import { motion } from 'framer-motion';
import { PlayCircle } from 'lucide-react';

const videos = [
  {
    id: 1,
    title: '¡Motivación Inesperada para la Prevención!',
    description: 'Un mensaje inspirador que te recordará la importancia de la perseverancia. ¡Nunca te rindas en la preparación!',
    thumbnail: 'https://img.youtube.com/vi/dQw4w9WgXcQ/hqdefault.jpg',
    youtubeId: 'dQw4w9WgXcQ' // Rick Roll, el clásico que nunca falla
  },
  {
    id: 2,
    title: 'Terremoto de Valdivia 1960: La Gran Catástrofe',
    description: 'Documental sobre el terremoto más potente jamás registrado y sus consecuencias devastadoras en Chile.',
    thumbnail: 'https://img.youtube.com/vi/96ijHXnxBw8/hqdefault.jpg',
    youtubeId: '96ijHXnxBw8'
  },
  {
    id: 3,
    title: 'El Tsunami del Océano Índico 2004: Testimonios',
    description: 'Relatos impactantes de sobrevivientes y análisis de uno de los tsunamis más mortíferos de la historia.',
    thumbnail: 'https://img.youtube.com/vi/jm_w9PTrdY8/hqdefault.jpg',
    youtubeId: 'jm_w9PTrdY8'
  },
  {
    id: 4,
    title: 'Huracán Katrina: La Tormenta Perfecta',
    description: 'Un vistazo a la devastación causada por el Huracán Katrina en Nueva Orleans y las lecciones aprendidas.',
    thumbnail: 'https://img.youtube.com/vi/d_s9ogrnpYo/hqdefault.jpg',
    youtubeId: 'd_s9ogrnpYo'
  },
  {
    id: 5,
    title: 'Monte Santa Helena: La Erupción que Cambió un Paisaje',
    description: 'Imágenes y explicaciones de la erupción volcánica de 1980 que transformó el Monte Santa Helena.',
    thumbnail: 'https://img.youtube.com/vi/K2ZfhFKlOlc/hqdefault.jpg',
    youtubeId: 'K2ZfhFKlOlc'
  },
  {
    id: 6,
    title: 'Terremoto y Tsunami de Japón 2011: Resiliencia',
    description: 'Análisis del desastre de Tohoku y la increíble capacidad de recuperación del pueblo japonés.',
    thumbnail: 'https://img.youtube.com/vi/GlxttI_Ku5U/hqdefault.jpg',
    youtubeId: 'GlxttI_Ku5U'
  }
];

const VideoSection = () => {
  return (
    <section id="video-section" className="py-16 bg-gray-100 relative overflow-hidden">
      {/* Círculos de colores de fondo */}
      <motion.div 
        className="absolute top-10 left-10 w-32 h-32 bg-blue-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"
        initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.2 }}
      ></motion.div>
      <motion.div 
        className="absolute bottom-20 right-20 w-48 h-48 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"
        initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.4 }}
      ></motion.div>
      <motion.div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"
        initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.6 }}
      ></motion.div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.h2
          className="text-4xl font-extrabold text-center text-gray-800 mb-12"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6 }}
        >
          Videos Educativos e Impactantes
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {videos.map((video, index) => (
            <motion.div
              key={video.id}
              className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-200"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ translateY: -8, boxShadow: "0 15px 25px -5px rgba(0, 0, 0, 0.15)" }}
            >
              <div className="relative w-full h-48 bg-gray-200 flex items-center justify-center">
                <img
                  src={video.thumbnail}
                  alt={video.title}
                  className="w-full h-full object-cover"
                />
                <motion.button
                  onClick={() => window.open(`https://www.youtube.com/watch?v=${video.youtubeId}`, '_blank')}
                  className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50 text-white text-opacity-90 hover:text-opacity-100 transition-opacity duration-300"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <PlayCircle size={64} />
                </motion.button>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-2">{video.title}</h3>
                <p className="text-gray-700 text-sm">{video.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default VideoSection;