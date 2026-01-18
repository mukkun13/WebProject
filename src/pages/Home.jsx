import React from 'react';
import { useNavigate } from 'react-router-dom';
import HeroSection from '../components/HeroSection';
import AboutSection from '../components/AboutSection';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';
import { useLanguage } from '../context/LanguageContext';
import { Button } from '../components/ui/Button';
import { ArrowRight, Download } from 'lucide-react';

const Home = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();

  const featuredProducts = products.filter(p => p.featured);

  const handleDownloadCatalog = () => {
    const link = document.createElement('a');
    link.href = '/test1.pdf';     // Pastikan file di public/test1.pdf 
    link.download = 'katalog.pdf';
    link.click();
  };

  return (
    <div className="min-h-screen">
      <HeroSection />
      <AboutSection />

      {/* Featured Products Section */}
      <section className="py-20 bg-gradient-to-br from-[#F5F2EB] to-[#FAF9F7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-sm font-medium text-[#A47551] uppercase tracking-wider">
              {t({ en: 'Our Collection', id: 'Koleksi Kami' })}
            </span>

            <h2 className="text-4xl md:text-5xl font-light text-[#2C2C2C] mt-4 mb-6">
              {t({ en: 'Featured Products', id: 'Produk Unggulan' })}
            </h2>

            <p className="text-lg text-[#6B4E37] max-w-2xl mx-auto">
              {t({
                en: 'Discover our handpicked selection of premium rattan furniture',
                id: 'Temukan pilihan furniture rotan premium pilihan kami'
              })}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {featuredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="text-center flex flex-col sm:flex-row gap-4 justify-center">
            {/* View All Products */}
            <Button
              size="lg"
              onClick={() => navigate('/products')}
              className="bg-[#A47551] hover:bg-[#8B6342] text-white px-8 py-6 text-base font-medium uppercase tracking-wide shadow-lg hover:shadow-xl transition-all duration-300 group"
            >
              {t({ en: 'View All Products', id: 'Lihat Semua Produk' })}
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>

            {/* Download Catalog */}
            <Button
              size="lg"
              variant="outline"
              onClick={handleDownloadCatalog}
              className="border-2 border-[#A47551] text-[#A47551] hover:bg-[#A47551] hover:text-white px-8 py-6 text-base font-medium uppercase flex items-center"
            >
              <Download className="mr-2 w-5 h-5" />
              {t({ en: 'Download Catalog', id: 'Unduh Katalog' })}
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
