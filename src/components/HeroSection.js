import React from 'react';
import { motion } from 'framer-motion';
import { CloudLightning, Mountain, Waves } from 'lucide-react';

const HeroSection = () => {
  const iconVariants = {
    initial: { y: 0 },
    animate: {
      y: [0, -10, 0],
      transition: {
        duration: 2,
        ease: "easeInOut",
        repeat: Infinity,
        repeatType: "loop",
      },
    },
  };

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero-section" className="relative bg-gradient-to-br from-blue-500 to-purple-600 text-white py-20 overflow-hidden pt-32">
      <div className="absolute inset-0 z-0 opacity-20">
        <motion.div
          className="absolute top-1/4 left-1/4"
          variants={iconVariants}
          animate="animate"
        >
          <CloudLightning className="w-24 h-24 text-white" />
        </motion.div>
        <motion.div
          className="absolute bottom-1/4 right-1/4"
          variants={iconVariants}
          animate="animate"
          style={{ animationDelay: '0.5s' }}
        >
          <Mountain className="w-28 h-28 text-white" />
        </motion.div>
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
          variants={iconVariants}
          animate="animate"
          style={{ animationDelay: '1s' }}
        >
          <Waves className="w-32 h-32 text-white" />
        </motion.div>
      </div>

      <div className="container mx-auto text-center relative z-10">
        <motion.h2
          className="text-5xl md:text-6xl font-extrabold mb-6 leading-tight"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
        >
          Prepárate, Protege, Previene
        </motion.h2>
        <motion.p
          className="text-xl md:text-2xl mb-10 max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.6 }}
        >
          Tu guía esencial para entender y mitigar los riesgos de los fenómenos naturales en tu comunidad.
        </motion.p>
        <motion.button
          onClick={() => scrollToSection('prevention-section')}
          className="bg-white text-blue-600 px-8 py-4 rounded-full text-lg font-bold shadow-lg hover:bg-blue-100 hover:scale-105 transition-all duration-300"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.2, duration: 0.5, type: "spring", stiffness: 150 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Explora la Prevención
        </motion.button>
      </div>
    </section>
  );
};

export default HeroSection;