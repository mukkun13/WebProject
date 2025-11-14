import React from 'react';
import { Mail, MapPin } from 'lucide-react';
import { teams } from '../data/teams';
import { useLanguage } from '../context/LanguageContext';

const Teams = () => {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen pt-20">
      {/* Header */}
      <section className="relative py-20 bg-gradient-to-br from-[#FAF9F7] via-[#F5F2EB] to-[#EBDDC2] overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute bottom-10 right-10 w-72 h-72 bg-[#3C6E71] rounded-full blur-3xl" />
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-sm font-medium text-[#A47551] uppercase tracking-wider">
            {t({ en: 'Meet Our Team', id: 'Kenali Tim Kami' })}
          </span>
          <h1 className="text-5xl md:text-6xl font-light text-[#2C2C2C] mt-4 mb-6">
            {t({ en: 'The People Behind Evorattan', id: 'Orang-Orang di Balik Evorattan' })}
          </h1>
          <p className="text-lg text-[#6B4E37] max-w-2xl mx-auto">
            {t({
              en: 'Our dedicated team brings expertise from design to global logistics, ensuring excellence in every piece.',
              id: 'Tim kami yang berdedikasi membawa keahlian dari desain hingga logistik global, memastikan keunggulan di setiap produk.'
            })}
          </p>
        </div>
      </section>

      {/* Team Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {teams.map((member) => (
              <div
                key={member.id}
                className="group bg-gradient-to-br from-[#FAF9F7] to-[#F5F2EB] rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
              >
                {/* Image */}
                <div className="relative h-80 overflow-hidden bg-[#EBDDC2]">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                </div>

                {/* Content */}
                <div className="p-6 space-y-4">
                  <div>
                    <h3 className="text-2xl font-medium text-[#2C2C2C] mb-1">{member.name}</h3>
                    <p className="text-sm text-[#A47551] font-medium uppercase tracking-wide">
                      {t(member.position)}
                    </p>
                  </div>

                  <p className="text-sm text-[#8B7D6B] leading-relaxed">
                    {t(member.bio)}
                  </p>

                  <div className="pt-4 space-y-3 border-t border-[#EBDDC2]">
                    <div className="flex items-start space-x-2 text-xs text-[#6B4E37]">
                      <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0 text-[#3C6E71]" />
                      <span>{t(member.regions)}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Mail className="w-4 h-4 flex-shrink-0 text-[#3C6E71]" />
                      <a
                        href={`mailto:${member.email}`}
                        className="text-xs text-[#A47551] hover:underline"
                      >
                        {member.email}
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-[#F5F2EB] to-[#FAF9F7]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-light text-[#2C2C2C] mb-4">
            {t({ en: 'Join Our Growing Team', id: 'Bergabung dengan Tim Kami' })}
          </h2>
          <p className="text-lg text-[#6B4E37] mb-8">
            {t({
              en: 'We\'re always looking for talented individuals passionate about sustainable craftsmanship.',
              id: 'Kami selalu mencari individu berbakat yang passionate tentang kerajinan berkelanjutan.'
            })}
          </p>
          <a
            href="mailto:careers@evorattan.com"
            className="inline-flex items-center px-8 py-4 bg-[#A47551] hover:bg-[#8B6342] text-white text-sm font-medium uppercase tracking-wide rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
          >
            {t({ en: 'View Career Opportunities', id: 'Lihat Peluang Karir' })}
          </a>
        </div>
      </section>
    </div>
  );
};

export default Teams;
