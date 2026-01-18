import React from 'react';
import { Leaf, Users, Award, TrendingUp } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const AboutSection = () => {
  const { t } = useLanguage();

  const values = [
    {
      icon: Leaf,
      title: { en: 'Eco-Friendly', id: 'Ramah Lingkungan' },
      description: { en: 'Sustainable sourcing and environmentally responsible production', id: 'Sumber berkelanjutan dan produksi bertanggung jawab lingkungan' }
    },
    {
      icon: Users,
      title: { en: 'Handmade', id: 'Buatan Tangan' },
      description: { en: 'Crafted by skilled artisans preserving traditional techniques', id: 'Dibuat oleh pengrajin terampil yang melestarikan teknik tradisional' }
    },
    {
      icon: Award,
      title: { en: 'Ethical Trade', id: 'Perdagangan Etis' },
      description: { en: 'Fair wages and sustainable livelihoods for local communities', id: 'Upah adil dan mata pencaharian berkelanjutan untuk komunitas lokal' }
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-sm font-medium text-[#A47551] uppercase tracking-wider">
            {t({ en: 'About Evorattan', id: 'Tentang Evorattan' })}
          </span>
          <h2 className="text-4xl md:text-5xl font-light text-[#2C2C2C] mt-4 mb-6">
            {t({
              en: 'Connecting Tropical Artistry with Global Living',
              id: 'Memadukan Seni Tropis dengan Gaya Hidup Global'
            })}
          </h2>
          <p className="text-lg text-[#6B4E37] leading-relaxed">
            {t({
              en: 'Evorattan is a sustainable rattan export company based in Lombok, Indonesia. We craft natural furniture and decor that connect tropical artistry with global living spaces.',
              id: 'Evorattan adalah perusahaan ekspor rotan berkelanjutan asal Lombok, Indonesia. Kami menghadirkan furnitur dan dekorasi alami yang memadukan seni tropis dengan gaya hidup modern dunia.'
            })}
          </p>
        </div>

        {/* Values Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {values.map((value, index) => {
            const Icon = value.icon;
            return (
              <div
                key={index}
                className="group text-center p-8 rounded-2xl bg-gradient-to-br from-[#FAF9F7] to-[#F5F2EB] hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
              >
                <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-[#A47551] to-[#6B4E37] flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-medium text-[#2C2C2C] mb-3">{t(value.title)}</h3>
                <p className="text-sm text-[#8B7D6B] leading-relaxed">{t(value.description)}</p>
              </div>
            );
          })}
        </div>

        {/* Mission & Vision */}
        <div className="grid md:grid-cols-2 gap-12">
          {/* Vision */}
          <div className="space-y-4">
            <div className="inline-flex items-center space-x-2 px-4 py-2 bg-[#A47551]/10 rounded-lg">
              <TrendingUp className="w-5 h-5 text-[#A47551]" />
              <span className="text-sm font-medium text-[#A47551] uppercase tracking-wide">
                {t({ en: 'Our Vision', id: 'Visi Kami' })}
              </span>
            </div>
            <h3 className="text-2xl font-light text-[#2C2C2C]">
              {t({
                en: 'Leading the Global Sustainable Furniture Movement',
                id: 'Memimpin Gerakan Furniture Berkelanjutan Global'
              })}
            </h3>
            <p className="text-[#6B4E37] leading-relaxed">
              {t({
                en: 'To become a globally recognized and trusted exporter of rattan Furniture products, and the preferred choice of international buyers.',
                id: 'Menjadi eksportir produk furnitur rotan yang diakui secara global dan dipercaya, serta pilihan utama bagi pembeli internasional.'
              })}
            </p>
          </div>

          {/* Mission */}
          <div className="space-y-4">
            <div className="inline-flex items-center space-x-2 px-4 py-2 bg-[#3C6E71]/10 rounded-lg">
              <Award className="w-5 h-5 text-[#3C6E71]" />
              <span className="text-sm font-medium text-[#3C6E71] uppercase tracking-wide">
                {t({ en: 'Our Mission', id: 'Misi Kami' })}
              </span>
            </div>
            <h3 className="text-2xl font-light text-[#2C2C2C]">
              {t({
                en: 'Empowering Communities Through Craftsmanship',
                id: 'Memberdayakan Komunitas Melalui Kerajinan'
              })}
            </h3>
            <p className="text-[#6B4E37] leading-relaxed">
              {t({
                en: 'Evorattan focuses on providing high-quality rattan furniture that meets international standards, supported by a precise, efficient, and sustainable production process. With professional and transparent services, we continue to strengthen trust and foster long-term partnerships with buyers from various countries.',
                id: 'Evorattan berfokus menyediakan furnitur rotan berkualitas tinggi sesuai standar internasional, didukung proses produksi yang presisi, efisien, dan berkelanjutan. Dengan layanan profesional dan transparan, kami terus memperkuat kepercayaan serta membina kemitraan jangka panjang dengan pembeli dari berbagai negara.'
              })}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
