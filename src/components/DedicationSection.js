import React from 'react';
import { motion } from 'framer-motion';

const DedicationSection = () => {
  return (
    <section className="relative bg-gradient-to-br from-blue-100 to-purple-100 py-16 overflow-hidden">
      <div className="container mx-auto px-4 text-center relative z-10">
        <motion.h2
          className="text-4xl md:text-5xl font-extrabold text-gray-800 mb-8 leading-tight"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          Un Agradecimiento Especial
        </motion.h2>
        <motion.p
          className="text-xl md:text-2xl text-gray-700 mb-10 max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          Gracias a la profesora de EPT (DORA LA EXPLORADORA) hemos alcanzado muchas de nuestras metas, su apoyo y motivación es nuestro impulso para ser mejores.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6, duration: 0.8, type: "spring", stiffness: 100 }}
          className="relative w-full max-w-2xl mx-auto rounded-3xl overflow-hidden shadow-2xl border-4 border-white"
        >
          <img
            src="https://utfs.io/f/2vMRHqOYUHc0cRUJAtxLlIki8fCRNnvUyWdBhcZQKOVp6M0G"
            alt="Profesora Dora la Exploradora"
            className="w-full h-auto object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
          <div className="absolute bottom-0 left-0 p-6 text-white text-left">
            <p className="text-lg font-semibold">¡Gracias, Profesora!</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default DedicationSection;