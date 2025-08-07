import React from 'react';
import { motion } from 'framer-motion';

const portfolioProjects = [
  {
    id: 1,
    title: 'Site E-commerce',
    description: 'Boutique en ligne moderne et responsive avec paiement sécurisé.',
    imageUrl: 'https://via.placeholder.com/400x250?text=E-commerce',
  },
  {
    id: 2,
    title: 'Application Mobile Fitness',
    description: 'Application mobile intuitive pour suivre vos séances de sport.',
    imageUrl: 'https://via.placeholder.com/400x250?text=Fitness+App',
  },
  {
    id: 3,
    title: 'Dashboard Analytics',
    description: 'Tableau de bord interactif pour visualiser les données clés.',
    imageUrl: 'https://via.placeholder.com/400x250?text=Analytics+Dashboard',
  },
];

function Portfolio() {
  return (
    <motion.section 
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      className="bg-gray-50 py-16 px-8"
    >
      <h2 className="text-4xl font-bold text-gray-900 text-center mb-12">Mon Portfolio</h2>

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
        {portfolioProjects.map(({ id, title, description, imageUrl }) => (
          <motion.div 
            key={id}
            whileHover={{ scale: 1.05 }}
            className="bg-white rounded-2xl shadow-lg overflow-hidden cursor-pointer"
          >
            <img src={imageUrl} alt={title} className="w-full h-48 object-cover" />
            <div className="p-6">
              <h3 className="text-2xl font-semibold text-gray-900 mb-3">{title}</h3>
              <p className="text-gray-600">{description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}

export default Portfolio;
