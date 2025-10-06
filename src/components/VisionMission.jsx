import React from 'react';
import { Target, CheckCircle } from 'lucide-react';

const VisionMission = () => {
  const missions = [
    "Menanamkan Nilai Keimanan Dan Ketaqwaan Serta Berakhlak Mulia Melalui Pengamalan Ajaran Islam.",
    "Menumbuh Kembangkan Nilai-Nilai Akhlakul Karimah Di lingkungan Madrasah.",
    "Mengoptimalkan Potensi Akademik Melalui Proses Pembelajaran Dan Bimbingan.",
    "Melaksanakan Program Pembelajaran Yang Aktif Inovatif, Kreatif, Efektif & Menyenangkan."
  ];

  return (
    <section id="vision" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Visi & Misi</h2>
          <div className="section-divider"></div>
          <p className="text-lg text-gray-600 mt-4 max-w-2xl mx-auto">
            Landasan fundamental yang mengarahkan setiap langkah pendidikan di MTs Al-Mujahidin
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Vision */}
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-8 shadow-lg">
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Target className="text-white" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-blue-900 mb-4">VISI</h3>
            </div>
            
            <div className="bg-white rounded-lg p-6 shadow-inner">
              <p className="text-lg text-gray-800 leading-relaxed text-center font-medium">
                "Terwujudnya Peserta Didik Yang <strong className="text-blue-600">Beriman</strong>, <strong className="text-blue-600">Bertaqwa</strong>, <strong className="text-blue-600">Berakhlak Mulia</strong>, <strong className="text-blue-600">Cerdas</strong>, <strong className="text-blue-600">Terampil</strong>, <strong className="text-blue-600">Mandiri</strong> Dan <strong className="text-blue-600">Berwawasan Global</strong>."
              </p>
            </div>
          </div>

          {/* Mission */}
          <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-8 shadow-lg">
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="text-white" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-green-900 mb-4">MISI</h3>
            </div>
            
            <div className="space-y-4">
              <p className="text-lg font-semibold text-gray-800 mb-4 text-center">
                Menjadikan Madrasah Tsanawiyah Sebagai :
              </p>
              
              {missions.map((mission, index) => (
                <div key={index} className="flex items-start space-x-3 bg-white rounded-lg p-4 shadow-sm">
                  <div className="flex-shrink-0 w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold text-sm">{index + 1}</span>
                  </div>
                  <p className="text-gray-700 leading-relaxed">{mission}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Values Section */}
        <div className="mt-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-8 text-white">
          <h3 className="text-2xl font-bold text-center mb-8">Nilai-Nilai Kami</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🕌</span>
              </div>
              <h4 className="font-semibold mb-2">Religius</h4>
              <p className="text-sm opacity-90">Mengutamakan nilai-nilai Islam dalam setiap aktivitas</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">📚</span>
              </div>
              <h4 className="font-semibold mb-2">Edukatif</h4>
              <p className="text-sm opacity-90">Mengembangkan potensi akademik dan non-akademik</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🌟</span>
              </div>
              <h4 className="font-semibold mb-2">Inovatif</h4>
              <p className="text-sm opacity-90">Selalu berkembang mengikuti perkembangan zaman</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VisionMission;