import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ShieldCheck, Bug, Lock, Globe, Code } from 'lucide-react';
import { Button } from "@/components/ui/button";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black pt-20">
      {/* Animated Background Gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary/10 via-black to-black" />
      
      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-20" />

      {/* Floating Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 0.5, y: 0 }}
          transition={{ duration: 2, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
          className="absolute top-1/4 left-10 w-32 h-32 bg-primary/20 rounded-full blur-3xl"
        />
        <motion.div
          initial={{ opacity: 0, y: -100 }}
          animate={{ opacity: 0.3, y: 0 }}
          transition={{ duration: 3, repeat: Infinity, repeatType: "reverse", ease: "easeInOut", delay: 1 }}
          className="absolute bottom-1/4 right-10 w-48 h-48 bg-accent/20 rounded-full blur-3xl"
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col md:flex-row items-center">
        
        {/* Text Content */}
        <div className="w-full md:w-1/2 text-center md:text-left space-y-8">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-accent font-orbitron tracking-widest text-sm mb-2 uppercase">Siber Güvenlik Uzmanı</h2>
            <h1 className="text-5xl md:text-7xl font-black text-white leading-tight font-sans">
              DİJİTAL AĞIN <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-red-800 text-glow">
                KORUYUCUSU
              </span>
            </h1>
          </motion.div>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-gray-400 text-lg md:text-xl max-w-lg mx-auto md:mx-0 leading-relaxed"
          >
            Modern web teknolojileri ve ileri düzey siber güvenlik protokolleri ile dijital varlıklarınızı örümcek hisleriyle koruyorum.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="flex flex-col sm:flex-row items-center justify-center md:justify-start space-y-4 sm:space-y-0 sm:space-x-4"
          >
            <Button size="lg" className="bg-primary hover:bg-red-700 text-white font-orbitron tracking-wide h-14 px-8 rounded-none clip-tech border-l-4 border-white">
              Projeleri İncele <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button size="lg" variant="outline" className="border-gray-700 text-gray-300 hover:text-white hover:border-accent hover:bg-accent/10 font-orbitron tracking-wide h-14 px-8 rounded-none clip-tech">
              Hakkımda
            </Button>
          </motion.div>

          {/* Stats/Tech Stack */}
          <motion.div
             initial={{ opacity: 0 }}
             animate={{ opacity: 1 }}
             transition={{ delay: 0.8 }}
             className="pt-8 grid grid-cols-3 gap-4 border-t border-gray-800 mt-8"
          >
             <div className="text-center md:text-left">
                <div className="flex items-center justify-center md:justify-start text-accent mb-1"><ShieldCheck className="w-5 h-5 mr-2"/></div>
                <div className="text-2xl font-bold text-white font-orbitron">100%</div>
                <div className="text-xs text-gray-500 uppercase tracking-wider">Güvenlik</div>
             </div>
             <div className="text-center md:text-left">
                <div className="flex items-center justify-center md:justify-start text-primary mb-1"><Bug className="w-5 h-5 mr-2"/></div>
                <div className="text-2xl font-bold text-white font-orbitron">0-Day</div>
                <div className="text-xs text-gray-500 uppercase tracking-wider">Zafiyet Tespiti</div>
             </div>
             <div className="text-center md:text-left">
                <div className="flex items-center justify-center md:justify-start text-white mb-1"><Code className="w-5 h-5 mr-2"/></div>
                <div className="text-2xl font-bold text-white font-orbitron">React</div>
                <div className="text-xs text-gray-500 uppercase tracking-wider">Modern Stack</div>
             </div>
          </motion.div>
        </div>

        {/* Hero Image / Visual */}
        <motion.div 
          className="w-full md:w-1/2 mt-12 md:mt-0 relative"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
        >
            {/* Glow Effect Behind Image */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-primary/40 blur-[100px] rounded-full" />
            
            {/* Main Hero Image Container */}
            <div className="relative z-10 clip-tech border border-gray-800 bg-black/50 p-2">
                <img 
                    src="https://images.unsplash.com/photo-1562813733-b31f71025d54?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzF8MHwxfHNlYXJjaHw0fHxoYWNraW5nfGVufDB8fHxibGFja3wxNzY0NjA4NjkwfDA&ixlib=rb-4.1.0&q=85" 
                    alt="Cyber Security Hacker" 
                    className="w-full h-auto rounded-lg grayscale hover:grayscale-0 transition-all duration-500 contrast-125"
                />
                
                {/* Holographic Overlays */}
                <div className="absolute top-4 right-4 bg-black/80 backdrop-blur border border-accent text-accent px-3 py-1 text-xs font-mono">
                    SYSTEM: SECURE
                </div>
                <div className="absolute bottom-10 left-4 w-full max-w-[200px] h-1 bg-gray-800 overflow-hidden">
                    <motion.div 
                        className="h-full bg-primary"
                        animate={{ width: ["0%", "100%"] }}
                        transition={{ duration: 2, repeat: Infinity }}
                    />
                </div>
            </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
