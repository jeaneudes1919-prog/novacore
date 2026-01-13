import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Server, Code, Check, Cpu, Cloud, Lock } from 'lucide-react';
import Footer from './Footer';

// Nouvelle navigation pour revenir à l'accueil
import { Link } from 'react-router-dom';

const ServiceCard = ({ title, price, features, recommended = false }) => (
  <motion.div 
    whileHover={{ y: -10 }}
    className={`p-8 rounded-2xl border ${recommended ? 'border-cyan-500 bg-cyan-900/10' : 'border-white/10 bg-white/5'} relative flex flex-col`}
  >
    {recommended && (
      <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-cyan-500 text-black font-bold px-4 py-1 rounded-full text-xs uppercase tracking-wider">
        Recommandé
      </span>
    )}
    <h3 className="text-2xl font-bold text-white mb-2">{title}</h3>
    <div className="text-3xl font-bold text-cyan-400 mb-6">{price}</div>
    <ul className="space-y-4 mb-8 flex-1">
      {features.map((f, i) => (
        <li key={i} className="flex items-start gap-3 text-sm text-gray-300">
          <Check className="w-5 h-5 text-cyan-500 shrink-0" />
          {f}
        </li>
      ))}
    </ul>
    <button className={`w-full py-3 rounded-lg font-bold transition-all ${recommended ? 'bg-cyan-500 text-black hover:bg-cyan-400' : 'bg-white/10 text-white hover:bg-white/20'}`}>
      Choisir ce pack
    </button>
  </motion.div>
);

const AllServices = () => {
  return (
    <div className="bg-[#020617] min-h-screen text-white font-sans">
      
      {/* Header Simple pour cette page */}
      <nav className="p-6 border-b border-white/10 flex justify-between items-center sticky top-0 bg-[#020617]/90 backdrop-blur z-50">
        <Link to="/" className="text-xl font-bold tracking-tighter">NOVACORE</Link>
        <Link to="/" className="text-sm text-cyan-400 hover:underline">Retour à l'accueil</Link>
      </nav>

      {/* Hero Interne */}
      <section className="py-20 px-6 text-center max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-6xl font-bold mb-6">Catalogue des Solutions</h1>
        <p className="text-gray-400 text-xl">Détails techniques, tarification et stack technologique complète.</p>
      </section>

      {/* Section 1: Cyber-Sécurité Détail */}
      <section className="py-16 px-6 max-w-7xl mx-auto">
        <div className="flex items-center gap-4 mb-10">
          <div className="p-3 bg-red-500/20 rounded-lg text-red-500"><Shield size={32} /></div>
          <h2 className="text-3xl font-bold">Pôle Cybersécurité</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          <ServiceCard 
            title="Audit Flash" 
            price="Sur Devis" 
            features={["Scan de vulnérabilités auto", "Rapport PDF sommaire", "Checklist correctifs", "Durée: 48h"]} 
          />
          <ServiceCard 
            title="Pentest BlackBox" 
            price="Dès 800€" 
            recommended={true}
            features={["Simulation attaque réelle", "Tentative d'intrusion active", "Rapport détaillé technique", "Réunion de restitution", "Support correctif"]} 
          />
          <ServiceCard 
            title="SOC Managé" 
            price="Abonnement" 
            features={["Surveillance 24/7", "Détection d'anomalies IA", "Réponse aux incidents", "Log management", "Rapports mensuels"]} 
          />
        </div>
      </section>

      {/* Section 2: Infrastructure Détail */}
      <section className="py-16 px-6 max-w-7xl mx-auto border-t border-white/5">
        <div className="flex items-center gap-4 mb-10">
          <div className="p-3 bg-purple-500/20 rounded-lg text-purple-500"><Server size={32} /></div>
          <h2 className="text-3xl font-bold">Pôle Infrastructure</h2>
        </div>
        <div className="grid md:grid-cols-2 gap-12">
          <div className="bg-white/5 p-8 rounded-2xl border border-white/10">
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2"><Cloud /> Cloud Hybride & DevOps</h3>
            <p className="text-gray-400 mb-6">Déploiement de clusters Kubernetes, gestion de conteneurs Docker et CI/CD pipelines.</p>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="bg-black/30 p-3 rounded">AWS / Azure / OVH</div>
              <div className="bg-black/30 p-3 rounded">Terraform</div>
              <div className="bg-black/30 p-3 rounded">Docker Swarm</div>
              <div className="bg-black/30 p-3 rounded">Ansible</div>
            </div>
          </div>
          <div className="bg-white/5 p-8 rounded-2xl border border-white/10">
             <h3 className="text-xl font-bold mb-4 flex items-center gap-2"><Lock /> Réseaux Sécurisés</h3>
             <p className="text-gray-400 mb-6">Configuration de routeurs Cisco, Pare-feu Pfsense/Fortinet et mise en place de VPN d'entreprise.</p>
             <div className="grid grid-cols-2 gap-4 text-sm">
               <div className="bg-black/30 p-3 rounded">Cisco CCNA/CCNP</div>
               <div className="bg-black/30 p-3 rounded">VPN IPsec/Wireguard</div>
               <div className="bg-black/30 p-3 rounded">VLANs & Segmentation</div>
               <div className="bg-black/30 p-3 rounded">Wireshark Analysis</div>
             </div>
          </div>
        </div>
      </section>

      {/* Section FAQ */}
      <section className="py-20 bg-slate-900/50">
        <div className="max-w-3xl mx-auto px-6 text-center">
            <h2 className="text-3xl font-bold mb-12">Questions Fréquentes</h2>
            <div className="space-y-6 text-left">
                <details className="bg-[#020617] p-6 rounded-lg border border-white/10 cursor-pointer group">
                    <summary className="font-bold text-lg list-none flex justify-between items-center text-white">
                        Intervenez-vous hors du Bénin ?
                        <span className="text-cyan-500 group-open:rotate-180 transition-transform">▼</span>
                    </summary>
                    <p className="mt-4 text-gray-400">Oui, 80% de nos services (Dev, Cloud, Pentest) sont réalisables à distance. Pour l'infra physique, nous opérons dans la sous-région.</p>
                </details>
                <details className="bg-[#020617] p-6 rounded-lg border border-white/10 cursor-pointer group">
                    <summary className="font-bold text-lg list-none flex justify-between items-center text-white">
                        Quelles sont vos technos de prédilection ?
                        <span className="text-cyan-500 group-open:rotate-180 transition-transform">▼</span>
                    </summary>
                    <p className="mt-4 text-gray-400">Côté Web : Stack MERN + Next.js. Côté Ops : Linux (Debian/RHEL), Python pour le scripting, et Bash.</p>
                </details>
            </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default AllServices;