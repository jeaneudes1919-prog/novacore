import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, MapPin, Mail, Linkedin, CheckCircle, Loader2 } from 'lucide-react';

const Contact = () => {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // 1. On active l'état de chargement
    setIsSubmitting(true);

    // 2. Simulation d'envoi réseau (1.5 secondes)
    setTimeout(() => {
      setIsSubmitting(false);
      setShowSuccess(true);
      
      // 3. On vide les champs
      setFormState({ name: '', email: '', message: '' });

      // 4. On cache le message de succès après 4 secondes
      setTimeout(() => setShowSuccess(false), 4000);
    }, 1500);
  };

  return (
    <section className="py-24 bg-[#050b14] border-t border-white/5 font-mono">
      <div className="max-w-4xl mx-auto px-4">
        
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-white mb-2">&lt; Initier la Connexion /&gt;</h2>
          <p className="text-gray-500">Parlez-nous de votre projet. Réponse sous 24h.</p>
        </div>

        <div className="bg-slate-900 rounded-xl border border-gray-800 overflow-hidden shadow-2xl relative">
          
          {/* Barre de titre du Terminal */}
          <div className="bg-slate-800 px-4 py-2 flex items-center gap-2 border-b border-gray-700">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
            <span className="ml-2 text-xs text-gray-400">root@novacore-server:~</span>
          </div>

          {/* Corps du formulaire */}
          <div className="p-6 md:p-10 relative">
            
            {/* Notification de Succès (Superposée ou Intégrée) */}
            <AnimatePresence>
              {showSuccess && (
                <motion.div 
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="mb-6 p-4 bg-green-500/10 border border-green-500/50 rounded text-green-400 flex items-center gap-3"
                >
                  <CheckCircle size={20} />
                  <div>
                    <span className="font-bold block text-sm"> TRANSMISSION_SUCCESSFUL</span>
                    <span className="text-xs opacity-80">Votre message a été crypté et envoyé à notre équipe.</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <form onSubmit={handleSubmit} className="space-y-6">
              
              <div className="group">
                <label className="block text-neon-blue text-xs mb-2">$ enter_name</label>
                <input 
                  required
                  type="text" 
                  className="w-full bg-slate-950 border-b border-gray-700 p-3 text-white focus:outline-none focus:border-neon-blue transition-colors disabled:opacity-50"
                  placeholder="John Doe"
                  value={formState.name}
                  onChange={(e) => setFormState({...formState, name: e.target.value})}
                  disabled={isSubmitting}
                />
              </div>

              <div className="group">
                <label className="block text-neon-blue text-xs mb-2">$ enter_email</label>
                <input 
                  required
                  type="email" 
                  className="w-full bg-slate-950 border-b border-gray-700 p-3 text-white focus:outline-none focus:border-neon-blue transition-colors disabled:opacity-50"
                  placeholder="john@company.com"
                  value={formState.email}
                  onChange={(e) => setFormState({...formState, email: e.target.value})}
                  disabled={isSubmitting}
                />
              </div>

              <div className="group">
                <label className="block text-neon-blue text-xs mb-2">$ execute_message</label>
                <textarea 
                  required
                  rows="4"
                  className="w-full bg-slate-950 border-b border-gray-700 p-3 text-white focus:outline-none focus:border-neon-blue transition-colors resize-none disabled:opacity-50"
                  placeholder="Décrivez votre besoin..."
                  value={formState.message}
                  onChange={(e) => setFormState({...formState, message: e.target.value})}
                  disabled={isSubmitting}
                ></textarea>
              </div>

              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={isSubmitting}
                className={`w-full py-4 font-bold rounded transition-all flex items-center justify-center gap-2 border ${
                  isSubmitting 
                    ? 'bg-slate-800 border-slate-700 text-slate-400 cursor-not-allowed' 
                    : 'bg-neon-blue/10 border-neon-blue text-neon-blue hover:bg-neon-blue hover:text-black'
                }`}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 size={18} className="animate-spin" /> PROCESSING...
                  </>
                ) : (
                  <>
                    <Send size={18} /> INITIALISER L'ENVOI
                  </>
                )}
              </motion.button>

            </form>
          </div>
        </div>

        {/* Footer info */}
        <div className="flex flex-col md:flex-row justify-between items-center mt-16 text-gray-500 text-sm">
          <div className="flex items-center gap-2 mb-4 md:mb-0">
            <MapPin size={16} /> Cotonou, Bénin
          </div>
          <div className="flex items-center gap-6">
             <a href="#" className="hover:text-white transition-colors"><Linkedin size={20} /></a>
             <a href="#" className="hover:text-white transition-colors"><Mail size={20} /></a>
          </div>
          <div className="mt-4 md:mt-0">
            © 2026 Novacore AI. All systems operational.
          </div>
        </div>

      </div>
    </section>
  );
};

export default Contact;