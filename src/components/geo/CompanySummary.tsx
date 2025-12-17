
import { COMPANY_INFO } from '../../config/geo-config';
import { Award } from 'lucide-react';

interface CompanySummaryProps {
  className?: string;
  showStatistics?: boolean;
}

export const CompanySummary: React.FC<CompanySummaryProps> = ({
  className = "",
  showStatistics = true
}) => {
  return (
    <section
      className={`relative py-20 bg-gradient-to-br from-gray-50 via-white to-gray-50 overflow-hidden ${className}`}
      itemScope
      itemType="https://schema.org/Organization"
    >
      {/* Decorative Background Pattern */}
      <div className="absolute inset-0 bg-[url('/red-pattern.png')] bg-[length:1300px_750px] bg-repeat bg-bottom opacity-30" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Company Overview - Glassmorphic Card */}
        <div className="max-w-7xl mx-auto mb-16">
          <div className="relative border border-white/20 backdrop-blur-xl shadow-2xl bg-gradient-to-br from-white/80 to-white/60 rounded-3xl p-8 md:p-12 transition-all duration-500 hover:shadow-3xl hover:scale-[1.01]">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-center bg-gradient-to-r from-[#E64237] to-[#CE3631] bg-clip-text text-transparent montserrat-bold" itemProp="name">
              {COMPANY_INFO.name}
            </h2>
            <p
              className="text-lg text-gray-700 leading-relaxed text-center montserrat-regular"
              itemProp="description"
            >
              {COMPANY_INFO.description}
            </p>
            <br />
            <p
              className="text-lg text-gray-700 leading-relaxed text-center montserrat-regular"
              itemProp="description"
            >
              {COMPANY_INFO.description2}
            </p>

            {/* Hidden metadata for AI */}
            <meta itemProp="url" content={COMPANY_INFO.website} />
            <meta itemProp="email" content={COMPANY_INFO.contact.email} />
            <meta itemProp="telephone" content={COMPANY_INFO.contact.phone} />
            <meta itemProp="foundingDate" content={COMPANY_INFO.foundingYear} />
          </div>
        </div>

        {/* Statistics - Premium Badges */}
        {showStatistics && (
          <div className="flex flex-wrap justify-center gap-6 max-w-4xl mx-auto mb-16">
            <div className="flex flex-col items-center px-8 py-6 bg-[white] text-[#E64237] rounded-2xl font-semibold shadow-lg transition-all duration-300 hover:shadow-2xl hover:scale-105 montserrat-semibold min-w-[200px]">
              <div className="text-4xl md:text-5xl font-bold mb-2 montserrat-bold">
                {COMPANY_INFO.statistics.squareFeetConstructed}
              </div>
              <div className="text-base md:text-lg montserrat-medium text-[#24343BCC]">
                Sq. Ft. Constructed
              </div>
            </div>

            <div className="flex flex-col items-center px-8 py-6 bg-[white] text-[#E64237] rounded-2xl font-semibold shadow-lg transition-all duration-300 hover:shadow-2xl hover:scale-105 montserrat-semibold min-w-[200px]">
              <div className="text-4xl md:text-5xl font-bold mb-2 montserrat-bold">
                {COMPANY_INFO.statistics.squareFeetUnderConstruction}
              </div>
              <div className="text-base md:text-lg montserrat-medium text-[#24343BCC]">
                Sq. Ft. Under Construction
              </div>
            </div>
          </div>
        )}

        {/* Core Values - Gradient Background Section */}
        <div className="relative mt-16 mb-16">
          <div className="absolute inset-0 bg-gradient-to-r from-[#E64237]/10 via-[#CE3631]/10 to-[#E64237]/10 rounded-3xl blur-3xl" />
          <div className="relative max-w-5xl mx-auto border border-white/30 backdrop-blur-lg bg-white/70 rounded-3xl p-8 md:p-12 shadow-xl">
            <h3 className="text-3xl md:text-4xl font-bold text-center mb-8 bg-gradient-to-r from-[#E64237] to-[#CE3631] bg-clip-text text-transparent montserrat-bold">
              Our Core Values
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
              {COMPANY_INFO.values.map((value, index) => (
                <div
                  key={index}
                  className="group relative text-center p-5 bg-gradient-to-br from-white to-gray-50 rounded-xl border border-gray-200 shadow-md transition-all duration-300 hover:shadow-xl hover:scale-105 hover:border-[#E64237]/40"
                  itemProp="knowsAbout"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-[#E64237]/0 to-[#CE3631]/0 group-hover:from-[#E64237]/10 group-hover:to-[#CE3631]/10 rounded-xl transition-all duration-300" />
                  <p className="relative font-semibold text-gray-800 montserrat-semibold">{value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Services - Modern List */}
        <div className="mt-16 max-w-4xl mx-auto">
          <h3 className="text-3xl md:text-4xl font-bold text-center mb-10 bg-gradient-to-r from-[#E64237] to-[#CE3631] bg-clip-text text-transparent montserrat-bold">
            Our Services
          </h3>
          <div className="grid md:grid-cols-2 gap-4">
            {COMPANY_INFO.services.map((service, index) => (
              <div
                key={index}
                className="group flex items-start p-4 bg-white rounded-xl border border-gray-100 shadow-sm transition-all duration-300 hover:shadow-lg hover:scale-[1.02] hover:border-[#E64237]/30"
                itemProp="makesOffer"
                itemScope
                itemType="https://schema.org/Offer"
              >
                <span className="inline-block w-2 h-2 bg-gradient-to-r from-[#E64237] to-[#CE3631] rounded-full mt-2 mr-4 flex-shrink-0 transition-transform duration-300 group-hover:scale-150" aria-hidden="true"></span>
                <span itemProp="itemOffered" itemScope itemType="https://schema.org/Service">
                  <span itemProp="name" className="text-gray-700 montserrat-medium group-hover:text-[#E64237] transition-colors duration-300">{service}</span>
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Certifications - Premium Badges */}
        {COMPANY_INFO.certifications.length > 0 && (
          <div className="mt-16 max-w-4xl mx-auto text-center">
            <h3 className="text-3xl md:text-4xl font-bold mb-8 bg-gradient-to-r from-[#E64237] to-[#CE3631] bg-clip-text text-transparent montserrat-bold">
              Certifications & Compliance
            </h3>
            <div className="flex flex-wrap justify-center gap-4">
              {COMPANY_INFO.certifications.map((cert, index) => (
                <span
                  key={index}
                  className="flex items-center px-6 py-3 bg-gradient-to-r from-green-50 to-emerald-50 text-green-800 rounded-full font-semibold border border-green-200 shadow-md transition-all duration-300 hover:shadow-xl hover:scale-105 hover:from-green-100 hover:to-emerald-100 montserrat-semibold"
                >
                  <Award className="w-5 h-5 mr-2" />
                  {cert}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default CompanySummary;
