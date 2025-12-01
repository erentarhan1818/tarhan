import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { motion } from 'framer-motion';
import { User, Code, Shield, Terminal } from 'lucide-react';

const About = () => {
  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />
      
      <div className="pt-32 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Image / Avatar Section */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
             {/* Decorative Circles */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] border border-primary/20 rounded-full animate-spin-slow" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] border border-dashed border-accent/20 rounded-full animate-reverse-spin" />
            
            <div className="relative z-10 rounded-2xl overflow-hidden border-2 border-primary/50 shadow-[0_0_30px_rgba(220,38,38,0.3)]">
              <img 
                src="https://images.unsplash.com/photo-1544890225-2f3faec4cd60?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzF8MHwxfHNlYXJjaHwyfHxoYWNraW5nfGVufDB8fHxibGFja3wxNzY0NjA4NjkwfDA&ixlib=rb-4.1.0&q=85" 
                alt="Hacker Profile" 
                className="w-full h-auto grayscale contrast-125"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-primary/80 to-transparent p-6">
                <h3 className="text-2xl font-bold font-orbitron text-white">Peter P.</h3>
                <p className="text-white/80">Full Stack Developer & Ethical Hacker</p>
              </div>
            </div>
          </motion.div>

          {/* Content Section */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-8"
          >
            <h1 className="text-4xl md:text-5xl font-bold font-orbitron">
              MASKESİZ <span className="text-primary">KİMLİK</span>
            </h1>
            
            <div className="space-y-6 text-gray-300 text-lg leading-relaxed">
              <p>
                Merhaba, ben dijital dünyanın gölgelerinde çalışan bir güvenlik uzmanıyım. 
                Tıpkı bir örümceğin ağını örmesi gibi, ben de güvenli kod yapıları ve sağlam mimariler inşa ediyorum.
              </p>
              <p>
                Gündüzleri modern web arayüzleri tasarlayan bir <span className="text-accent font-bold">Frontend Geliştirici</span>, 
                geceleri ise sistemlerin açıklarını kapatan bir <span className="text-primary font-bold">Beyaz Şapkalı Hacker</span>'ım.
              </p>
            </div>

            {/* Skills Grid */}
            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="p-4 bg-card border border-gray-800 rounded-lg flex items-center space-x-3 hover:border-primary transition-colors">
                <Code className="text-primary" />
                <div>
                  <h4 className="font-bold text-white">Frontend</h4>
                  <p className="text-sm text-gray-500">React, Vue, Tailwind</p>
                </div>
              </div>
              <div className="p-4 bg-card border border-gray-800 rounded-lg flex items-center space-x-3 hover:border-primary transition-colors">
                <Terminal className="text-primary" />
                <div>
                  <h4 className="font-bold text-white">Backend</h4>
                  <p className="text-sm text-gray-500">Python, Node, Go</p>
                </div>
              </div>
              <div className="p-4 bg-card border border-gray-800 rounded-lg flex items-center space-x-3 hover:border-primary transition-colors">
                <Shield className="text-primary" />
                <div>
                  <h4 className="font-bold text-white">Security</h4>
                  <p className="text-sm text-gray-500">Penetration Testing</p>
                </div>
              </div>
              <div className="p-4 bg-card border border-gray-800 rounded-lg flex items-center space-x-3 hover:border-primary transition-colors">
                <User className="text-primary" />
                <div>
                  <h4 className="font-bold text-white">Team Work</h4>
                  <p className="text-sm text-gray-500">Agile & Scrum</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default About;
