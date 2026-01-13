import React from 'react';
import { motion } from 'framer-motion';
import { Github, Twitter, Linkedin, Mail, ArrowUp } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-[#020617] border-t border-white/10 pt-20 pb-10 text-slate-400 font-sans">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          {/* Colonne 1 : Brand */}
          <div className="col-span-1 md:col-span-1">
            <h3 className="text-2xl font-bold text-white mb-4 tracking-tighter">
              NOVACORE<span className="text-cyan-500">.</span>
            </h3>
            <p className="mb-6 text-sm leading-relaxed">
              Architectes de l'invisible. Nous sécurisons le présent pour construire le futur numérique de l'Afrique et d'ailleurs.
            </p>
            <div className="flex gap-4">
              {[Github, Twitter, Linkedin, Mail].map((Icon, i) => (
                <motion.a 
                  key={i} 
                  whileHover={{ y: -3, color: "#06b6d4" }}
                  href="#" 
                  className="p-2 bg-white/5 rounded-full hover:bg-white/10 transition-colors text-white"
                >
                  <Icon size={18} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Colonne 2 : Liens Rapides */}
          <div>
            <h4 className="text-white font-bold mb-6">Exploration</h4>
            <ul className="space-y-4 text-sm">
              {['Accueil', 'Nos Services', 'L\'Agence', 'Projets 2026'].map((item) => (
                <li key={item}>
                  <a href="#" className="hover:text-cyan-400 transition-colors flex items-center gap-2 group">
                    <span className="w-1 h-1 rounded-full bg-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Colonne 3 : Légal */}
          <div>
            <h4 className="text-white font-bold mb-6">Légal & Confidentialité</h4>
            <ul className="space-y-4 text-sm">
              <li><a href="#" className="hover:text-cyan-400 transition-colors">Mentions Légales</a></li>
              <li><a href="#" className="hover:text-cyan-400 transition-colors">Politique de Confidentialité</a></li>
              <li><a href="#" className="hover:text-cyan-400 transition-colors">CGV</a></li>
              <li><a href="#" className="hover:text-cyan-400 transition-colors">SLA & Support</a></li>
            </ul>
          </div>

          {/* Colonne 4 : Newsletter */}
          <div>
            <h4 className="text-white font-bold mb-6">Restez Sécurisé</h4>
            <p className="text-xs mb-4">Recevez nos veilles cybersécurité chaque mois.</p>
            <div className="flex flex-col gap-3">
              <input 
                type="email" 
                placeholder="votre@email.com" 
                className="bg-white/5 border border-white/10 rounded px-4 py-3 text-sm focus:outline-none focus:border-cyan-500 transition-colors text-white"
              />
              <button className="bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-2 rounded transition-colors text-sm">
                S'abonner
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs">© 2026 Novacore Inc. Cotonou, Bénin. All rights reserved.</p>
          <button 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} 
            className="flex items-center gap-2 text-xs font-bold text-white hover:text-cyan-400 transition-colors"
          >
            RETOUR EN HAUT <ArrowUp size={14} />
          </button>
        </div>

      </div>
    </footer>
  );
};

export default Footer;