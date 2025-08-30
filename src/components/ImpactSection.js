import React from 'react';
import { motion } from 'framer-motion';
import { Image as ImageIcon } from 'lucide-react';

const impactImages = [
  {
    id: 1,
    src: 'https://utfs.io/f/2vMRHqOYUHc075Tp1Dy9ulj9cdOX5xw8FV0A6Wpo2KaRHmCh', // Valdivia 1960
    alt: 'Terremoto de Valdivia 1960 - Destrucción',
    description: 'Valdivia, Chile, después del terremoto de 1960. La fuerza de la tierra es innegable.',
    color: 'bg-red-50 border-red-200' // Pastel
  },
  {
    id: 2,
    src: 'https://utfs.io/f/2vMRHqOYUHc075Tp1Dy9ulj9cdOX5xw8FV0A6Wpo2KaRHmCh', // Tsunami 2004 (usando la misma imagen por ahora)
    alt: 'Tsunami del Océano Índico 2004 - Devastación',
    description: 'Las costas del Océano Índico tras el devastador tsunami de 2004. El mar no perdona.',
    color: 'bg-blue-50 border-blue-200' // Pastel
  },
  {
    id: 3,
    src: 'https://utfs.io/f/2vMRHqOYUHc075Tp1Dy9ulj9cdOX5xw8FV0A6Wpo2KaRHmCh', // Katrina 2005 (usando la misma imagen por ahora)
    alt: 'Huracán Katrina 2005 - Nueva Orleans',
    description: 'Nueva Orleans inundada tras el Huracán Katrina en 2005. La ciudad que se negó a rendirse.',
    color: 'bg-green-50 border-green-200' // Pastel
  },
  {
    id: 4,
    src: 'https://utfs.io/f/2vMRHqOYUHc075Tp1Dy9ulj9cdOX5xw8FV0A6Wpo2KaRHmCh', // Tohoku 2011 (usando la misma imagen por ahora)
    alt: 'Tsunami de Tohoku 2011 - Japón',
    description: 'La costa de Japón después del tsunami de Tohoku en 2011. La resiliencia de una nación.',
    color: 'bg-purple-50 border-purple-200' // Pastel
  }
];

const ImpactSection = () => {
  return (
    <section id="impact-section" className="py-16 bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="container mx-auto px-4">
        <motion.h2
          className="text-4xl font-extrabold text-center text-gray-800 mb-6"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6 }}
        >
          El Impacto de la Naturaleza
        </motion.h2>

        <motion.div
          className="text-center mb-12 p-6 rounded-2xl bg-gradient-to-r from-yellow-50 to-orange-50 shadow-lg border border-yellow-200"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <p className="text-3xl font-bold text-orange-700 mb-4">
            “Prevenir hoy, es vivir mañana. Estemos preparados ante los desastres naturales.”
          </p>
          <img
            src="https://utfs.io/f/2vMRHqOYUHc075Tp1Dy9ulj9cdOX5xw8FV0A6Wpo2KaRHmCh" // La imagen que proporcionaste
            alt="Mensaje de prevención"
            className="mx-auto rounded-xl shadow-md w-full h-auto object-cover"
            style={{ maxHeight: '500px' }}
          />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {impactImages.map((image, index) => (
            <motion.div
              key={image.id}
              className={`p-4 rounded-2xl shadow-xl overflow-hidden ${image.color} border-2 flex flex-col`}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ translateY: -8, boxShadow: "0 15px 25px -5px rgba(0, 0, 0, 0.15)" }}
            >
              <div className="relative w-full h-48 bg-gray-200 rounded-xl overflow-hidden mb-4">
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-20 text-white text-opacity-90">
                  <ImageIcon size={48} />
                </div>
              </div>
              <div className="p-2">
                <h3 className="text-xl font-bold text-gray-800 mb-2">{image.alt.split(' - ')[0]}</h3>
                <p className="text-gray-700 text-sm flex-grow">{image.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ImpactSection;