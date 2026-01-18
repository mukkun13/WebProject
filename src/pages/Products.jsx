import React, { useState } from 'react';
import { Download } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { products, categories } from '../data/products';
import { useLanguage } from '../context/LanguageContext';
import { Button } from '../components/ui/Button';

const Products = () => {
  const { t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredProducts = selectedCategory === 'all'
    ? products
    : products.filter(p => p.category === selectedCategory);

  const handleDownloadCatalog = () => {
    alert(t({
      en: 'PDF Catalog download will start shortly. This is a demo version.',
      id: 'Download Katalog PDF akan segera dimulai. Ini adalah versi demo.'
    }));
  };

  return (
    <div className="min-h-screen pt-20">
      {/* Header */}
      <section className="relative py-20 bg-gradient-to-br from-[#FAF9F7] via-[#F5F2EB] to-[#EBDDC2] overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-10 right-10 w-72 h-72 bg-[#A47551] rounded-full blur-3xl" />
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <span className="text-sm font-medium text-[#A47551] uppercase tracking-wider">
              {t({ en: 'Our Collection', id: 'Koleksi Kami' })}
            </span>
            <h1 className="text-5xl md:text-6xl font-light text-[#2C2C2C] mt-4 mb-6">
              {t({ en: 'Premium Rattan Furniture', id: 'Furniture Rotan Premium' })}
            </h1>
            <p className="text-lg text-[#6B4E37] leading-relaxed mb-8">
              {t({
                en: 'Explore our handcrafted collection of sustainable rattan furniture for modern living',
                id: 'Jelajahi koleksi furniture rotan buatan tangan berkelanjutan kami untuk kehidupan modern'
              })}
            </p>
            <Button
              onClick={handleDownloadCatalog}
              variant="outline"
              className="border-2 border-[#A47551] text-[#A47551] hover:bg-[#A47551] hover:text-white px-6 py-5 text-sm font-medium uppercase tracking-wide transition-all duration-300"
            >
              <Download className="mr-2 w-4 h-4" />
              {t({ en: 'Download Catalog (PDF)', id: 'Unduh Katalog (PDF)' })}
            </Button>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map(category => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-6 py-3 rounded-full text-sm font-medium uppercase tracking-wide transition-all duration-300 ${
                  selectedCategory === category.id
                    ? 'bg-[#A47551] text-white shadow-lg scale-105'
                    : 'bg-[#F5F2EB] text-[#6B4E37] hover:bg-[#EBDDC2]'
                }`}
              >
                {t(category.name)}
              </button>
            ))}
          </div>

          {/* Product Count */}
          <div className="text-center mb-8">
            <p className="text-sm text-[#8B7D6B]">
              {t({ en: 'Showing', id: 'Menampilkan' })} <span className="font-medium text-[#A47551]">{filteredProducts.length}</span> {t({ en: 'products', id: 'produk' })}
            </p>
          </div>

          {/* Products Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Products;
