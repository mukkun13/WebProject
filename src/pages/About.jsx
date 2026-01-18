import React from 'react';
import { MapPin, TrendingUp, Users, Award, Package, Globe } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const About = () => {
  const { t } = useLanguage();

  const stats = [
    {
      icon: Globe,
      value: '40+',
      label: { en: 'Export Countries', id: 'Negara Ekspor' }
    },
    {
      icon: Users,
      value: '150+',
      label: { en: 'Skilled Artisans', id: 'Pengrajin Terampil' }
    },
    {
      icon: Package,
      value: '9000 m²',
      label: { en: 'Production Area', id: 'Luas Produksi' }
    },
    {
      icon: TrendingUp,
      value: '9+',
      label: { en: 'Years Experience', id: 'Tahun Pengalaman' }
    }
  ];

  const milestones = [
    {
      year: '2015',
      title: { en: 'Founded in Lombok', id: 'Didirikan di Lombok' },
      description: { 
        en: 'CV. Mutiara Nusa was founded with a vision to bring Indonesian natural rattan craftsmanship to the global market.',
        id: 'CV. Mutiara Nusa didirikan dengan visi membawa kerajinan rotan alami Indonesia ke pasar global.'
      }
    },
    {
      year: '2016',
      title: { en: 'One-Roof Operation', id: 'Konsep Satu Atap' },
      description: { 
        en: 'Established a 9000 m² integrated facility combining showroom, marketing office, and factory.',
        id: 'Membangun fasilitas terpadu seluas 9000 m² yang menggabungkan showroom, kantor pemasaran, dan pabrik.'
      }
    },
    {
      year: '2019',
      title: { en: '20 Containers Production Capacity', id: 'Kapasitas Produksi 20 Kontainer' },
      description: { 
        en: 'Reached monthly production capacity of 20 containers and expanded export capability.',
        id: 'Mencapai kapasitas produksi 20 kontainer per bulan dan memperluas kemampuan ekspor.'
      }
    },
    {
      year: '2024',
      title: { en: 'Global Reach of 40+ Countries', id: 'Menjangkau Lebih dari 40 Negara' },
      description: { 
        en: 'Evorattan products have been exported to over 40 countries worldwide.',
        id: 'Produk Evorattan telah diekspor ke lebih dari 40 negara di seluruh dunia.'
      }
    }
  ];

  return (
    <div className="min-h-screen pt-20">

      {/* Hero Section */}
      <section
        className="relative py-24 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/WebProject/images/forest-bg.jpg')"
        }}
      >
        <div className="absolute inset-0 bg-black/40"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8  text-left">
          <h1 className="text-xl md:text-2xl font-light text-white">
            {t({
                en: 'Our Story.',
                id: 'Cerita Kami.'
            })}
            
            </h1>
          <br />
          <h2 className="text-3xl md:text-4xl font-light text-white text-left">
            {t({
           en: 'Crafting Excellence Since 2015',
           id: 'Menciptakan Keunggulan Sejak 2015'
           })}  
          </h2>
          <p className="text-lg text-white max-w-1xl mx-auto mt-6 leading-relaxed text-left">
            {t({
              en: 'Evorattan is a trusted manufacturer and exporter of premium rattan furniture based in Lombok, Indonesia. Operating under CV. Mutiara Nusa, we bring Indonesia’s finest natural craftsmanship to the global market with sustainable, export-ready production.',
              id: 'Evorattan adalah produsen dan eksportir furnitur rotan premium dari Lombok, Indonesia. Beroperasi di bawah CV. Mutiara Nusa, kami menghadirkan kerajinan alami terbaik Indonesia ke pasar global melalui produksi yang berkelanjutan dan siap ekspor.'
            })}
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-10 text-center px-6">
          {stats.map((s, index) => (
            <div key={index} className="transition-all">
              <s.icon className="mx-auto w-10 h-10 text-[#A47551]" />
              <h3 className="text-3xl font-light text-[#2C2C2C] mt-4">{s.value}</h3>
              <p className="text-[#8B7D6B] mt-1">{t(s.label)}</p>
            </div>
          ))}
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
            {/* Card 1 */}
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

            {/* Card 2 */}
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

            {/* Card 3 */}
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
                <div className="flex-1 pb-8 text-left">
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
