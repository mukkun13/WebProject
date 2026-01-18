import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Textarea } from '../components/ui/Textarea';
import { useToast } from '../hooks/use-toast';
import emailjs from '@emailjs/browser';

const Contact = () => {
  const { t } = useLanguage();
  const { toast } = useToast();
  const location = useLocation();
  const productName = location.state?.productName || '';

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    country: '',
    message: productName ? `I'm interested in: ${productName}\n\n` : ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

const handleSubmit = async (e) => {
  e.preventDefault();
  setIsSubmitting(true);

  try {
    // Panggil EmailJS API
    await emailjs.send(
      'service_ten91fk',
      'template_kwhmvkp',
      {
        name: formData.name,
        email: formData.email,
        country: formData.country,
        message: formData.message
      },
      'mlAjiLCyZqGC-YVgG' // Pastikan ini adalah Public Key yang BENAR
    );

    // Ini akan dijalankan HANYA JIKA emailjs.send() berhasil
    toast({
      title: t({ en: 'Message Sent!', id: 'Pesan Terkirim!' }),
      description: t({
        en: 'We have received your message and will respond soon.',
        id: 'Kami telah menerima pesan Anda dan akan segera merespons.'
      })
    });

    setFormData({
      name: '',
      email: '',
      country: '',
      message: ''
    });

  } catch (error) {
    // Ini menangani kegagalan EmailJS ATAU kesalahan JavaScript sinkron
    console.error("Email sending failed:", error); 
    toast({
      title: t({ en: 'Failed!', id: 'Gagal!' }),
      description: t({
        en: 'Something went wrong. Please check the console for details.',
        id: 'Terjadi kesalahan. Silakan periksa konsol untuk detail.'
      }),
      variant: 'destructive'
    });
  } finally {
    // BARIS INI SELALU HARUS DIJALANKAN, baik sukses maupun gagal
    setIsSubmitting(false); 
  }
};

  const contactInfo = [
    {
      icon: MapPin,
      title: { en: 'Visit Us', id: 'Kunjungi Kami' },
      content: { en: 'Jl. Raya Senggigi No. 88, Lombok, Indonesia', id: 'Jl. Raya Senggigi No. 88, Lombok, Indonesia' },
      link: 'https://maps.google.com'
    },
    {
      icon: Mail,
      title: { en: 'Email Us', id: 'Email Kami' },
      content: { en: 'Evoexport8@gmail.com', id: 'Evoexport8@gmail.com' },
      link: 'mailto:Evoexport8@gmail.com'
    },
    {
      icon: Phone,
      title: { en: 'Call Us', id: 'Hubungi Kami' },
      content: { en: '+62 812-3456-7890', id: '+62 812-3456-7890' },
      link: 'tel:+6281234567890'
    }
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Header */}
      <section className="relative py-20 bg-gradient-to-br from-[#FAF9F7] via-[#F5F2EB] to-[#EBDDC2] overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-10 right-10 w-72 h-72 bg-[#3C6E71] rounded-full blur-3xl" />
        </div>  
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-sm font-medium text-[#A47551] uppercase tracking-wider">
            {t({ en: 'Get In Touch', id: 'Hubungi Kami' })}
          </span>
          <h1 className="text-5xl md:text-6xl font-light text-[#2C2C2C] mt-4 mb-6">
            {t({ en: 'Contact Us', id: 'Kontak Kami' })}
          </h1>
          <p className="text-lg text-[#6B4E37] max-w-2xl mx-auto">
            {t({
              en: "We're ready to bring Lombok's craftsmanship to your market.",
              id: 'Kami siap menghadirkan keindahan rotan Lombok ke pasar Anda.'
            })}
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-12">
            {/* Contact Info */}
            <div className="lg:col-span-2 text-left space-y-8">
              <div>
                <h2 className="text-3xl font-light text-[#2C2C2C] mb-4">
                  {t({ en: 'Let\'s Connect', id: 'Mari Terhubung' })}
                </h2>
                <p className="text-[#8B7D6B] leading-relaxed">
                  {t({
                    en: 'Whether you\'re a retailer, designer, or individual buyer, we\'re here to help. Send us a message and we\'ll respond within 24 hours.',
                    id: 'Baik Anda retailer, desainer, atau pembeli individu, kami siap membantu. Kirimkan pesan dan kami akan merespons dalam 24 jam.'
                  })}
                </p>
              </div>

              {/* Contact Cards */}
              <div className="space-y-4">
                {contactInfo.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <a
                      key={index}
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-start space-x-4 p-6 rounded-xl bg-gradient-to-br from-[#FAF9F7] to-[#F5F2EB] hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group"
                    >
                      <div className="w-12 h-12 flex-shrink-0 rounded-xl bg-gradient-to-br from-[#A47551] to-[#6B4E37] flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="text-sm font-medium text-[#2C2C2C] uppercase tracking-wide mb-1">
                          {t(item.title)}
                        </h3>
                        <p className="text-sm text-[#6B4E37]">{t(item.content)}</p>
                      </div>
                    </a>
                  );
                })}
              </div>

              {/* Map Embed */}
              <div className="rounded-2xl overflow-hidden shadow-lg h-64">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126237.47447046924!2d116.04246!3d-8.561616!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dcdc08b58e1ab5b%3A0x3030bfbcaf77930!2sLombok%2C%20West%20Nusa%20Tenggara%2C%20Indonesia!5e0!3m2!1sen!2s!4v1234567890"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Evorattan Location"
                />
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-3">
              <div className="bg-gradient-to-br from-[#FAF9F7] to-[#F5F2EB] rounded-2xl p-8 shadow-lg">
                <h3 className="text-2xl font-light text-[#2C2C2C] mb-6">
                  {t({ en: 'Send Us a Message', id: 'Kirim Pesan' })}
                </h3>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-left font-medium text-[#2C2C2C] mb-2">
                      {t({ en: 'Name', id: 'Nama' })} *
                    </label>
                    <Input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder={t({ en: 'Your full name', id: 'Nama lengkap Anda' })}
                      className="bg-white border-[#EBDDC2] focus:border-[#A47551] focus:ring-[#A47551]"
                    />
                  </div>

                  <div>
                    <label className="block text-left font-medium text-[#2C2C2C] mb-2">
                      {t({ en: 'Email', id: 'Email' })} *
                    </label>
                    <Input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder={t({ en: 'your@email.com', id: 'email@anda.com' })}
                      className="bg-white border-[#EBDDC2] focus:border-[#A47551] focus:ring-[#A47551]"
                    />
                  </div>

                  <div>
                    <label className="block text-left font-medium text-[#2C2C2C] mb-2">
                      {t({ en: 'Country', id: 'Negara' })} *
                    </label>
                    <Input
                      type="text"
                      name="country"
                      value={formData.country}
                      onChange={handleChange}
                      required
                      placeholder={t({ en: 'Your country', id: 'Negara Anda' })}
                      className="bg-white border-[#EBDDC2] focus:border-[#A47551] focus:ring-[#A47551]"
                    />
                  </div>

                  <div>
                    <label className="block text-left font-medium text-[#2C2C2C] mb-2">
                      {t({ en: 'Message', id: 'Pesan' })} *
                    </label>
                    <Textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={6}
                      placeholder={t({
                        en: 'Tell us about your requirements, quantity, and any specific questions...',
                        id: 'Ceritakan kepada kami tentang kebutuhan, kuantitas, dan pertanyaan spesifik Anda...'
                      })}
                      className="bg-white border-[#EBDDC2] focus:border-[#A47551] focus:ring-[#A47551] resize-none"
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-[#A47551] hover:bg-[#8B6342] text-white py-6 text-base font-medium uppercase tracking-wide shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-50 group"
                  >
                    {isSubmitting ? (
                      t({ en: 'Sending...', id: 'Mengirim...' })
                    ) : (
                      <>
                        {t({ en: 'Send Message', id: 'Kirim Pesan' })}
                        <Send className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                      </>
                    )}
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
