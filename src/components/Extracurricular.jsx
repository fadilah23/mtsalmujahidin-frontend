import React from 'react';
import { Users, Trophy, Book, Music, Flag, Globe, Volume2, Monitor, Crown } from 'lucide-react';

const ExtracurricularActivities = () => {
  const activities = [
    {
      name: "Pramuka",
      description: "Pembentukan karakter dan kepemimpinan melalui kegiatan kepanduan",
      icon: <Users size={24} />,
      color: "bg-green-500"
    },
    {
      name: "Futsal",
      description: "Olahraga futsal untuk mengembangkan kemampuan dan kerja sama tim",
      icon: <Trophy size={24} />,
      color: "bg-blue-500"
    },
    {
      name: "Rohis",
      description: "Rohani Islam untuk mendalami dan mengamalkan nilai-nilai agama",
      icon: <Book size={24} />,
      color: "bg-green-600"
    },
    {
      name: "Basket",
      description: "Olahraga bola basket untuk melatih fisik dan mental siswa",
      icon: <Trophy size={24} />,
      color: "bg-orange-500"
    },
    {
      name: "Paskibra",
      description: "Pasukan Pengibar Bendera untuk menumbuhkan jiwa nasionalisme",
      icon: <Flag size={24} />,
      color: "bg-red-500"
    },
    {
      name: "English Club",
      description: "Klub bahasa Inggris untuk meningkatkan kemampuan berbahasa asing",
      icon: <Globe size={24} />,
      color: "bg-indigo-500"
    },
    {
      name: "Drum Band",
      description: "Kegiatan musik drum band untuk mengembangkan bakat seni musik",
      icon: <Volume2 size={24} />,
      color: "bg-purple-500"
    },
    {
      name: "Computer",
      description: "Pembelajaran teknologi komputer dan pengembangan skill digital",
      icon: <Monitor size={24} />,
      color: "bg-cyan-500"
    },
    {
      name: "OSIS",
      description: "Organisasi Siswa Intra Sekolah untuk mengembangkan jiwa kepemimpinan",
      icon: <Crown size={24} />,
      color: "bg-yellow-500"
    }
  ];

  return (
    <section id="extracurricular" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Kegiatan Sekolah</h2>
          <div className="section-divider"></div>
          <p className="text-lg text-gray-600 mt-4 max-w-2xl mx-auto">
            Beragam kegiatan sekolah untuk mengembangkan bakat dan minat siswa
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white rounded-lg shadow-lg p-6 text-center">
            <div className="text-3xl font-bold text-blue-600 mb-2">9+</div>
            <p className="text-gray-600">Jenis Kegiatan</p>
          </div>
          <div className="bg-white rounded-lg shadow-lg p-6 text-center">
            <div className="text-3xl font-bold text-green-600 mb-2">85%</div>
            <p className="text-gray-600">Partisipasi Siswa</p>
          </div>
          <div className="bg-white rounded-lg shadow-lg p-6 text-center">
            <div className="text-3xl font-bold text-purple-600 mb-2">100%</div>
            <p className="text-gray-600">Antusiasme</p>
          </div>
        </div>

        {/* Activity Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {activities.map((item, index) => (
            <div key={index} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
              <div className="p-6">
                <div className="flex items-center mb-4">
                  <div className={`w-12 h-12 ${item.color} rounded-lg flex items-center justify-center text-white mr-4`}>
                    {item.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900">{item.name}</h3>
                </div>
                <p className="text-gray-600 leading-relaxed">{item.description}</p>
              </div>
              <div className={`h-2 ${item.color}`}></div>
            </div>
          ))}
        </div>

        {/* Activity Photos */}
        <div className="mt-16">
          <h3 className="text-2xl font-bold text-center mb-8 text-gray-900">Dokumentasi Kegiatan</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
              <img 
                src="https://customer-assets.emergentagent.com/job_school-portal-34/artifacts/hm20i936_mengaji%20bersama%20.jpg" 
                alt="Solat Berjamaah" 
                className="w-full h-48 object-cover"
              />
              <div className="p-4">
                <h4 className="font-semibold text-gray-900 mb-2">Mengaji Bersama</h4>
                <p className="text-gray-600 text-sm">Kegiatan membaca Al-Qur'an secara bersama-sama untuk meningkatkan kemampuan tilawah dan hafalan</p>
              </div>
            </div>
            
            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
              <img 
                src="https://customer-assets.emergentagent.com/job_school-portal-34/artifacts/qs5u02ui_futsal.jpg" 
                alt="Kegiatan Futsal" 
                className="w-full h-48 object-cover"
              />
              <div className="p-4">
                <h4 className="font-semibold text-gray-900 mb-2">Futsal</h4>
                <p className="text-gray-600 text-sm">Turnamen futsal antar kelas untuk membangun sportivitas</p>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
              <img 
                src="https://customer-assets.emergentagent.com/job_school-portal-34/artifacts/g9tmp8e3_WhatsApp%20Image%202025-09-18%20at%2012.03.28_5bd96c20.jpg" 
                alt="Kegiatan Pramuka" 
                className="w-full h-48 object-cover"
              />
              <div className="p-4">
                <h4 className="font-semibold text-gray-900 mb-2">Sholat Berjamaah</h4>
                <p className="text-gray-600 text-sm">Kegiatan ibadah sholat berjamaah yang dilaksanakan secara rutin untuk membangun ketaqwaan dan kedisiplinan siswa</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExtracurricularActivities;