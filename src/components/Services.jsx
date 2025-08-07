import React from 'react';
import { motion } from 'framer-motion';

const services = [
  {
    id: 1,
    title: 'Développement Web',
    description: 'Création de sites modernes, rapides et adaptés à tous les écrans.',
  },
  {
    id: 2,
    title: 'Applications Mobiles',
    description: 'Développement d’applications Android et iOS sur mesure.',
  },
  {
    id: 3,
    title: 'Solutions Personnalisées',
    description: 'Automatisation, API et intégration de systèmes complexes.',
  },
];

function Services() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      className="bg-gray-100 py-16 px-8"
    >
      <h2 className="text-4xl font-bold text-gray-900 text-center mb-12">Mes Services</h2>

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
        {services.map(({ id, title, description }) => (
          <motion.div
            key={id}
            whileHover={{ scale: 1.05 }}
            className="bg-white rounded-2xl shadow-md p-8 text-center cursor-pointer"
          >
            <h3 className="text-2xl font-semibold text-gray-900 mb-4">{title}</h3>
            <p className="text-gray-600">{description}</p>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}

export default Services;
