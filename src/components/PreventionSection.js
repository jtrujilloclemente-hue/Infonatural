import React from 'react';
import { motion } from 'framer-motion';
// Cambiado FirstAid por Cross
import { Lightbulb, Home, Users, Cross, CloudRain, Activity, Tornado, FireExtinguisher } from 'lucide-react';

const preventionSteps = [
  {
    title: 'Inundaciones',
    description: 'Prepara un kit de emergencia, eleva objetos de valor, y desconecta la electricidad. ¡No nades en aguas de inundación, podrías encontrar sorpresas desagradables!',
    icon: CloudRain,
    color: 'text-blue-600'
  },
  {
    title: 'Terremotos',
    description: 'Agáchate, cúbrete y agárrate. Aléjate de ventanas y objetos que puedan caer. ¡Y no, tu teléfono no te salvará si el techo se viene abajo!',
    icon: Activity, // Usando Activity en lugar de Earthquake
    color: 'text-yellow-600'
  },
  {
    title: 'Tormentas',
    description: 'Asegura objetos sueltos, busca refugio en un lugar seguro y evita salir. ¡No seas el héroe que intenta volar una cometa en medio de un huracán!',
    icon: Tornado,
    color: 'text-red-600'
  },
  {
    title: 'Incendios Forestales',
    description: 'Crea un perímetro de seguridad alrededor de tu casa, ten un plan de evacuación y mantente informado. ¡No juegues con fuego, literalmente!',
    icon: FireExtinguisher,
    color: 'text-orange-600'
  },
  {
    title: 'Prepara tu Hogar',
    description: 'Asegura objetos que puedan caer, limpia canaletas, y ten un kit de emergencia a mano. ¡No esperes a que el techo vuele para pensar en el martillo!',
    icon: Home,
    color: 'text-green-600'
  },
  {
    title: 'Crea un Plan Familiar',
    description: 'Define puntos de encuentro, rutas de evacuación y cómo se comunicarán si los teléfonos fallan. ¡Porque el caos es más divertido con un plan!',
    icon: Users,
    color: 'text-purple-600'
  },
  {
    title: 'Mantente Informado',
    description: 'Sigue las noticias locales y las alertas oficiales. Ignorar las advertencias es el primer paso para una mala anécdota.',
    icon: Lightbulb,
    color: 'text-cyan-600'
  },
  {
    title: 'Aprende Primeros Auxilios',
    description: 'Saber cómo ayudar puede marcar la diferencia. ¡Y no, ver series de médicos no cuenta como entrenamiento!',
    icon: Cross, // Usando Cross en lugar de FirstAid
    color: 'text-pink-600'
  },
];

const PreventionSection = () => {
  return (
    <section id="prevention-section" className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <motion.h2
          className="text-4xl font-extrabold text-center text-gray-800 mb-12"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6 }}
        >
          ¿Cómo Prevenir Desastres?
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {preventionSteps.map((step, index) => (
            <motion.div
              key={index}
              className="p-6 rounded-2xl shadow-xl bg-gradient-to-br from-gray-50 to-gray-100 border border-gray-200 flex flex-col items-center text-center"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              whileHover={{ translateY: -8, boxShadow: "0 15px 25px -5px rgba(0, 0, 0, 0.15)" }}
            >
              <div className="p-4 bg-blue-100 rounded-full mb-4">
                {step.icon && <step.icon className={`w-10 h-10 ${step.color}`} />}
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-3">{step.title}</h3>
              <p className="text-gray-700">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PreventionSection;