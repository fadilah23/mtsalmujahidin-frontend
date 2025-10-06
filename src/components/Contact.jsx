import React from 'react';
import { MapPin, Phone, Mail, Clock, Facebook, Instagram, Youtube } from 'lucide-react';

const Contact = () => {
  const contactInfo = [
    {
      icon: <MapPin size={24} />,
      title: "Alamat Sekolah",
      details: [
        "Jl. KH. Fudholi Karangasih",
        "Kec. Cikarang Utara", 
        "Kabupaten Bekasi, Jawa Barat 17530"
      ],
      color: "bg-red-500"
    },
    {
      icon: <Phone size={24} />,
      title: "Nomor Telepon",
      details: [
        "+62 896-4374-9667",
        "Senin - Jumat: 07:00 - 16:00",
        "Sabtu & Minggu: Libur"
      ],
      color: "bg-green-500"
    },
    {
      icon: <Mail size={24} />,
      title: "Email",
      details: [
        "mtss.almujahidin@gmail.com",
        "Respon dalam 24 jam",
        "Konsultasi gratis"
      ],
      color: "bg-blue-500"
    },
    {
      icon: <Clock size={24} />,
      title: "Jam Operasional",
      details: [
        "Senin - Jumat: 07:00 - 16:00",
        "Sabtu & Minggu: Libur",
        "Hari Libur Nasional: Tutup"
      ],
      color: "bg-purple-500"
    }
  ];

  const socialMedia = [
    {
      name: "Facebook",
      icon: <Facebook size={24} />,
      url: "https://www.facebook.com/al.mujahidin.1048/",
      color: "bg-blue-600 hover:bg-blue-700",
      description: "Ikuti update terbaru sekolah"
    },
    {
      name: "Instagram",
      icon: <Instagram size={24} />,
      url: "https://www.instagram.com/osismtsalmujahidin_/",
      color: "bg-pink-600 hover:bg-pink-700",
      description: "Lihat kegiatan siswa sehari-hari"
    },
    {
      name: "YouTube",
      icon: <Youtube size={24} />,
      url: "https://www.youtube.com/@mtsalmujahidin6639",
      color: "bg-red-600 hover:bg-red-700",
      description: "Tonton video kegiatan sekolah"
    }
  ];

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Hubungi Kami</h2>
          <div className="section-divider"></div>
          <p className="text-lg text-gray-600 mt-4 max-w-2xl mx-auto">
            Kami siap membantu Anda dengan informasi lengkap mengenai pendidikan di MTs Al-Mujahidin
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-8">Informasi Kontak</h3>
            <div className="space-y-6">
              {contactInfo.map((info, index) => (
                <div key={index} className="bg-gray-50 rounded-lg p-6 flex items-start space-x-4">
                  <div className={`flex-shrink-0 w-12 h-12 ${info.color} rounded-lg flex items-center justify-center text-white`}>
                    {info.icon}
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">{info.title}</h4>
                    {info.details.map((detail, detailIndex) => (
                      <p key={detailIndex} className="text-gray-600 text-sm leading-relaxed">
                        {detail}
                      </p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Map and Social Media */}
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-8">Lokasi & Media Sosial</h3>
            
            {/* Map Placeholder */}
            <div className="bg-gray-200 rounded-lg h-64 mb-8 flex items-center justify-center">
              <div className="text-center text-gray-500">
                <MapPin size={48} className="mx-auto mb-4" />
                <p className="font-semibold">Peta Lokasi</p>
                <p className="text-sm">Jl. KH. Fudholi Karangasih</p>
                <p className="text-sm">Cikarang Utara, Bekasi</p>
              </div>
            </div>

            {/* Social Media */}
            <div>
              <h4 className="text-xl font-semibold text-gray-900 mb-6">Ikuti Media Sosial Kami</h4>
              <div className="space-y-4">
                {socialMedia.map((social, index) => (
                  <a
                    key={index}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`block ${social.color} text-white rounded-lg p-4 transition-colors duration-300 transform hover:scale-105`}
                  >
                    <div className="flex items-center space-x-4">
                      <div className="flex-shrink-0">
                        {social.icon}
                      </div>
                      <div>
                        <h5 className="font-semibold">{social.name}</h5>
                        <p className="text-sm opacity-90">{social.description}</p>
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="mt-16 bg-gradient-to-r from-blue-50 to-blue-100 rounded-xl p-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Kirim Pesan</h3>
          <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-gray-700 font-semibold mb-2">Nama Lengkap</label>
              <input 
                type="text" 
                placeholder="Masukkan nama lengkap"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-gray-700 font-semibold mb-2">Nomor Telepon</label>
              <input 
                type="tel" 
                placeholder="Masukkan nomor telepon"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-gray-700 font-semibold mb-2">Email</label>
              <input 
                type="email" 
                placeholder="Masukkan email"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-gray-700 font-semibold mb-2">Keperluan</label>
              <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option>Informasi Pendaftaran</option>
                <option>Konsultasi Pendidikan</option>
                <option>Kunjungan Sekolah</option>
                <option>Lainnya</option>
              </select>
            </div>
            <div className="md:col-span-2">
              <label className="block text-gray-700 font-semibold mb-2">Pesan</label>
              <textarea 
                rows="4" 
                placeholder="Tulis pesan Anda di sini..."
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              ></textarea>
            </div>
            <div className="md:col-span-2 text-center">
              <button 
                type="submit"
                className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors duration-300"
              >
                Kirim Pesan
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;