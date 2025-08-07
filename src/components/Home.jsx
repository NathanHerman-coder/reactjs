import React from 'react';
import { motion } from 'framer-motion';
function Home () {

    return (
        <motion.div initial={{opacity:0, y:20}} animate={{opacity:1, y:0}} 
        transition={{ duration:0.8, ease: 'easeOut'}} className='bg-gray-100 min-h-screen 
        flex flex-col items-center justify-center p-8 pt-40'>
            <div className='text-center max-w-4xl'>
                <h1 className='text-5xl font-bold text-gray-900 mb-6'>Trouvez le developpeur parfait pour vos projets</h1>
                <p className='text-xl font-bold text-gray-900 mb-6'>Que vous ayez besoin d'un site web performant, 
                    d'une application mobile ou d'une solution sur mésure, je suis la 
                    pour transformer vos idées en réalité numérique</p>
                <motion.button whileHover={{scale:1.1}} whileTap={{scale: 0.9}} className='bg-blue-600 text-white px-8 py-4 rounded-full text-lg 
                shadow-lg hover:bg-blue-700 transition'>Explorez mes services</motion.button>
            </div>
            <div className='mt-16 w-full max-w-6xl grid grid-cols-1 md:grid-cols-3 gap-8 '>
                <div className='bg-white rounded-2xl shadow-md p-6 text-center'>
                    <h2 className='text-2xl font-semibold text-gray-900 mb-4'>Developpement Web</h2>
                    <p className='text-gray-600'>Création des sites modernes, rapides et adaptés à tous les écrans</p>
                </div>
                <div className='bg-white rounded-2xl shadow-md p-6 text-center'>
                    <h2 className='text-2xl font-semibold text-gray-900 mb-4'>Applications mobiles</h2>
                    <p className='text-gray-600'>Developpement d'applications android et iOS sur mésure.</p>
                </div>
                <div className='bg-white rounded-2xl shadow-md p-6 text-center'>
                    <h2 className='text-2xl font-semibold text-gray-900 mb-4'>Solutions personnalisées</h2>
                    <p className='text-gray-600'>Automatisation, API et intégration de systèmes complexes</p>
                </div>
             </div> 
             <div className='w-full max-w-5xl mb-16'>
                <h2 className='text-4xl font-bold text-gray-900 text-center mb-8'>Comment ça marche</h2>
                <ul className='space-y-4'>
                    <li className='bg-white rounded-2xl shadow-md p-6'>Expliquez votre projet et vos besoins.</li>
                    <li className='bg-white rounded-2xl shadow-md p-6'>Recevez des solutions personnalisées.</li>
                    <li className='bg-white rounded-2xl shadow-md p-6'>Lancez votre projet avec confiance</li>
                </ul>
             </div>
             <div  className='w-full max-w-5xl mb-16'>
                <h2 className='text-4xl font-bold text-gray-900 text-center mb-8'>Pourqoui me choisir</h2>
                <div>
                    <h3 className='bg-white rounded-2xl shadow-md p-6 text-center'>Expertise Technique</h3>
                    <p className='text-gray-600'>Maitrise des technologies modernes pour des soluitons optimisées.</p>
                </div>
                <div>
                    <h3 className='bg-white rounded-2xl shadow-md p-6 text-center'>Communication claire</h3>
                    <p className='text-gray-600'>Des échanges transparents pour garantir des résultats conformes à vos attentes.</p>
                </div>
                <div>
                    <h3 className='bg-white rounded-2xl shadow-md p-6 text-center'>Satisfaction client</h3>
                    <p className='text-gray-600'>Mon objectif est de vous offrir une expérience inégalée et des projets reuissis.</p>
                </div>
             </div>
        </motion.div>
    )
}
export default Home;