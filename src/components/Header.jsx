import React from "react";
import { motion } from "framer-motion";
import {Menu} from 'lucide-react';
import Services from "./Services";
import { Link } from "react-router-dom";
function Header () {
    return (
        <header className="bg-white shadow-md fixed top-0 w-full z-50">
            <div className="max-w-7xl mx-auto flex items-center justify-between p-4">
                <motion.div initial={{opacity: 0, x:-50}} animate={{opacity:1, x:0}} 
                transition={{duration:0.8}} className="text-2xl font-bold text-gray-900">
                    Mon Portfolio
                </motion.div>
                <nav className="hidden md:flex space-x-8 text-lg">
                    <Link to="/" className="text-gray-700 hover:text-blue-600 transition">Accueil</Link>
                    <Link to="/services" className="text-gray-700 hover:text-blue-600 transition">Services</Link>
                    <Link to="/porfolio" className="text-gray-700 hover:text-blue-600 transition">Portfolio</Link>
                    <Link to="/about" className="text-gray-700 hover:text-blue-600 transition">A propos</Link>
                    <Link to="/contact" className="text-gray-700 hover:text-blue-600 transition">Contact</Link>
        
                </nav>
                <motion.button  className="bg-blue-600 text-white px-6 py-2
                 rounded-full hidden md:block shadow-lg hover:bg-blue-700 transition">
                    Me contacter
                </motion.button>
                <div>
                    <Menu/>
                </div>
            </div>
        </header>
    )
}
export default Header;