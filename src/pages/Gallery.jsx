import React, { useState } from 'react';
import { X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const Gallery = () => {
  const { t } = useLanguage();
  const [selectedImage, setSelectedImage] = useState(null);

  const galleryImages = [
    {
      url: 'https://images.unsplash.com/photo-1615876234886-fd9a39fda97f?w=800',
      caption: { en: 'Artisan weaving traditional rattan', id: 'Pengrajin menganyam rotan tradisional' },
      category: 'production'
    },
    {
      url: 'https://images.unsplash.com/photo-1565183997392-2f5d118d7ded?w=800',
      caption: { en: 'Quality control and finishing', id: 'Kontrol kualitas dan finishing' },
      category: 'production'
    },
    {
      url: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800',
      caption: { en: 'Finished lounge chair display', id: 'Display kursi santai jadi' },
      category: 'products'
    },
    {
      url: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?w=800',
      caption: { en: 'Elegant dining room setup', id: 'Pengaturan ruang makan elegan' },
      category: 'products'
    },
    {
      url: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800',
      caption: { en: 'International furniture exhibition', id: 'Pameran furniture internasional' },
      category: 'exhibition'
    },
    {
      url: 'https://images.unsplash.com/photo-1528698827591-e19ccd7bc23d?w=800',
      caption: { en: 'Local artisan at work', id: 'Pengrajin lokal sedang bekerja' },
      category: 'production'
    },
    {
      url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800',
      caption: { en: 'Container loading for export', id: 'Pemuatan kontainer untuk ekspor' },
      category: 'export'
    },
    {
      url: 'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=800',
      caption: { en: 'Pendant lamp collection', id: 'Koleksi lampu gantung' },
      category: 'products'
    },
    {
      url: 'https://images.unsplash.com/photo-1551298370-9d3d53740c72?w=800',
      caption: { en: 'Modern coffee table styling', id: 'Styling meja kopi modern' },
      category: 'products'
    },
    {
      url: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=800',
      caption: { en: 'Workshop and production facility', id: 'Workshop dan fasilitas produksi' },
      category: 'production'
    },
    {
      url: 'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=800',
      caption: { en: 'Beautiful coastal living space', id: 'Ruang hidup coastal yang indah' },
      category: 'products'
    },
    {
      url: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=800',
      caption: { en: 'International business meeting', id: 'Pertemuan bisnis internasional' },
      category: 'exhibition'
    }
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Header */}
      <section className="relative py-20 bg-gradient-to-br from-[#FAF9F7] via-[#F5F2EB] to-[#EBDDC2] overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-10 left-10 w-72 h-72 bg-[#A47551] rounded-full blur-3xl" />
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-sm font-medium text-[#A47551] uppercase tracking-wider">
            {t({ en: 'Visual Journey', id: 'Perjalanan Visual' })}
          </span>
          <h1 className="text-5xl md:text-6xl font-light text-[#2C2C2C] mt-4 mb-6">
            {t({ en: 'Gallery', id: 'Galeri' })}
          </h1>
          <p className="text-lg text-[#6B4E37] max-w-2xl mx-auto">
            {t({
              en: 'Crafted in Lombok, shipped to the world. Explore our production process, artisans at work, and beautiful finished products.',
              id: 'Dibuat di Lombok, dikirim ke seluruh dunia. Jelajahi proses produksi, pengrajin sedang bekerja, dan produk jadi yang indah.'
            })}
          </p>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryImages.map((image, index) => (
              <div
                key={index}
                className="group relative aspect-square overflow-hidden rounded-2xl cursor-pointer bg-[#F5F2EB]"
                onClick={() => setSelectedImage(image)}
              >
                <img
                  src={image.url}
                  alt={t(image.caption)}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <p className="text-white text-sm font-medium">{t(image.caption)}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
            onClick={() => setSelectedImage(null)}
          >
            <X className="w-6 h-6 text-white" />
          </button>
          <div className="max-w-5xl w-full">
            <img
              src={selectedImage.url}
              alt={t(selectedImage.caption)}
              className="w-full h-auto rounded-lg"
            />
            <p className="text-white text-center mt-4 text-lg">{t(selectedImage.caption)}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Gallery;
