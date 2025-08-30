import React from 'react';
import { motion } from 'framer-motion';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import PreventionSection from './components/PreventionSection';
import VideoSection from './components/VideoSection';
import ImpactSection from './components/ImpactSection';
import DedicationSection from './components/DedicationSection'; // Importa el nuevo componente

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="pt-20">
        <DedicationSection /> {/* Agrega la nueva sección de dedicatoria */}
        <HeroSection />
        <PreventionSection />
        <VideoSection />
        <ImpactSection />
      </main>
      <motion.footer
        id="footer-section"
        className="bg-gray-800 text-white p-6 text-center mt-12"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.5 }}
      >
        <p>&copy; {new Date().getFullYear()} InfoNatural. Todos los derechos reservados. (Excepto el derecho a quejarse de los desastres naturales, eso es libre).</p>
      </motion.footer>
    </div>
  );
}