import React, { useState } from 'react';
import { Calendar, Tag, ArrowRight } from 'lucide-react';
import { news } from '../data/news';
import { useLanguage } from '../context/LanguageContext';
import { Button } from '../components/ui/button';

const News = () => {
  const { t } = useLanguage();
  const [selectedNews, setSelectedNews] = useState(null);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString(t({ en: 'en-US', id: 'id-ID' }), {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="min-h-screen pt-20">
      {/* Header */}
      <section className="relative py-20 bg-gradient-to-br from-[#FAF9F7] via-[#F5F2EB] to-[#EBDDC2] overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-10 left-10 w-72 h-72 bg-[#A47551] rounded-full blur-3xl" />
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-sm font-medium text-[#A47551] uppercase tracking-wider">
            {t({ en: 'Latest Updates', id: 'Update Terbaru' })}
          </span>
          <h1 className="text-5xl md:text-6xl font-light text-[#2C2C2C] mt-4 mb-6">
            {t({ en: 'News & Stories', id: 'Berita & Cerita' })}
          </h1>
          <p className="text-lg text-[#6B4E37] max-w-2xl mx-auto">
            {t({
              en: 'Stay updated with our latest achievements, partnerships, and insights from the world of sustainable furniture.',
              id: 'Tetap update dengan pencapaian terbaru, kemitraan, dan wawasan kami dari dunia furniture berkelanjutan.'
            })}
          </p>
        </div>
      </section>

      {/* News Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {news.map((article) => (
              <article
                key={article.id}
                className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 cursor-pointer"
                onClick={() => setSelectedNews(article)}
              >
                {/* Image */}
                <div className="relative h-64 overflow-hidden bg-[#F5F2EB]">
                  <img
                    src={article.image}
                    alt={t(article.title)}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  {article.featured && (
                    <div className="absolute top-4 right-4 px-3 py-1 bg-[#A47551] text-white text-xs font-medium uppercase tracking-wide rounded-full">
                      {t({ en: 'Featured', id: 'Unggulan' })}
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-6 space-y-4">
                  {/* Meta */}
                  <div className="flex items-center gap-4 text-xs text-[#8B7D6B]">
                    <div className="flex items-center space-x-1">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{formatDate(article.date)}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Tag className="w-3.5 h-3.5" />
                      <span>{t(article.category)}</span>
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-medium text-[#2C2C2C] line-clamp-2 leading-snug">
                    {t(article.title)}
                  </h3>

                  {/* Excerpt */}
                  <p className="text-sm text-[#8B7D6B] line-clamp-3 leading-relaxed">
                    {t(article.excerpt)}
                  </p>

                  {/* Read More */}
                  <Button
                    variant="ghost"
                    className="text-[#A47551] hover:text-[#8B6342] p-0 h-auto font-medium group/btn"
                  >
                    {t({ en: 'Read More', id: 'Baca Selengkapnya' })}
                    <ArrowRight className="ml-2 w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* News Detail Modal */}
      {selectedNews && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
          onClick={() => setSelectedNews(null)}
        >
          <div
            className="relative bg-white rounded-2xl max-w-4xl w-full my-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/90 hover:bg-white flex items-center justify-center transition-colors z-10 shadow-lg"
              onClick={() => setSelectedNews(null)}
            >
              <span className="text-2xl text-[#2C2C2C]">×</span>
            </button>

            {/* Image */}
            <div className="relative h-96 overflow-hidden rounded-t-2xl bg-[#F5F2EB]">
              <img
                src={selectedNews.image}
                alt={t(selectedNews.title)}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Content */}
            <div className="p-8 space-y-6">
              {/* Meta */}
              <div className="flex items-center gap-4 text-sm text-[#8B7D6B]">
                <div className="flex items-center space-x-2">
                  <Calendar className="w-4 h-4" />
                  <span>{formatDate(selectedNews.date)}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Tag className="w-4 h-4" />
                  <span className="px-3 py-1 bg-[#EBDDC2]/50 rounded-full text-xs font-medium">
                    {t(selectedNews.category)}
                  </span>
                </div>
              </div>

              {/* Title */}
              <h2 className="text-3xl md:text-4xl font-light text-[#2C2C2C] leading-tight">
                {t(selectedNews.title)}
              </h2>

              {/* Full Content */}
              <div className="prose prose-lg max-w-none">
                <p className="text-[#6B4E37] leading-relaxed whitespace-pre-line">
                  {t(selectedNews.content)}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default News;
