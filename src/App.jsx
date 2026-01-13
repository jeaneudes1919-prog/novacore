import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Cpu, ArrowRight, Terminal } from 'lucide-react';

// Import des composants
import Services from './Services';
import AllServices from './AllServices';
import About from './About';
import Contact from './Contact';
import Footer from './Footer';

// --- COMPOSANT PAGE D'ACCUEIL (VITRINE) ---
const Home = () => {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) element.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
       {/* NAV (Incluse ici pour l'accueil) */}
       <nav className="fixed w-full z-50 top-0 start-0 border-b border-white/5 bg-[#020617]/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto flex items-center justify-between p-4 px-6">
          <div className="text-2xl font-bold tracking-tighter flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo({top:0, behavior:'smooth'})}>
            <Cpu className="text-cyan-400" />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-600">NOVACORE</span>
          </div>
          <ul className="hidden md:flex space-x-8 text-sm font-medium text-slate-300">
            <li onClick={() => scrollToSection('services')} className="hover:text-cyan-400 cursor-pointer transition-colors">Expertise</li>
            <li onClick={() => scrollToSection('about')} className="hover:text-cyan-400 cursor-pointer transition-colors">L'Agence</li>
            <li onClick={() => scrollToSection('contact')} className="hover:text-cyan-400 cursor-pointer transition-colors">Contact</li>
          </ul>
          <button onClick={() => scrollToSection('contact')} className="px-5 py-2 text-sm font-bold bg-white/5 border border-white/10 rounded-full hover:bg-cyan-400 hover:text-black transition-all">
            Démarrer projet
          </button>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden bg-[#020617]">
        <div className="absolute inset-0 z-0">
          <img src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop" alt="Background" className="w-full h-full object-cover opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#020617] via-[#020617]/80 to-[#020617]"></div>
        </div>
        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto mt-20">
          <motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }}>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-400 text-xs font-mono mb-8">
               <span className="relative flex h-2 w-2"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span><span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span></span>
               DISPONIBLE POUR MISSIONS FREELANCE 2026
            </div>
            <h1 className="text-5xl md:text-8xl font-extrabold tracking-tight mb-8 leading-tight text-white">
              Securité <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600">Offensive</span>
            </h1>
            <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto mb-12">
              Votre partenaire technique au Bénin. Expertises pointues en administration Linux, GNS3 et développement fullstack sécurisé.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button onClick={() => scrollToSection('services')} className="px-8 py-4 bg-cyan-500 text-black font-bold rounded-full hover:shadow-[0_0_20px_rgba(6,182,212,0.6)] transition-all">Découvrir l'Arsenal</button>
              <button className="px-8 py-4 border border-white/20 rounded-full font-bold hover:bg-white/5 transition-colors text-white">Portfolio GitHub</button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SECTION SERVICES (Résumé) */}
      <div id="services"><Services /></div>

      {/* SECTION PROCESS (Nouveau ! Pour rallonger la page) */}
      <section className="py-24 bg-[#020617] border-t border-white/5">
         <div className="max-w-7xl mx-auto px-6">
            <h2 className="text-3xl font-bold text-white mb-16 text-center">Notre Processus d'Intervention</h2>
            <div className="grid md:grid-cols-4 gap-6">
               {[
                 { step: "01", title: "Audit", desc: "Analyse profonde de l'existant." },
                 { step: "02", title: "Stratégie", desc: "Planification architecturelle." },
                 { step: "03", title: "Déploiement", desc: "Code et configuration serveurs." },
                 { step: "04", title: "Maintenance", desc: "Monitoring actif 24/7." }
               ].map((item, i) => (
                 <motion.div 
                    key={i} 
                    whileHover={{ y: -5, backgroundColor: "rgba(255,255,255,0.05)" }}
                    className="p-8 border border-white/10 rounded-2xl bg-white/[0.02]"
                 >
                    <div className="text-4xl font-black text-cyan-900 mb-4">{item.step}</div>
                    <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                    <p className="text-sm text-gray-500">{item.desc}</p>
                 </motion.div>
               ))}
            </div>
         </div>
      </section>

      {/* SECTION ABOUT */}
      <div id="about"><About /></div>

      {/* SECTION CONTACT */}
      <div id="contact"><Contact /></div>

      {/* FOOTER */}
      <Footer />
    </>
  );
};

// --- APP PRINCIPALE AVEC ROUTING ---
const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<AllServices />} />
      </Routes>
    </Router>
  );
};

export default App;