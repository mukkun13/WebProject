import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Globe } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { Button } from "./ui/Button";
import logo from '../assets/logo.jpeg';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const { language, toggleLanguage, t } = useLanguage();

  const navLinks = [
    { path: '/', label: { en: 'Home', id: 'Beranda' } },
    { path: '/about', label: { en: 'About', id: 'Tentang' } },
    { path: '/products', label: { en: 'Products', id: 'Produk' } },
    { path: '/gallery', label: { en: 'Gallery', id: 'Galeri' } },
    { path: '/teams', label: { en: 'Teams', id: 'Tim' } },
    { path: '/news', label: { en: 'News', id: 'Berita' } },
    { path: '/contact', label: { en: 'Contact', id: 'Kontak' } }
  ];

  const isActive = (path) => location.pathname === path;

  // ⭐ Always scroll to top
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#FAF9F7]/95 backdrop-blur-md border-b border-[#EBDDC2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
         {/* Logo */}
          <Link 
            to="/" 
            onClick={scrollToTop}
            className="flex items-center space-x-3 group"
          >
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#A47551] to-[#6B4E37] flex items-center justify-center overflow-hidden transition-transform duration-300 group-hover:scale-110">
              <img
                src={logo}
                alt="Evorattan Logo"
                className="w-full h-full object-cover"
              />
            </div>

            <div>
              <h1 className="text-2xl font-serif text-[#2C2C2C] tracking-tight">
                EvoExspor
              </h1>
            </div>
          </Link>


          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={scrollToTop}
                className={`text-sm tracking-wide uppercase transition-all duration-300 relative ${
                  isActive(link.path)
                    ? 'text-[#A47551] font-medium'
                    : 'text-[#2C2C2C] hover:text-[#A47551]'
                }`}
              >
                {t(link.label)}
                {isActive(link.path) && (
                  <span className="absolute -bottom-2 left-0 right-0 h-0.5 bg-[#A47551] rounded-full" />
                )}
              </Link>
            ))}
          </div>

          {/* Language Toggle & Mobile Menu */}
          <div className="flex items-center space-x-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleLanguage}
              className="hidden sm:flex items-center space-x-2 text-[#2C2C2C] hover:text-[#A47551] hover:bg-[#EBDDC2]/50"
            >
              <Globe className="w-4 h-4" />
              <span className="text-sm font-medium uppercase">{language}</span>
            </Button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden p-2 rounded-lg hover:bg-[#EBDDC2]/50 transition-colors"
            >
              {isOpen ? <X className="w-6 h-6 text-[#2C2C2C]" /> : <Menu className="w-6 h-6 text-[#2C2C2C]" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`lg:hidden transition-all duration-300 overflow-hidden ${isOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="px-4 pt-2 pb-6 space-y-3 bg-[#FAF9F7] border-t border-[#EBDDC2]">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => {
                scrollToTop();
                setIsOpen(false);
              }}
              className={`block px-4 py-3 rounded-lg text-sm tracking-wide uppercase transition-all ${
                isActive(link.path)
                  ? 'bg-[#A47551] text-white'
                  : 'text-[#2C2C2C] hover:bg-[#EBDDC2]/50'
              }`}
            >
              {t(link.label)}
            </Link>
          ))}

          <button
            onClick={() => {
              toggleLanguage();
              setIsOpen(false);
            }}
            className="w-full flex items-center justify-center space-x-2 px-4 py-3 rounded-lg text-sm text-[#2C2C2C] hover:bg-[#EBDDC2]/50 transition-colors"
          >
            <Globe className="w-4 h-4" />
            <span className="font-medium uppercase">
              {language === 'en' ? 'Switch to ID' : 'Ganti ke EN'}
            </span>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
