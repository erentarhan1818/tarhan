import React from 'react';
import { motion } from 'framer-motion';
import { Github, Twitter, Linkedin, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-black border-t border-primary/20 pt-16 pb-8 relative overflow-hidden">
      {/* Decorative Web Background */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <pattern id="web-pattern" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
            <path d="M50 50 L0 0 M50 50 L100 0 M50 50 L100 100 M50 50 L0 100" stroke="white" strokeWidth="0.5" fill="none"/>
            <circle cx="50" cy="50" r="20" stroke="white" strokeWidth="0.5" fill="none"/>
            <circle cx="50" cy="50" r="40" stroke="white" strokeWidth="0.5" fill="none"/>
          </pattern>
          <rect width="100%" height="100%" fill="url(#web-pattern)"/>
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold font-orbitron text-white">
              SPIDER<span className="text-primary">SEC</span>
            </h3>
            <p className="text-gray-400 max-w-xs">
              Dijital dünyayı örümcek ağları gibi saran güvenlik çözümleri. Modern, hızlı ve güvenli.
            </p>
          </div>

          {/* Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-white font-orbitron">Hızlı Bağlantılar</h4>
            <ul className="space-y-2">
              <li><a href="/" className="text-gray-400 hover:text-primary transition-colors">Ana Sayfa</a></li>
              <li><a href="/projects" className="text-gray-400 hover:text-primary transition-colors">Projeler</a></li>
              <li><a href="/about" className="text-gray-400 hover:text-primary transition-colors">Hakkımda</a></li>
            </ul>
          </div>

          {/* Social */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-white font-orbitron">Takip Et</h4>
            <div className="flex space-x-4">
              {[Github, Twitter, Linkedin, Mail].map((Icon, index) => (
                <motion.a
                  key={index}
                  href="#"
                  whileHover={{ scale: 1.1, color: '#E11D48' }}
                  className="bg-gray-900 p-3 rounded-full text-gray-400 border border-gray-800 hover:border-primary hover:shadow-[0_0_15px_rgba(225,29,72,0.5)] transition-all"
                >
                  <Icon size={20} />
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-gray-900 pt-8 text-center">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} SpiderSec. Tüm hakları saklıdır. Büyük güç büyük sorumluluk getirir.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
