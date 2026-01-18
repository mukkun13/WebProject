import React, { useState } from 'react';
import { X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import images from '../assets/images';


const Gallery = () => {
  const { t } = useLanguage();
  const [selectedImage, setSelectedImage] = useState(null);

  const galleryImages = [
    {
      url: images.chair,
      caption: { en: 'Artisan weaving traditional rattan', id: 'Pengrajin menganyam rotan tradisional' },
      category: 'production'
    },
    {
      url: images.chair1,
      caption: { en: 'Quality control and finishing', id: 'Kontrol kualitas dan finishing' },
      category: 'production'
    },
    {
      url: images.sofa,
      caption: { en: 'Finished lounge chair display', id: 'Display kursi santai jadi' },
      category: 'products'
    },
    {
      url: images.images2,
      caption: { en: 'Elegant dining room setup', id: 'Pengaturan ruang makan elegan' },
      category: 'products'
    },
    {
      url: images.images3,
      caption: { en: 'International furniture exhibition', id: 'Pameran furniture internasional' },
      category: 'exhibition'
    },
    {
      url: images.images4,
      caption: { en: 'Local artisan at work', id: 'Pengrajin lokal sedang bekerja' },
      category: 'production'
    },
    {
      url: images.images5,
      caption: { en: 'Container loading for export', id: 'Pemuatan kontainer untuk ekspor' },
      category: 'export'
    },
    {
      url: images.images6,
      caption: { en: 'Pendant lamp collection', id: 'Koleksi lampu gantung' },
      category: 'products'
    },
    {
      url: images.images1,
      caption: { en: 'Modern coffee table styling', id: 'Styling meja kopi modern' },
      category: 'products'
    },
    {
      url: images.images7,
      caption: { en: 'Workshop and production facility', id: 'Workshop dan fasilitas produksi' },
      category: 'production'
    },
    {
      url: images.images8,
      caption: { en: 'Beautiful coastal living space', id: 'Ruang hidup coastal yang indah' },
      category: 'products'
    },
    {
      url: images.images9,
      caption: { en: 'International business meeting', id: 'Pertemuan bisnis internasional' },
      category: 'exhibition'
    },
    {
      url: images.images3,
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

      <section className="py-16 bg-white">
  <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-4">
    <div className="columns-1 md:columns-2 lg:columns-3 gap-6">
      {galleryImages.map((image, index) => (
        <div
          key={index}
          className="mb-6 break-inside-avoid rounded-2xl bg-[#F5F2EB] overflow-hidden cursor-pointer"
          onClick={() => setSelectedImage(image)}
        >
          <img
            src={image.url}
            alt={t(image.caption)}
            className="w-full h-auto object-contain"
          />
        </div>
      ))}
    </div>
  </div>
</section>


      {/* Lightbox Modal */}
{selectedImage && (
  <div
    className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center"
    onClick={() => setSelectedImage(null)}
  >
    {/* Close Button */}
    <button
      className="absolute top-4 right-4 z-50 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
      onClick={(e) => {
        e.stopPropagation();
        setSelectedImage(null);
      }}
    >
      <X className="w-6 h-6 text-white" />
    </button>

    {/* CONTENT WRAPPER */}
    <div
      className="relative w-full max-w-6xl max-h-screen px-4 flex flex-col items-center"
      onClick={(e) => e.stopPropagation()}
    >
      {/* IMAGE */}
      <img
        src={selectedImage.url}
        alt={t(selectedImage.caption)}
        className="
          max-h-[85vh]
          w-auto
          object-contain
          rounded-xl
          shadow-2xl
        "
      />

      {/* CAPTION */}
      <p className="mt-4 text-center text-white text-lg max-w-3xl">
        {t(selectedImage.caption)}
      </p>
    </div>
  </div>
  )}
    </div>
  );
};

export default Gallery;
