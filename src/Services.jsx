import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Server, Code, CheckCircle, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom'; // Important pour le lien vers la page détaillée

const servicesData = [
  {
    id: 1,
    title: "Cyber-Défense Offensive",
    subtitle: "Sécurité",
    description: "Nous ne nous contentons pas de pare-feux. Nous simulons des attaques réelles (Pentesting) pour identifier vos failles avant les hackers. Audit complet de votre architecture réseau.",
    features: ["Tests d'intrusion (Red Team)", "Audit de conformité", "Protection DDoS", "Cryptographie avancée"],
    // Image : Cadenas numérique futuriste / Cyber
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop",
    color: "text-neon-blue",
    border: "border-neon-blue/50",
    gradient: "from-neon-blue to-blue-600"
  },
  {
    id: 2,
    title: "Infrastructure Cloud & Hybride",
    subtitle: "Réseau",
    description: "Conception d'architectures haute disponibilité. Que ce soit sur site ou dans le cloud, nous garantissons une disponibilité de 99.99% avec des systèmes Linux optimisés.",
    features: ["Virtualisation (Proxmox/VMware)", "Conteneurisation Docker/K8s", "Administration Linux", "VPN & Sécurisation d'accès"],
    // Image : Salle de serveurs sombre et pro
    image: "https://images.unsplash.com/photo-1526666923127-b2970f64b422?q=80&w=2072&auto=format&fit=crop",
    color: "text-neon-purple",
    border: "border-neon-purple/50",
    gradient: "from-neon-purple to-pink-600"
  },
  {
    id: 3,
    title: "Développement Fullstack & IA",
    subtitle: "Innovation",
    description: "Des applications web ultra-rapides conçues avec React et Node.js, intégrées à des modules d'Intelligence Artificielle pour automatiser vos processus métier.",
    features: ["SaaS & Dashboards", "APIs RESTful performantes", "Intégration LLM (IA)", "Bases de données SQL/NoSQL"],
    // Image : Écran de code propre
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2070&auto=format&fit=crop",
    color: "text-green-400",
    border: "border-green-400/50",
    gradient: "from-green-400 to-emerald-600"
  }
];

const Services = () => {
  return (
    <div className="bg-deep-space py-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        
        {/* Titre de Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-24"
        >
          <span className="text-neon-blue font-mono text-sm tracking-widest uppercase">Expertise Technique</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-2 text-white">L'Arsenal <span className="text-gray-500">Numérique</span></h2>
        </motion.div>

        {/* Liste des Services */}
        <div className="flex flex-col gap-32">
          {servicesData.map((service, index) => (
            <div key={service.id} className={`flex flex-col md:flex-row items-center gap-12 ${index % 2 === 1 ? 'md:flex-row-reverse' : ''}`}>
              
              {/* Texte */}
              <motion.div 
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
                className="flex-1"
              >
                <div className={`inline-block px-3 py-1 rounded-full border ${service.border} bg-white/5 ${service.color} text-xs font-bold mb-4`}>
                  {service.subtitle}
                </div>
                <h3 className="text-3xl font-bold mb-6 text-white">{service.title}</h3>
                <p className="text-gray-400 text-lg leading-relaxed mb-8">
                  {service.description}
                </p>
                <ul className="space-y-4">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-3 text-gray-300">
                      <CheckCircle className={`w-5 h-5 ${service.color}`} />
                      {feature}
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* Image / Visuel */}
              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
                className="flex-1 w-full"
              >
                <div className="relative group">
                  {/* Effet de lueur derrière l'image (Gradient dynamique) */}
                  <div className={`absolute -inset-1 rounded-2xl bg-gradient-to-r ${service.gradient} opacity-20 blur-xl group-hover:opacity-40 transition duration-500`}></div>
                  
                  {/* Image Container */}
                  <div className="relative rounded-2xl overflow-hidden border border-white/10 aspect-video shadow-2xl">
                    <img 
                      src={service.image} 
                      alt={service.title} 
                      className="w-full h-full object-cover transform group-hover:scale-110 transition duration-700 ease-out"
                    />
                    {/* Overlay glass */}
                    <div className="absolute inset-0 bg-gradient-to-t from-deep-space via-transparent to-transparent opacity-60"></div>
                  </div>
                </div>
              </motion.div>

            </div>
          ))}
        </div>

        {/* --- LE BOUTON "VOIR TOUT" --- */}
        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-24 text-center"
        >
            <Link to="/services">
                <button className="group relative px-8 py-4 bg-white/5 border border-white/10 rounded-full overflow-hidden transition-all hover:border-neon-blue hover:shadow-[0_0_30px_rgba(0,243,255,0.2)]">
                    <div className="absolute inset-0 bg-gradient-to-r from-neon-blue/10 to-neon-purple/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    <span className="relative z-10 flex items-center gap-3 text-white font-bold tracking-wide">
                        EXPLORER TOUT LE CATALOGUE <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </span>
                </button>
            </Link>
        </motion.div>

      </div>
    </div>
  );
};

export default Services;