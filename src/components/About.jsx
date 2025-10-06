import React from 'react';
import { Calendar, MapPin, Award } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Profil Sekolah</h2>
          <div className="section-divider"></div>
          <p className="text-lg text-gray-600 mt-4 max-w-2xl mx-auto">
            Mengenal lebih dekat sejarah dan perjalanan MTs Al-Mujahidin
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <div className="mb-8">
              <div className="flex items-center mb-4">
                <Calendar className="text-blue-600 mr-3" size={24} />
                <h3 className="text-2xl font-semibold text-gray-900">Sejarah Berdiri</h3>
              </div>
              <p className="text-gray-700 leading-relaxed mb-4">
                MTs Al-Mujahidin pertama kali berdiri pada tahun <strong>1991</strong>. Pada awalnya, sekolah ini berbentuk SMP Islam yang dikelola oleh yayasan. Namun, seiring kebutuhan masyarakat akan pendidikan berbasis agama, pihak yayasan mengajukan izin operasional kepada Kementerian Agama.
              </p>
              <p className="text-gray-700 leading-relaxed mb-4">
                Pada tahun <strong>1992</strong>, izin operasional resmi diterbitkan, dan sekolah ini kemudian berubah nama menjadi Madrasah Tsanawiyah (MTs) Al-Mujahidin. Perubahan status ini menandai langkah besar dalam perjalanan lembaga, karena sejak saat itu sekolah dapat melaksanakan kurikulum terpadu antara pendidikan umum dan pendidikan agama.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Seiring berjalannya waktu, MTs Al-Mujahidin terus berkembang. Jumlah siswa semakin meningkat, tenaga pendidik semakin profesional, dan fasilitas sekolah semakin lengkap. Hingga kini, MTs Al-Mujahidin tetap berkomitmen mencetak generasi yang berilmu, beriman, dan berakhlak mulia.
              </p>
            </div>
          </div>

          {/* Right Content - Highlights */}
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-lg p-8">
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Calendar className="text-blue-600" size={32} />
                </div>
                <h3 className="text-xl font-semibold text-gray-900">Tahun Berdiri</h3>
                <p className="text-3xl font-bold text-blue-600 mt-2">1991</p>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-8">
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="text-green-600" size={32} />
                </div>
                <h3 className="text-xl font-semibold text-gray-900">Status Resmi</h3>
                <p className="text-lg font-semibold text-green-600 mt-2">Terakreditasi</p>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-8">
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <MapPin className="text-purple-600" size={32} />
                </div>
                <h3 className="text-xl font-semibold text-gray-900">Lokasi</h3>
                <p className="text-lg font-semibold text-purple-600 mt-2">Cikarang Utara</p>
                <p className="text-sm text-gray-600">Kabupaten Bekasi</p>
              </div>
            </div>
          </div>
        </div>

        {/* Achievement Banner */}
        <div className="mt-16 bg-gradient-to-r from-blue-600 to-blue-800 rounded-lg p-8 text-white text-center">
          <h3 className="text-2xl font-bold mb-4">Komitmen Kami</h3>
          <p className="text-lg leading-relaxed max-w-4xl mx-auto">
            Mencetak generasi yang berilmu, beriman, dan berakhlak mulia melalui pendidikan berkualitas 
            yang mengintegrasikan ilmu pengetahuan umum dan agama Islam
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;