import React from 'react';
import { MapPin, TrendingUp, Users, Award, Package, Globe } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const About = () => {
  const { t } = useLanguage();

  const stats = [
    {
      icon: Globe,
      value: '20+',
      label: { en: 'Export Countries', id: 'Negara Ekspor' }
    },
    {
      icon: Users,
      value: '150+',
      label: { en: 'Skilled Artisans', id: 'Pengrajin Terampil' }
    },
    {
      icon: Package,
      value: '5000+',
      label: { en: 'Products Delivered', id: 'Produk Terkirim' }
    },
    {
      icon: TrendingUp,
      value: '5',
      label: { en: 'Years Experience', id: 'Tahun Pengalaman' }
    }
  ];

  const milestones = [
    {
      year: '2020',
      title: { en: 'Founded in Lombok', id: 'Didirikan di Lombok' },
      description: { en: 'Evorattan was established with a vision to bring sustainable rattan furniture to global markets', id: 'Evorattan didirikan dengan visi membawa furniture rotan berkelanjutan ke pasar global' }
    },
    {
      year: '2021',
      title: { en: 'First International Partnership', id: 'Kemitraan Internasional Pertama' },
      description: { en: 'Secured our first export contracts with partners in Europe and Asia', id: 'Mengamankan kontrak ekspor pertama dengan mitra di Eropa dan Asia' }
    },
    {
      year: '2023',
      title: { en: 'SVLK Certification', id: 'Sertifikasi SVLK' },
      description: { en: 'Received official certification for sustainable and legal wood sourcing', id: 'Menerima sertifikasi resmi untuk sumber kayu berkelanjutan dan legal' }
    },
    {
      year: '2025',
      title: { en: 'Global Expansion', id: 'Ekspansi Global' },
      description: { en: 'Expanded to 20+ countries with new collections and increased production capacity', id: 'Ekspansi ke 20+ negara dengan koleksi baru dan peningkatan kapasitas produksi' }
    }
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative py-24 bg-gradient-to-br from-[#FAF9F7] via-[#F5F2EB] to-[#EBDDC2] overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-10 right-10 w-72 h-72 bg-[#A47551] rounded-full blur-3xl" />
          <div className="absolute bottom-10 left-10 w-96 h-96 bg-[#3C6E71] rounded-full blur-3xl" />
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-sm font-medium text-[#A47551] uppercase tracking-wider">
            {t({ en: 'Our Story', id: 'Kisah Kami' })}
          </span>
          <h1 className="text-5xl md:text-6xl font-light text-[#2C2C2C] mt-4 mb-6">
            {t({ en: 'Crafting Excellence Since 2020', id: 'Mengukir Keunggulan Sejak 2020' })}
          </h1>
          <p className="text-lg text-[#6B4E37] max-w-3xl mx-auto leading-relaxed">
            {t({
              en: 'Evorattan is a sustainable rattan export company based in Lombok, Indonesia. We craft natural furniture and decor that connect tropical artistry with global living spaces.',
              id: 'Evorattan adalah perusahaan ekspor rotan berkelanjutan asal Lombok, Indonesia. Kami menghadirkan furnitur dan dekorasi alami yang memadukan seni tropis dengan gaya hidup modern dunia.'
            })}
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div key={index} className="text-center group">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-[#A47551] to-[#6B4E37] flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <div className="text-4xl font-light text-[#A47551] mb-2">{stat.value}</div>
                  <div className="text-sm text-[#8B7D6B] uppercase tracking-wide">{t(stat.label)}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gradient-to-br from-[#F5F2EB] to-[#FAF9F7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-sm font-medium text-[#A47551] uppercase tracking-wider">
              {t({ en: 'Core Values', id: 'Nilai Inti' })}
            </span>
            <h2 className="text-4xl md:text-5xl font-light text-[#2C2C2C] mt-4">
              {t({ en: 'What We Stand For', id: 'Apa yang Kami Perjuangkan' })}
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300">
              <div className="w-12 h-12 mb-6 rounded-xl bg-[#A47551]/10 flex items-center justify-center">
                <Award className="w-6 h-6 text-[#A47551]" />
              </div>
              <h3 className="text-2xl font-medium text-[#2C2C2C] mb-4">
                {t({ en: 'Handmade Quality', id: 'Kualitas Buatan Tangan' })}
              </h3>
              <p className="text-[#8B7D6B] leading-relaxed">
                {t({
                  en: 'Every piece is meticulously crafted by skilled artisans who have inherited generations of weaving expertise.',
                  id: 'Setiap produk dibuat dengan teliti oleh pengrajin terampil yang mewarisi keahlian anyaman turun-temurun.'
                })}
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300">
              <div className="w-12 h-12 mb-6 rounded-xl bg-[#3C6E71]/10 flex items-center justify-center">
                <MapPin className="w-6 h-6 text-[#3C6E71]" />
              </div>
              <h3 className="text-2xl font-medium text-[#2C2C2C] mb-4">
                {t({ en: 'Eco-Friendly', id: 'Ramah Lingkungan' })}
              </h3>
              <p className="text-[#8B7D6B] leading-relaxed">
                {t({
                  en: 'We source materials from sustainably managed forests and use environmentally responsible production methods.',
                  id: 'Kami mendapatkan bahan dari hutan yang dikelola berkelanjutan dan menggunakan metode produksi yang bertanggung jawab terhadap lingkungan.'
                })}
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300">
              <div className="w-12 h-12 mb-6 rounded-xl bg-[#6B4E37]/10 flex items-center justify-center">
                <Users className="w-6 h-6 text-[#6B4E37]" />
              </div>
              <h3 className="text-2xl font-medium text-[#2C2C2C] mb-4">
                {t({ en: 'Ethical Trade', id: 'Perdagangan Etis' })}
              </h3>
              <p className="text-[#8B7D6B] leading-relaxed">
                {t({
                  en: 'We ensure fair wages and working conditions, supporting the livelihoods of over 150 artisan families.',
                  id: 'Kami memastikan upah dan kondisi kerja yang adil, mendukung mata pencaharian lebih dari 150 keluarga pengrajin.'
                })}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-sm font-medium text-[#A47551] uppercase tracking-wider">
              {t({ en: 'Our Journey', id: 'Perjalanan Kami' })}
            </span>
            <h2 className="text-4xl md:text-5xl font-light text-[#2C2C2C] mt-4">
              {t({ en: 'Milestones & Achievements', id: 'Pencapaian & Tonggak Sejarah' })}
            </h2>
          </div>

          <div className="space-y-8">
            {milestones.map((milestone, index) => (
              <div key={index} className="flex gap-6 group">
                <div className="flex-shrink-0 w-20 text-right">
                  <span className="text-2xl font-light text-[#A47551]">{milestone.year}</span>
                </div>
                <div className="flex-shrink-0 w-px bg-[#EBDDC2] relative">
                  <div className="absolute top-2 left-1/2 transform -translate-x-1/2 w-3 h-3 rounded-full bg-[#A47551] group-hover:scale-150 transition-transform duration-300" />
                </div>
                <div className="flex-1 pb-8">
                  <h3 className="text-xl font-medium text-[#2C2C2C] mb-2">{t(milestone.title)}</h3>
                  <p className="text-[#8B7D6B] leading-relaxed">{t(milestone.description)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
