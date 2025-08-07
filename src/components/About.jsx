import React from 'react';
import { motion } from 'framer-motion';

function About() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      className="bg-white py-16 px-8"
    >
      <div className="max-w-5xl mx-auto text-center">
        <h2 className="text-4xl font-bold text-gray-900 mb-8">À propos de moi</h2>
        <p className="text-gray-700 text-lg leading-relaxed max-w-3xl mx-auto">
          Je suis développeur passionné avec une expertise en création de sites web modernes, applications mobiles et solutions sur mesure.
          Mon objectif est de transformer vos idées en projets numériques performants et adaptés à vos besoins.
          Avec une approche axée sur la qualité, la communication et la satisfaction client, je m'engage à vous accompagner à chaque étape de votre projet.
        </p>
      </div>
    </motion.section>
  );
}

export default About;
