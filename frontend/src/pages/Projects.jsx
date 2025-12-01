import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { motion } from 'framer-motion';
import { ExternalLink, Github, Lock } from 'lucide-react';
import { Badge } from "@/components/ui/badge";

const projects = [
  {
    id: 1,
    title: "Kırmızı Ağ Protokolü",
    category: "Ağ Güvenliği",
    description: "Kurumsal firmalar için geliştirilmiş, yapay zeka destekli izinsiz giriş tespit sistemi (IDS). Anlık trafik analizi ve tehdit engelleme.",
    image: "https://images.unsplash.com/photo-1614064745091-88275f86c5ef?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzB8MHwxfHNlYXJjaHwxfHxjeWJlciUyMHNlY3VyaXR5fGVufDB8fHxyZWR8MTc2NDYwODY2NXww&ixlib=rb-4.1.0&q=85",
    tech: ["Python", "TensorFlow", "Wireshark", "React"],
    link: "#",
    github: "#"
  },
  {
    id: 2,
    title: "Örümcek Ağı: Firewall",
    category: "Web Güvenliği",
    description: "Next.js tabanlı uygulamalar için özel WAF (Web Application Firewall) çözümü. SQL Injection ve XSS saldırılarına karşı %99 koruma.",
    image: "https://images.unsplash.com/photo-1544890225-2f3faec4cd60?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzF8MHwxfHNlYXJjaHwyfHxoYWNraW5nfGVufDB8fHxibGFja3wxNzY0NjA4NjkwfDA&ixlib=rb-4.1.0&q=85",
    tech: ["Node.js", "Express", "MongoDB", "Docker"],
    link: "#",
    github: "#"
  },
  {
    id: 3,
    title: "Venom Zafiyet Tarayıcı",
    category: "Pentest Aracı",
    description: "Otomatik zafiyet tarama ve raporlama aracı. CVSS skorlarına göre risk analizi yapar ve çözüm önerileri sunar.",
    image: "https://images.unsplash.com/photo-1614064745542-49e0e09ab4c2?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzB8MHwxfHNlYXJjaHwyfHxjeWJlciUyMHNlY3VyaXR5fGVufDB8fHxyZWR8MTc2NDYwODY2NXww&ixlib=rb-4.1.0&q=85",
    tech: ["Go", "React", "PostgreSQL", "Kali Linux"],
    link: "#",
    github: "#"
  },
  {
    id: 4,
    title: "Miles Kimlik Doğrulama",
    category: "Kriptografi",
    description: "Biyometrik veriler ve blockchain tabanlı çok faktörlü kimlik doğrulama (MFA) sistemi. Sıfır bilgi ispatı (ZKP) kullanır.",
    image: "https://images.unsplash.com/photo-1562813733-b31f71025d54?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzF8MHwxfHNlYXJjaHw0fHxoYWNraW5nfGVufDB8fHxibGFja3wxNzY0NjA4NjkwfDA&ixlib=rb-4.1.0&q=85",
    tech: ["Solidity", "React Native", "Node.js", "Web3"],
    link: "#",
    github: "#"
  }
];

const Projects = () => {
  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />
      
      <div className="pt-32 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-6xl font-bold font-orbitron mb-4">
            <span className="text-primary">GİZLİ</span> PROJELER
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Siber uzayda geliştirdiğim ve güvenliği bir üst seviyeye taşıyan operasyonel projelerim.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative bg-card border border-gray-800 rounded-xl overflow-hidden hover:border-primary/50 transition-all duration-500"
            >
              {/* Image Container */}
              <div className="relative h-64 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-10" />
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 filter grayscale group-hover:grayscale-0"
                />
                <div className="absolute top-4 right-4 z-20">
                  <Badge variant="destructive" className="bg-primary text-white border-none font-orbitron">
                    {project.category}
                  </Badge>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 relative z-20">
                <h3 className="text-2xl font-bold text-white mb-2 font-orbitron group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-400 mb-4 line-clamp-2">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((t) => (
                    <span key={t} className="text-xs text-accent bg-accent/10 px-2 py-1 rounded border border-accent/20 font-mono">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex space-x-4">
                  <a href={project.link} className="flex items-center text-sm font-medium text-white hover:text-primary transition-colors">
                    <ExternalLink size={16} className="mr-2" /> İncele
                  </a>
                  <a href={project.github} className="flex items-center text-sm font-medium text-gray-400 hover:text-white transition-colors">
                    <Github size={16} className="mr-2" /> Kod
                  </a>
                </div>
              </div>

              {/* Hover Glow Effect */}
              <div className="absolute -inset-1 bg-gradient-to-r from-primary to-purple-600 opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500 -z-10" />
            </motion.div>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Projects;
