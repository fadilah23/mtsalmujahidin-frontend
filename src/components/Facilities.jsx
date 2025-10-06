import React from 'react';
import { Building, BookOpen, Monitor, FlaskConical, Dumbbell, Utensils } from 'lucide-react';

const Facilities = () => {
  const facilities = [
    {
      name: "Ruang Kelas",
      description: "15 ruang kelas dengan fasilitas multimedia dan proyektor",
      icon: <Building size={32} />,
      image: "🏫",
      details: [
        "Kapasitas 30-35 siswa per kelas",
        "Ventilasi udara yang baik",
        "Proyektor dan sound system",
        "Papan tulis interaktif"
      ]
    },
    {
      name: "Perpustakaan",
      description: "Perpustakaan dengan koleksi buku yang lengkap",
      icon: <BookOpen size={32} />,
      image: "📚",
      details: [
        "5000+ koleksi buku",
        "Buku pelajaran lengkap",
        "Ruang baca yang nyaman",
        "Sistem peminjaman terorganisir"
      ]
    },
    {
      name: "Lab Komputer",
      description: "Laboratorium komputer dengan 30 unit PC",
      icon: <Monitor size={32} />,
      image: "💻",
      details: [
        "30 unit komputer",
        "Akses internet",
        "Software pembelajaran",
        "Penerangan optimal"
      ]
    },
    {
      name: "Lab IPA",
      description: "Laboratorium sains untuk praktikum fisika, kimia, dan biologi",
      icon: <FlaskConical size={32} />,
      image: "🔬",
      details: [
        "Alat praktikum lengkap",
        "Mikroskop dan peralatan lab",
        "Sistem keamanan lab",
        "Tempat penyimpanan bahan"
      ]
    },
    {
      name: "Lapangan Olahraga",
      description: "Lapangan serbaguna untuk berbagai aktivitas olahraga dan upacara",
      icon: <Dumbbell size={32} />,
      image: "⚽",
      details: [
        "Lapangan basket/voli",
        "Lapangan futsal",
        "Lapangan badminton",
        "Area upacara"
      ]
    },
    {
      name: "Kantin Sehat",
      description: "Kantin dengan menu makanan sehat dan bergizi untuk siswa",
      icon: <Utensils size={32} />,
      image: "🍽️",
      details: [
        "Menu makanan halal dan sehat",
        "Harga terjangkau",
        "Tempat duduk yang nyaman",
        "Standar kebersihan tinggi"
      ]
    }
  ];

  return (
    <section id="facilities" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Fasilitas</h2>
          <div className="section-divider"></div>
          <p className="text-lg text-gray-600 mt-4 max-w-2xl mx-auto">
            Fasilitas lengkap untuk mendukung proses belajar mengajar yang optimal
          </p>
        </div>

        {/* Facility Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 mb-16">
          {facilities.map((facility, index) => (
            <div key={index} className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className="flex items-start space-x-4 mb-6">
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 bg-blue-100 rounded-xl flex items-center justify-center">
                    <div className="text-blue-600">{facility.icon}</div>
                  </div>
                </div>
                <div className="flex-grow">
                  <div className="flex items-center space-x-3 mb-2">
                    <h3 className="text-xl font-semibold text-gray-900">{facility.name}</h3>
                    <span className="text-2xl">{facility.image}</span>
                  </div>
                  <p className="text-gray-600 leading-relaxed">{facility.description}</p>
                </div>
              </div>
              
              <div className="bg-white rounded-lg p-4">
                <h4 className="font-semibold text-gray-900 mb-3">Detail Fasilitas:</h4>
                <ul className="space-y-2">
                  {facility.details.map((detail, detailIndex) => (
                    <li key={detailIndex} className="flex items-center text-gray-700">
                      <div className="w-2 h-2 bg-blue-600 rounded-full mr-3 flex-shrink-0"></div>
                      <span className="text-sm">{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Info */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-xl p-8 text-white">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl font-bold mb-4">Lingkungan Belajar yang Kondusif</h3>
              <p className="text-lg opacity-90 leading-relaxed">
                Semua fasilitas dirancang untuk menciptakan lingkungan belajar yang nyaman, aman, dan mendukung 
                pengembangan potensi siswa secara optimal. Dengan perawatan rutin dan upgrade berkala, 
                kami memastikan fasilitas selalu dalam kondisi terbaik.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white/10 rounded-lg p-4 text-center">
                <div className="text-2xl font-bold mb-2">15</div>
                <p className="text-sm">Ruang Kelas</p>
              </div>
              <div className="bg-white/10 rounded-lg p-4 text-center">
                <div className="text-2xl font-bold mb-2">3</div>
                <p className="text-sm">Laboratorium</p>
              </div>
              <div className="bg-white/10 rounded-lg p-4 text-center">
                <div className="text-2xl font-bold mb-2">100%</div>
                <p className="text-sm">Terawat</p>
              </div>
              <div className="bg-white/10 rounded-lg p-4 text-center">
                <div className="text-2xl font-bold mb-2">24/7</div>
                <p className="text-sm">Keamanan</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Facilities;