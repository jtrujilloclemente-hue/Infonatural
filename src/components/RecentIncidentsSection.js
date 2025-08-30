import React from 'react';
import { motion } from 'framer-motion';
import { CalendarDays, MapPin, Globe } from 'lucide-react';

const incidents = [
  {
    id: 1,
    type: 'Inundación',
    location: 'Río Grande, Brasil',
    date: '2024-05-15',
    description: 'Fuertes lluvias causaron inundaciones masivas, afectando a miles de personas y desplazando a cientos.',
    severity: 'Alta',
    icon: Globe,
    color: 'text-blue-600'
  },
  {
    id: 2,
    type: 'Terremoto',
    location: 'Taiwán',
    date: '2024-05-12',
    description: 'Sismo de magnitud 6.0 con réplicas, causando daños estructurales menores y algunas interrupciones.',
    severity: 'Media',
    icon: Globe,
    color: 'text-yellow-600'
  },
  {
    id: 3,
    type: 'Erupción Volcánica',
    location: 'Monte Ruang, Indonesia',
    date: '2024-05-10',
    description: 'El volcán entró en erupción, provocando evacuaciones y cierres de aeropuertos debido a la ceniza.',
    severity: 'Alta',
    icon: Globe,
    color: 'text-red-600'
  },
  {
    id: 4,
    type: 'Incendio Forestal',
    location: 'California, EE. UU.',
    date: '2024-05-08',
    description: 'Incendio descontrolado en el sur de California, quemando acres de bosque y amenazando propiedades.',
    severity: 'Media',
    icon: Globe,
    color: 'text-orange-600'
  },
];

const RecentIncidentsSection = () => {
  const today = new Date();
  const oneWeekAgo = new Date(today.setDate(today.getDate() - 7));

  const recentIncidents = incidents.filter(incident => {
    const incidentDate = new Date(incident.date);
    return incidentDate >= oneWeekAgo;
  });

  if (recentIncidents.length === 0) {
    return (
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 text-center">
          <motion.h2
            className="text-4xl font-extrabold text-gray-800 mb-8"
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6 }}
          >
            Incidentes Recientes (Última Semana)
          </motion.h2>
          <motion.p
            className="text-xl text-gray-600"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            ¡Buenas noticias! No se han reportado incidentes naturales significativos en la última semana.
            (O quizás el mundo se acabó y no nos enteramos).
          </motion.p>
        </div>
      </section>
    );
  }

  return (
    <section id="recent-incidents-section" className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <motion.h2
          className="text-4xl font-extrabold text-center text-gray-800 mb-12"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6 }}
        >
          Incidentes Recientes (Última Semana)
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {recentIncidents.map((incident, index) => (
            <motion.div
              key={incident.id}
              className="p-6 rounded-2xl shadow-lg bg-white border border-gray-200 flex flex-col"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ translateY: -8, boxShadow: "0 15px 25px -5px rgba(0, 0, 0, 0.15)" }}
            >
              <div className="flex items-center mb-4">
                {incident.icon && <incident.icon className={`w-8 h-8 mr-3 ${incident.color}`} />}
                <h3 className="text-2xl font-bold text-gray-800">{incident.type}</h3>
              </div>
              <p className="text-gray-600 flex items-center mb-2">
                <MapPin className="w-4 h-4 mr-2 text-gray-500" />
                {incident.location}
              </p>
              <p className="text-gray-600 flex items-center mb-4">
                <CalendarDays className="w-4 h-4 mr-2 text-gray-500" />
                Fecha: {incident.date}
              </p>
              <p className="text-gray-700 flex-grow mb-4">{incident.description}</p>
              <div className="flex items-center justify-between mt-auto">
                <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                  incident.severity === 'Alta' ? 'bg-red-100 text-red-800' :
                  incident.severity === 'Media' ? 'bg-orange-100 text-orange-800' :
                  'bg-green-100 text-green-800'
                }`}>
                  Severidad: {incident.severity}
                </span>
                <motion.button
                  className="px-4 py-2 bg-blue-600 text-white rounded-full text-sm font-semibold hover:bg-blue-700 transition-colors duration-300"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Ver Más
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RecentIncidentsSection;