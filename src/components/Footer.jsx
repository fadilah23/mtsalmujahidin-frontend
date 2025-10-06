import React from 'react';
import { MapPin, Phone, Mail, Facebook, Instagram, Youtube, Heart } from 'lucide-react';

const Footer = () => {
  const quickLinks = [
    { name: "Beranda", href: "#home" },
    { name: "Profil Sekolah", href: "#about" },
    { name: "Visi & Misi", href: "#vision" },
    { name: "Pendaftaran", href: "#admission" }
  ];

  const programs = [
    "Program Tahfidz",
    "Kegiatan Sekolah",
    "Fasilitas Lengkap",
    "Beasiswa Prestasi"
  ];

  const scrollToSection = (href) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* School Info */}
          <div>
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-xl arabic-font">م</span>
              </div>
              <div>
                <h3 className="text-xl font-bold">MTs Al-Mujahidin</h3>
                <p className="text-gray-400 text-sm">Cikarang Utara</p>
              </div>
            </div>
            <p className="text-gray-400 leading-relaxed mb-6">
              Madrasah Tsanawiyah yang berkomitmen mencetak generasi berilmu, beriman, dan berakhlak mulia sejak tahun 1991.
            </p>
            <div className="flex space-x-4">
              <a 
                href="https://www.facebook.com/al.mujahidin.1048/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors duration-300"
              >
                <Facebook size={20} />
              </a>
              <a 
                href="https://www.instagram.com/osismtsalmujahidin_/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 bg-pink-600 rounded-full flex items-center justify-center hover:bg-pink-700 transition-colors duration-300"
              >
                <Instagram size={20} />
              </a>
              <a 
                href="https://www.youtube.com/@mtsalmujahidin6639" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center hover:bg-red-700 transition-colors duration-300"
              >
                <Youtube size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Menu Utama</h4>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-gray-400 hover:text-white transition-colors duration-300 text-left"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Programs */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Program Unggulan</h4>
            <ul className="space-y-3">
              {programs.map((program, index) => (
                <li key={index} className="text-gray-400 flex items-center">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mr-3"></div>
                  {program}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Kontak Kami</h4>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <MapPin size={18} className="text-blue-400 mt-1 flex-shrink-0" />
                <div>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    Jl. KH. Fudholi Karangasih<br />
                    Kec. Cikarang Utara<br />
                    Kabupaten Bekasi, Jawa Barat 17530
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Phone size={18} className="text-green-400 flex-shrink-0" />
                <a 
                  href="tel:+6289643749667" 
                  className="text-gray-400 hover:text-white transition-colors duration-300 text-sm"
                >
                  +62 896-4374-9667
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <Mail size={18} className="text-red-400 flex-shrink-0" />
                <a 
                  href="mailto:mtss.almujahidin@gmail.com" 
                  className="text-gray-400 hover:text-white transition-colors duration-300 text-sm"
                >
                  mtss.almujahidin@gmail.com
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-gray-400 text-sm mb-4 md:mb-0">
              <p>&copy; 2025 MTs Al-Mujahidin. All rights reserved.</p>
            </div>
            <div className="flex items-center text-gray-400 text-sm">
              <span>Made with</span>
              <Heart size={16} className="text-red-500 mx-2" />
              <span>for Islamic Education</span>
            </div>
          </div>
          
          <div className="text-center mt-6 pt-6 border-t border-gray-800">
            <p className="text-gray-500 text-sm italic arabic-font">
              "وَقُل رَّبِّ زِدْنِي عِلْمًا"
            </p>
            <p className="text-gray-400 text-xs mt-1">
              "Dan katakanlah: Ya Tuhanku, tambahkanlah kepadaku ilmu pengetahuan." (QS. Taha: 114)
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;