import React from 'react';
import { motion } from 'framer-motion';
import { CloudRain, Earthquake, Tornado } from 'lucide-react';

const alerts = [
  {
    id: 1,
    type: 'Inundación',
    location: 'Valle Central',
    status: 'Advertencia',
    description: 'Se esperan fuertes lluvias en las próximas 24 horas. Riesgo de inundaciones repentinas en zonas bajas.',
    icon: CloudRain,
    color: 'text-blue-500',
    bg: 'bg-blue-50',
    border: 'border-blue-200',
    officialLink: 'https://www.gob.cl/senapred/' // Ejemplo para Chile
  },
  {
    id: 2,
    type: 'Sismo',
    location: 'Costa del Pacífico',
    status: 'Información',
    description: 'Sismo de magnitud 5.2 registrado a 50km de la costa. Sin alerta de tsunami.',
    icon: Earthquake,
    color: 'text-yellow-600',
    bg: 'bg-yellow-50',
    border: 'border-yellow-200',
    officialLink: 'https://www.gob.mx/cenapred' // Ejemplo para México
  },
  {
    id: 3,
    type: 'Tormenta',
    location: 'Región Norte',
    status: 'Vigilancia',
    description: 'Posibilidad de tormentas eléctricas severas con granizo y vientos fuertes esta noche.',
    icon: Tornado,
    color: 'text-red-500',
    bg: 'bg-red-50',
    border: 'border-red-200',
    officialLink: 'https://www.defensacivil.gob.do/' // Ejemplo para República Dominicana
  },
];

const AlertsSection = () => {
  const handleMoreDetailsClick = (link) => {
    if (link) {
      window.open(link, '_blank');
    } else {
      alert('Lo siento, no hay un enlace oficial disponible para esta alerta. ¡Quizás el desastre fue tan grande que se llevaron la página web!');
    }
  };

  return (
    <section id="alerts-section" className="py-16 bg-gray-100">
      <div className="container mx-auto px-4">
        <motion.h2
          className="text-4xl font-extrabold text-center text-gray-800 mb-12"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6 }}
        >
          Alertas en Tiempo (Casi) Real
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {alerts.map((alert, index) => (
            <motion.div
              key={alert.id}
              className={`p-6 rounded-2xl shadow-lg ${alert.bg} ${alert.border} border-2 flex flex-col items-start`}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ translateY: -5, boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)" }}
            >
              <div className="flex items-center mb-4">
                {alert.icon && <alert.icon className={`w-8 h-8 mr-3 ${alert.color}`} />}
                <h3 className="text-2xl font-bold text-gray-800">{alert.type}</h3>
              </div>
              <p className="text-gray-600 mb-2">
                <span className="font-semibold">Ubicación:</span> {alert.location}
              </p>
              <p className="text-gray-600 mb-4">
                <span className="font-semibold">Estado:</span>{' '}
                <span className={`font-bold ${alert.color}`}>{alert.status}</span>
              </p>
              <p className="text-gray-700 flex-grow">{alert.description}</p>
              <motion.button
                onClick={() => handleMoreDetailsClick(alert.officialLink)}
                className="mt-6 px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-700 text-white rounded-full font-semibold shadow-md hover:from-blue-700 hover:to-indigo-800 transition-all duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Más Detalles
              </motion.button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AlertsSection;