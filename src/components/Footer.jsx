import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Facebook, Instagram, Linkedin } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const Footer = () => {
  const { t } = useLanguage();

  const quickLinks = [
    { path: '/about', label: { en: 'About Us', id: 'Tentang Kami' } },
    { path: '/products', label: { en: 'Products', id: 'Produk' } },
    { path: '/gallery', label: { en: 'Gallery', id: 'Galeri' } },
    { path: '/teams', label: { en: 'Our Team', id: 'Tim Kami' } },
    { path: '/news', label: { en: 'News', id: 'Berita' } },
    { path: '/contact', label: { en: 'Contact', id: 'Kontak' } }
  ];

  const contactInfo = [
    {
      icon: MapPin,
      text: { en: 'Jl. Raya Senggigi No. 88, Lombok, Indonesia', id: 'Jl. Raya Senggigi No. 88, Lombok, Indonesia' }
    },
    {
      icon: Mail,
      text: { en: 'evoexport8@gmail.com', id: 'evoexport8@gmail.com' },
      link: 'mailto:evoexport8@gmail.com'
    },
    {
      icon: Phone,
      text: { en: '+62 812-3456-7890', id: '+62 812-3456-7890' },
      link: 'tel:+6281234567890'
    }
  ];

  return (
        <footer className="bg-gradient-to-br from-[#2C2C2C] to-[#3C3C3C] text-[#FAF9F7]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-left">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">

              {/* Brand Section */}
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#A47551] to-[#6B4E37] flex items-center justify-center">
                    <span className="text-white font-serif text-xl">E</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-serif text-white">Evorattan</h3>
                    <p className="text-xs text-[#C4B5A0] tracking-wide uppercase">Fashion Brand</p>
                  </div>
                </div>

                <p className="text-sm text-[#D4C4B0] leading-relaxed">
                  {t({
                    en: 'Bringing the warmth of Lombok\'s handcrafted rattan to the world.',
                    id: 'Membawa kehangatan rotan buatan tangan Lombok ke seluruh dunia.'
                  })}
                </p>

                <div className="flex space-x-3 pt-2">
                  <a className="w-9 h-9 rounded-full bg-[#3C6E71]/20 hover:bg-[#3C6E71] flex items-center justify-center transition-all duration-300 hover:scale-110">
                    <Facebook className="w-4 h-4" />
                  </a>
                  <a className="w-9 h-9 rounded-full bg-[#3C6E71]/20 hover:bg-[#3C6E71] flex items-center justify-center transition-all duration-300 hover:scale-110">
                    <Instagram className="w-4 h-4" />
                  </a>
                  <a className="w-9 h-9 rounded-full bg-[#3C6E71]/20 hover:bg-[#3C6E71] flex items-center justify-center transition-all duration-300 hover:scale-110">
                    <Linkedin className="w-4 h-4" />
                  </a>
                </div>
              </div>

              {/* Quick Links */}
              <div>
                <h4 className="text-sm font-medium uppercase tracking-wider text-[#C4B5A0] mb-4">
                  {t({ en: 'Quick Links', id: 'Tautan Cepat' })}
                </h4>
                <ul className="space-y-3">
                  {quickLinks.map((link) => (
                    <li key={link.path}>
                      <Link
                        to={link.path}
                        className="text-sm text-[#D4C4B0] hover:text-[#A47551] transition-colors duration-300 inline-flex items-center group"
                      >
                        <span className="w-0 group-hover:w-2 h-px bg-[#A47551] transition-all duration-300 mr-0 group-hover:mr-2" />
                        {t(link.label)}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Contact Info */}
              <div>
                <h4 className="text-sm font-medium uppercase tracking-wider text-[#C4B5A0] mb-4">
                  {t({ en: 'Contact Us', id: 'Hubungi Kami' })}
                </h4>
                <ul className="space-y-3">
                  {contactInfo.map((item, idx) => {
                    const Icon = item.icon;
                    const content = (
                      <>
                        <Icon className="w-4 h-4 text-[#A47551]" />
                        <span className="text-sm text-[#D4C4B0]">{t(item.text)}</span>
                      </>
                    );
                    return (
                      <li key={idx} className="flex items-start space-x-3">
                        {item.link ? (
                          <a href={item.link} className="flex items-start space-x-3 hover:text-[#A47551] transition-colors duration-300">
                            {content}
                          </a>
                        ) : (
                          <div className="flex items-start space-x-3">{content}</div>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>

              {/* Certifications */}
              <div>
                <h4 className="text-sm font-medium uppercase tracking-wider text-[#C4B5A0] mb-4">
                  {t({ en: 'Certifications', id: 'Sertifikasi' })}
                </h4>
                <div className="space-y-3 text-left">
                  <div className="inline-flex items-center px-4 py-2 bg-[#3C6E71]/20 rounded-lg border border-[#3C6E71]/30">
                    <span className="text-xs font-medium text-[#C4B5A0] uppercase tracking-wide">SVLK</span>
                  </div>
                  <div className="inline-flex items-center px-4 py-2 bg-[#3C6E71]/20 rounded-lg border border-[#3C6E71]/30 ml-2">
                    <span className="text-xs font-medium text-[#C4B5A0] uppercase tracking-wide">Eco Friendly</span>
                  </div>
                  <p className="text-xs text-[#8B7D6B] mt-4 leading-relaxed">
                    {t({
                      en: 'Certified sustainable sourcing and eco-friendly production practices.',
                      id: 'Sertifikasi sumber berkelanjutan dan praktik produksi ramah lingkungan.'
                    })}
                  </p>
                </div>
              </div>
            </div>

            {/* Bottom Bar */}
            <div className="mt-12 pt-8 border-t border-[#4C4C4C]">
                <div className="flex flex-col md:flex-row justify-center items-center text-center space-y-4 md:space-y-0">
                  <p className="text-sm text-[#8B7D6B]">
                    © {new Date().getFullYear()} Evorattan. {t({ en: 'All rights reserved.', id: 'Hak cipta dilindungi.' })}
                  </p>

                  <p className="text-xs text-[#8B7D6B] italic md:ml-6">
                    {t({
                      en: "We're ready to bring Lombok's craftsmanship to your market.",
                      id: 'Kami siap menghadirkan keindahan rotan Lombok ke pasar Anda.'
                    })}
                  </p>
                </div>
              </div>

          </div>
      </footer>

  );
};

export default Footer;
