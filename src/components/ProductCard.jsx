import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Ruler, Package } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { Button } from "./ui/Button";


const ProductCard = ({ product }) => {
  const navigate = useNavigate();
  const { t } = useLanguage();

  return (
    <div className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
      {/* Image Container */}
      <div className="relative h-80 overflow-hidden bg-[#F5F2EB]">
        <img
          src={product.image}
          alt={t(product.name)}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        {product.featured && (
          <div className="absolute top-4 right-4 px-3 py-1 bg-[#A47551] text-white text-xs font-medium uppercase tracking-wide rounded-full">
            {t({ en: 'Featured', id: 'Unggulan' })}
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      {/* Content */}
      <div className="p-6 space-y-4">
        {/* Category Badge */}
        <div className="inline-flex items-center px-3 py-1 bg-[#EBDDC2]/50 text-[#6B4E37] text-xs font-medium uppercase tracking-wide rounded-full">
          {product.category}
        </div>

        {/* Product Name */}
        <h3 className="text-xl font-medium text-[#2C2C2C] line-clamp-1">
          {t(product.name)}
        </h3>

        {/* Description */}
        <p className="text-sm text-[#8B7D6B] line-clamp-2 leading-relaxed">
          {t(product.description)}
        </p>

        {/* Specs */}
        <div className="space-y-2 pt-2">
          <div className="flex items-start space-x-2 text-xs text-[#6B4E37]">
            <Ruler className="w-4 h-4 mt-0.5 flex-shrink-0" />
            <span>{t(product.dimensions)}</span>
          </div>
          <div className="flex items-start space-x-2 text-xs text-[#6B4E37]">
            <Package className="w-4 h-4 mt-0.5 flex-shrink-0" />
            <span>{t(product.material)}</span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-3 pt-4">
          <Button
            className="flex-1 bg-[#A47551] hover:bg-[#8B6342] text-white transition-colors duration-300 group/btn"
            onClick={() => navigate('/contact', { state: { productName: t(product.name) } })}
          >
            {t({ en: 'Request Quote', id: 'Minta Penawaran' })}
            <ArrowRight className="ml-2 w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
