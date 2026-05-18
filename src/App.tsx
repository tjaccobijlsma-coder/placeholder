/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Construction, Coffee, Hammer, HardHat, ExternalLink } from 'lucide-react';

export default function App() {
  const [domain, setDomain] = useState<string>('dit domein');

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const host = window.location.hostname;
      // Filter uit .run.app voor de preview (optioneel, maar wel zo leuk)
      // Maar als het echt yottu-gerelateerd is, gewoon host pakken
      setDomain(host.replace('www.', ''));
    }
  }, []);

  return (
    <div className="min-h-screen bg-neutral-900 text-neutral-100 flex flex-col items-center justify-center p-6 relative overflow-hidden font-sans">
      
      {/* Background decorations */}
      <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-yellow-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[30rem] h-[30rem] bg-orange-600/10 rounded-full blur-3xl pointer-events-none" />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-2xl w-full text-center space-y-10 relative z-10"
      >
        {/* Animated Icons Header */}
        <div className="flex justify-center items-end gap-6 mb-8">
          <motion.div
            animate={{ rotate: [-10, 10, -10] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          >
            <Construction size={64} className="text-yellow-500" />
          </motion.div>
          <motion.div
            animate={{ y: [0, -15, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          >
            <HardHat size={56} className="text-orange-500" />
          </motion.div>
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
          >
            <Hammer size={48} className="text-stone-400" />
          </motion.div>
        </div>

        <div className="space-y-4">
          <motion.div 
            className="inline-block px-4 py-1.5 rounded-full bg-yellow-500/20 border border-yellow-500/30 text-yellow-500 font-mono text-sm tracking-widest uppercase mb-4"
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 200, damping: 10 }}
          >
            Project yottu-gld-exclusive
          </motion.div>
          <h1 className="text-5xl md:text-6xl font-black tracking-tighter bg-gradient-to-br from-white to-neutral-500 bg-clip-text text-transparent">
            Wow, wat is <br className="md:hidden" /><span className="text-yellow-500 break-all">{domain}</span> exclusief!
          </h1>
          <p className="text-xl text-neutral-400 max-w-lg mx-auto leading-relaxed">
            Je bent beland op dé plek voor deze ijzersterke naam. We hebben <strong>{domain}</strong> succesvol geregistreerd, maar onze developer ligt nog te slapen.
          </p>
        </div>

        <div className="p-8 rounded-3xl bg-neutral-800/50 backdrop-blur-sm border border-neutral-700/50 space-y-6 shadow-2xl">
          <div className="flex items-center justify-center gap-3 text-neutral-200">
            <Coffee className="text-amber-600" size={28} />
            <h2 className="text-2xl font-bold">Wanneer is het klaar?</h2>
          </div>
          
          <div className="space-y-4">
            <div className="w-full bg-neutral-900 rounded-full h-4 overflow-hidden border border-neutral-700">
              <motion.div 
                className="bg-gradient-to-r from-orange-500 to-yellow-500 h-full rounded-full"
                initial={{ width: "0%" }}
                animate={{ width: "99%" }}
                transition={{ duration: 5, ease: "easeOut" }}
              />
            </div>
            <p className="text-sm font-mono text-neutral-500">
              Laden... blijf wachten op 99%. Dit kan duren tot sint-juttemis.
            </p>
          </div>
        </div>

        <div className="pt-6 border-t border-neutral-800 flex flex-col items-center gap-4">
          <p className="text-neutral-400">
            "Misschien staat er meer info op <strong className="text-white">yottu.nl</strong>?"
          </p>
          
          <a 
            href="https://yottu.nl" 
            target="_blank" 
            rel="noopener noreferrer"
            className="group flex items-center gap-2 px-6 py-3 bg-white text-black font-semibold rounded-full hover:bg-neutral-200 transition-all active:scale-95"
          >
            Ga naar yottu.nl
            <ExternalLink size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </a>
          
          <motion.p 
            className="text-xs text-neutral-500 italic mt-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2, duration: 1 }}
          >
            Spoiler alert: yottu.nl is óók nog een dikke bouwput. Verrassing! 🎉
          </motion.p>
        </div>

      </motion.div>
    </div>
  );
}
