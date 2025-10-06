import React from 'react';
import { GraduationCap, BookOpen, Users } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://customer-assets.emergentagent.com/job_school-portal-34/artifacts/4dw8gsvr_gedung.jpg')`
        }}
      ></div>
      
      {/* Overlay */}
      <div className="absolute inset-0 bg-blue-900/70"></div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
        <div className="mb-8">
          <div className="w-24 h-24 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6 glass-morphism overflow-hidden">
            <img 
              src="https://customer-assets.emergentagent.com/job_school-portal-34/artifacts/jyaf1c7w_logo.jpg" 
              alt="MTs Al-Mujahidin Logo" 
              className="w-full h-full object-cover rounded-full"
            />
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold mb-4 animate-fadeInUp">
            MTs Al-Mujahidin
          </h1>
          
          <p className="text-xl md:text-2xl mb-2 opacity-90 animate-fadeInUp" style={{animationDelay: '0.2s'}}>
            Cikarang Utara, Bekasi
          </p>
          
          <div className="section-divider bg-white mb-8 animate-fadeInUp" style={{animationDelay: '0.4s'}}></div>
          
          <p className="text-lg md:text-xl mb-8 max-w-3xl mx-auto leading-relaxed animate-fadeInUp" style={{animationDelay: '0.6s'}}>
            "Terwujudnya Peserta Didik Yang Beriman, Bertaqwa, Berakhlak Mulia, Cerdas, Terampil, Mandiri Dan Berwawasan Global"
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12 animate-fadeInUp" style={{animationDelay: '0.8s'}}>
          <div className="text-center glass-morphism rounded-lg p-6">
            <GraduationCap size={48} className="mx-auto mb-4 text-blue-200" />
            <h3 className="text-2xl font-bold mb-2">33+</h3>
            <p className="text-blue-200">Tahun Berpengalaman</p>
          </div>
          
          <div className="text-center glass-morphism rounded-lg p-6">
            <Users size={48} className="mx-auto mb-4 text-blue-200" />
            <h3 className="text-2xl font-bold mb-2">500+</h3>
            <p className="text-blue-200">Siswa Aktif</p>
          </div>
          
          <div className="text-center glass-morphism rounded-lg p-6">
            <BookOpen size={48} className="mx-auto mb-4 text-blue-200" />
            <h3 className="text-2xl font-bold mb-2">15+</h3>
            <p className="text-blue-200">Kegiatan Sekolah</p>
          </div>
        </div>

        {/* CTA Button */}
        <div className="animate-fadeInUp" style={{animationDelay: '1s'}}>
          <button 
            onClick={() => document.querySelector('#admission').scrollIntoView({ behavior: 'smooth' })}
            className="bg-white text-blue-900 px-8 py-4 rounded-full font-semibold text-lg hover:bg-blue-50 transition-colors duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
          >
            Daftar Sekarang
          </button>
        </div>
      </div>

      {/* Decorative Islamic Pattern */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1200 120" className="w-full h-20 text-gray-50">
          <path d="M0,120 L0,80 Q300,0 600,80 T1200,80 L1200,120 Z" fill="currentColor"></path>
        </svg>
      </div>
    </section>
  );
};

export default Hero;