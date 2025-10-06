import React from 'react';
import { Calendar, FileText, Users, CheckCircle, Clock, Phone } from 'lucide-react';

const Admission = () => {
  const requirements = [
    "Fotokopi Ijazah SD/MI yang telah dilegalisir",
    "Fotokopi SKHUN SD/MI yang telah dilegalisir", 
    "Fotokopi Akta Kelahiran",
    "Fotokopi Kartu Keluarga (KK)",
    "Fotokopi KTP Orang Tua/Wali",
    "Pas foto 3x4 sebanyak 4 lembar",
    "Surat Keterangan Sehat dari Dokter",
    "Surat Keterangan Kelakuan Baik"
  ];

  const process = [
    {
      step: 1,
      title: "Pendaftaran",
      description: "Mengisi formulir pendaftaran dan melengkapi berkas",
      icon: <FileText size={24} />,
      color: "bg-blue-500"
    },
    {
      step: 2,
      title: "Verifikasi",
      description: "Tim sekolah akan memverifikasi kelengkapan dokumen",
      icon: <CheckCircle size={24} />,
      color: "bg-green-500"
    },
    {
      step: 3,
      title: "Tes Masuk",
      description: "Mengikuti tes tulis dan wawancara dengan orang tua",
      icon: <Users size={24} />,
      color: "bg-purple-500"
    },
    {
      step: 4,
      title: "Pengumuman",
      description: "Pengumuman hasil seleksi dan daftar ulang",
      icon: <CheckCircle size={24} />,
      color: "bg-orange-500"
    }
  ];

  const scrollToContact = () => {
    const element = document.querySelector('#contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="admission" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Pendaftaran Siswa Baru</h2>
          <div className="section-divider"></div>
          <p className="text-lg text-gray-600 mt-4 max-w-2xl mx-auto">
            Bergabunglah dengan MTs Al-Mujahidin dan wujudkan masa depan gemilang
          </p>
        </div>

        {/* Registration Timeline */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-xl p-8 text-white mb-16">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold mb-4">Jadwal Pendaftaran 2025/2026</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-white/10 rounded-lg p-4">
                <Calendar className="mx-auto mb-2" size={32} />
                <h4 className="font-semibold mb-1">Gelombang I</h4>
                <p className="text-sm">1 Januari - 31 Maret 2025</p>
              </div>
              <div className="bg-white/10 rounded-lg p-4">
                <Calendar className="mx-auto mb-2" size={32} />
                <h4 className="font-semibold mb-1">Gelombang II</h4>
                <p className="text-sm">1 April - 31 Mei 2025</p>
              </div>
              <div className="bg-white/10 rounded-lg p-4">
                <Calendar className="mx-auto mb-2" size={32} />
                <h4 className="font-semibold mb-1">Gelombang III</h4>
                <p className="text-sm">1 Juni - 15 Juli 2025</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Requirements */}
          <div className="bg-white rounded-xl shadow-lg p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
              <FileText className="text-blue-600 mr-3" size={28} />
              Persyaratan Pendaftaran
            </h3>
            <div className="space-y-3">
              {requirements.map((req, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <div className="flex-shrink-0 w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center">
                    <span className="text-blue-600 font-semibold text-sm">{index + 1}</span>
                  </div>
                  <p className="text-gray-700 leading-relaxed">{req}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Process */}
          <div className="bg-white rounded-xl shadow-lg p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
              <Clock className="text-green-600 mr-3" size={28} />
              Proses Pendaftaran
            </h3>
            <div className="space-y-6">
              {process.map((step, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className={`flex-shrink-0 w-12 h-12 ${step.color} rounded-lg flex items-center justify-center text-white`}>
                    {step.icon}
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">
                      Step {step.step}: {step.title}
                    </h4>
                    <p className="text-gray-600 text-sm leading-relaxed">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Contact for Registration */}
        <div className="mt-16 bg-gradient-to-r from-green-600 to-green-800 rounded-xl p-8 text-white text-center">
          <h3 className="text-2xl font-bold mb-4">Siap Mendaftar?</h3>
          <p className="text-lg mb-6 opacity-90">
            Hubungi kami untuk informasi lebih lanjut dan konsultasi pendaftaran
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={scrollToContact}
              className="bg-white text-green-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-300 flex items-center justify-center"
            >
              <Phone size={20} className="mr-2" />
              Hubungi Sekarang
            </button>
            <button 
              onClick={scrollToContact}
              className="bg-white/10 border border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white/20 transition-colors duration-300"
            >
              Informasi Kontak
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Admission;