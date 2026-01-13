import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Globe, Lock, Code2, Terminal, Database } from 'lucide-react';

const skills = [
  {
    category: "Infrastructure & Réseau",
    icon: Globe,
    techs: ["Linux (Debian/Kali)", "Cisco CCNA", "GNS3", "Virtualisation", "Windows Server"],
    color: "text-neon-blue",
    border: "border-neon-blue/20"
  },
  {
    category: "Développement Web",
    icon: Code2,
    techs: ["React.js", "Node.js", "Tailwind CSS", "TypeScript", "Vite"],
    color: "text-neon-purple",
    border: "border-neon-purple/20"
  },
  {
    category: "Data & Backend",
    icon: Database,
    techs: ["PostgreSQL", "MySQL", "API REST", "Docker", "Git"],
    color: "text-green-400",
    border: "border-green-400/20"
  },
  {
    category: "Cybersécurité",
    icon: Lock,
    techs: ["Pentesting", "Cryptographie", "Audit Sécurité", "Firewalling", "Wireshark"],
    color: "text-red-400",
    border: "border-red-400/20"
  }
];

const About = () => {
  return (
    <section className="py-24 bg-deep-space relative overflow-hidden">
      
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-neon-blue/5 to-transparent pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="flex flex-col md:flex-row gap-16 items-start">
          
          {/* Texte Manifesto */}
          <div className="md:w-1/2">
            <motion.h2 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-bold mb-6"
            >
              Plus qu'une agence. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-neon-purple">
                Un Laboratoire.
              </span>
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-gray-400 text-lg leading-relaxed mb-8"
            >
              Chez NOVACORE, nous fusionnons l'administration système rigoureuse avec la créativité du développement moderne.
              Notre mission est simple : construire des écosystèmes numériques invulnérables et performants.
              <br /><br />
              Chaque ligne de code est optimisée, chaque port est sécurisé. Nous sommes des architectes du numérique basés au Bénin, opérant pour le monde entier.
            </motion.p>

            <div className="flex gap-4">
               <div className="p-4 bg-white/5 rounded-xl border border-white/10 text-center">
                  <div className="text-2xl font-bold text-white">100%</div>
                  <div className="text-xs text-gray-500 uppercase">Uptime</div>
               </div>
               <div className="p-4 bg-white/5 rounded-xl border border-white/10 text-center">
                  <div className="text-2xl font-bold text-white">24/7</div>
                  <div className="text-xs text-gray-500 uppercase">Monitoring</div>
               </div>
            </div>
          </div>

          {/* Matrice de Skills */}
          <div className="md:w-1/2 grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
            {skills.map((skill, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`p-6 rounded-2xl bg-slate-900/50 backdrop-blur-md border ${skill.border} hover:bg-slate-800/50 transition-colors`}
              >
                <skill.icon className={`w-8 h-8 ${skill.color} mb-4`} />
                <h4 className="text-lg font-bold text-white mb-3">{skill.category}</h4>
                <div className="flex flex-wrap gap-2">
                  {skill.techs.map((tech, i) => (
                    <span key={i} className="px-2 py-1 text-xs rounded bg-white/5 text-gray-300 border border-white/5">
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;