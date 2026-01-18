import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Leaf, Award } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { Button } from "./ui/Button";


const HeroSection = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#FAF9F7] via-[#F5F2EB] to-[#EBDDC2]">
      {/* Decorative Elements */}
      <div className="absolute inset-`0 opacity-5">
        <div className="absolute top-20 left-10 w-64 h-64 bg-[#A47551] rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#3C6E71] rounded-full blur-3xl" />
      </div>

      {/* Grid Pattern */}
      <div className="absolute inset-0 opacity-[0.02]" style={{ backgroundImage: 'linear-gradient(#2C2C2C 1px, transparent 1px), linear-gradient(90deg, #2C2C2C 1px, transparent 1px)', backgroundSize: '50px 50px' }} />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
        <div className="text-center space-y-8 max-w-4xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center space-x-2 px-4 py-2 bg-white/60 backdrop-blur-sm rounded-full border border-[#C4B5A0]/30 shadow-sm">
            <Leaf className="w-4 h-4 text-[#3C6E71]" />
            <span className="text-xs font-medium text-[#2C2C2C] uppercase tracking-wide">
              {t({ en: 'Sustainable • Handmade • Premium', id: 'Berkelanjutan • Buatan Tangan • Premium' })}
            </span>
          </div>
          {/* Main Heading */}
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-light text-[#2C2C2C] leading-tight text-left">
            {t({
              en: (
                <>
                  Global trade innovation and sustainable export growth for Indonesian Rattan Furniture products. Crafting Sustainable Rattan Furniture for Global Markets | Handcrafted, Eco-Friendly, Export Quality.
                </>
              ),
              id: (
                <>
                  Inovasi Perdagangan Global dan Pertumbuhan Ekspor Berkelanjutan untuk Produk Furnitur Rotan Indonesia. Membuat Furnitur Rotan Berkelanjutan untuk Pasar Global │ Buatan Tangan, Ramah Lingkungan, Kualitas Ekspor.
                </>
              )
            })}
          </h1>

          {/* Subheading */}
          <p className="text-lg sm:text-xl text-[#6B4E37] max-w-1xl mx-auto leading-relaxed text-left">
            {t({
              en: 'vorattan is a trusted manufacturer and exporter of premium rattan furniture based in Lombok, Indonesia. Operating under CV. Mutiara Nusa, we bring Indonesia’s finest natural craftsmanship to the global market with sustainable, export-ready production.',
              id: 'Evorattan adalah produsen dan eksportir furnitur rotan premium dari Lombok, Indonesia. Beroperasi di bawah CV. Mutiara Nusa, kami menghadirkan kerajinan alami terbaik Indonesia ke pasar global melalui produksi yang berkelanjutan dan siap ekspor.'
            })}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Button
              size="lg"
              onClick={() => navigate('/products')}
              className="bg-[#A47551] hover:bg-[#8B6342] text-white px-8 py-6 text-base font-medium uppercase tracking-wide shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 group"
            >
              {t({ en: 'Explore Products', id: 'Jelajahi Produk' })}
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => navigate('/contact')}
              className="border-2 border-[#A47551] text-[#A47551] hover:bg-[#A47551] hover:text-white px-8 py-6 text-base font-medium uppercase tracking-wide transition-all duration-300 hover:scale-105"
            >
              {t({ en: 'Contact Us', id: 'Hubungi Kami' })}
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-12 max-w-3xl mx-auto">
            <div className="text-center space-y-1">
              <div className="text-3xl sm:text-4xl font-light text-[#A47551]">40+</div>
              <div className="text-xs sm:text-sm text-[#8B7D6B] uppercase tracking-wide">
                {t({ en: 'Countries', id: 'Negara' })}
              </div>
            </div>
            <div className="text-center space-y-1">
              <div className="text-3xl sm:text-4xl font-light text-[#A47551]">9+</div>
              <div className="text-xs sm:text-sm text-[#8B7D6B] uppercase tracking-wide">
                {t({ en: 'Years', id: 'Tahun' })}
              </div>
            </div>
            <div className="text-center space-y-1">
              <div className="text-3xl sm:text-4xl font-light text-[#A47551]">150+</div>
              <div className="text-xs sm:text-sm text-[#8B7D6B] uppercase tracking-wide">
                {t({ en: 'Artisans', id: 'Pengrajin' })}
              </div>
            </div>
            <div className="text-center space-y-1">
              <div className="flex items-center justify-center">
                <Award className="w-8 h-8 sm:w-10 sm:h-10 text-[#3C6E71]" />
              </div>
              <div className="text-xs sm:text-sm text-[#8B7D6B] uppercase tracking-wide">
                {t({ en: 'SVLK Certified', id: 'Sertifikasi SVLK' })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-[#A47551] rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-2 bg-[#A47551] rounded-full" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
