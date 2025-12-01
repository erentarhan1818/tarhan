import React from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/pages/Home'; // Reusing Hero as the main content of Home for now
import Footer from '@/components/Footer';
import { motion } from 'framer-motion';
import { Shield, Lock, Terminal, Cpu } from 'lucide-react';

// Feature Card Component
const FeatureCard = ({ icon: Icon, title, description, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay, duration: 0.5 }}
    className="p-6 bg-card border border-border hover:border-primary/50 transition-all duration-300 group relative overflow-hidden"
  >
    <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
    <div className="relative z-10">
      <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white transition-colors duration-300 text-primary">
        <Icon size={24} />
      </div>
      <h3 className="text-xl font-bold text-white mb-2 font-orbitron">{title}</h3>
      <p className="text-gray-400 leading-relaxed text-sm">{description}</p>
    </div>
  </motion.div>
);

const Home = () => {
  return (
    <div className="min-h-screen bg-black text-white selection:bg-primary selection:text-white">
      <Navbar />
      
      {/* Hero Section */}
      <Hero />

      {/* Services/Features Section */}
      <section className="py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold font-orbitron mb-4">
              <span className="text-primary">SİBER</span> YETENEKLER
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Dijital dünyada güvenliğinizi sağlamak için gelişmiş teknolojiler ve stratejik savunma mekanizmaları kullanıyorum.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <FeatureCard 
              icon={Shield} 
              title="Ağ Güvenliği" 
              description="Kurumsal ağlarınızı dış tehditlere karşı koruyan gelişmiş firewall ve IPS yapılandırmaları."
              delay={0.1}
            />
            <FeatureCard 
              icon={Terminal} 
              title="Sızma Testi" 
              description="Sistemlerinizdeki açıkları kötü niyetli kişilerden önce tespit edip raporluyorum."
              delay={0.2}
            />
            <FeatureCard 
              icon={Lock} 
              title="Şifreleme" 
              description="Verilerinizin güvenliği için end-to-end şifreleme ve güvenli veri tabanı mimarileri."
              delay={0.3}
            />
            <FeatureCard 
              icon={Cpu} 
              title="Yazılım Güvenliği" 
              description="Güvenli kod geliştirme yaşam döngüsü (SSDLC) ile uygulamalarınızı baştan sağlam inşa ediyoruz."
              delay={0.4}
            />
          </div>
        </div>
      </section>

      {/* Spiderman Quote Section */}
      <section className="py-20 bg-primary/5 border-y border-primary/10 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20 mix-blend-overlay"></div>
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <blockquote className="text-2xl md:text-4xl font-bold italic text-white font-orbitron leading-relaxed">
            "Büyük güç, büyük sorumluluk getirir."
          </blockquote>
          <p className="mt-4 text-primary font-semibold tracking-widest uppercase">- Peter Parker</p>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;
