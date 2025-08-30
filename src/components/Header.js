import React from 'react';
import { motion } from 'framer-motion';
import { Globe } from 'lucide-react';

const Header = () => {
  const navItems = [
    { name: 'Inicio', id: 'hero-section' },
    { name: 'Prevención', id: 'prevention-section' },
    { name: 'Videos', id: 'video-section' },
    { name: 'Impacto', id: 'impact-section' },
    { name: 'Contacto', id: 'footer-section' }
  ];

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <motion.header
      className="bg-gradient-to-r from-blue-700 to-indigo-800 text-white p-6 shadow-lg fixed w-full z-50"
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 120, damping: 14, delay: 0.2 }}
    >
      <div className="container mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 200, damping: 10, delay: 0.4 }}
          >
            <Globe className="w-10 h-10 text-blue-300" />
          </motion.div>
          <h1 className="text-4xl font-extrabold tracking-tight">
            InfoNatural
          </h1>
        </div>
        <nav>
          <ul className="flex space-x-6">
            {navItems.map((item, index) => (
              <motion.li
                key={item.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 + index * 0.1 }}
              >
                <button
                  onClick={() => scrollToSection(item.id)}
                  className="text-lg font-medium hover:text-blue-200 transition-colors duration-300 focus:outline-none"
                >
                  {item.name}
                </button>
              </motion.li>
            ))}
          </ul>
        </nav>
      </div>
    </motion.header>
  );
};

export default Header;