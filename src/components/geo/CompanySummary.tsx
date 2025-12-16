/**
 * Company Summary Component for GEO
 * 
 * Displays comprehensive company information in a format
 * optimized for AI comprehension and citation.
 */

import { COMPANY_INFO } from '../../config/geo-config';
import { Building2, Award, Users, Calendar } from 'lucide-react';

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
      className={`py-16 ${className}`}
      itemScope
      itemType="https://schema.org/Organization"
    >
      <div className="container mx-auto px-4">
        {/* Company Overview */}
        <div className="max-w-4xl mx-auto text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-6" itemProp="name">
            {COMPANY_INFO.name}
          </h2>
          <p 
            className="text-lg text-gray-700 leading-relaxed"
            itemProp="description"
          >
            {COMPANY_INFO.description}
          </p>
          
          {/* Hidden metadata for AI */}
          <meta itemProp="url" content={COMPANY_INFO.website} />
          <meta itemProp="email" content={COMPANY_INFO.contact.email} />
          <meta itemProp="telephone" content={COMPANY_INFO.contact.phone} />
          <meta itemProp="foundingDate" content={COMPANY_INFO.foundingYear} />
        </div>

        {/* Statistics */}
        {showStatistics && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
            <div className="text-center p-6 bg-white rounded-lg shadow-md">
              <Building2 className="w-8 h-8 mx-auto mb-3 text-red-600" aria-hidden="true" />
              <div className="text-3xl font-bold text-gray-900 mb-2">
                {COMPANY_INFO.statistics.projectsCompleted}+
              </div>
              <div className="text-sm text-gray-600">
                Projects Completed
              </div>
            </div>

            <div className="text-center p-6 bg-white rounded-lg shadow-md">
              <Calendar className="w-8 h-8 mx-auto mb-3 text-red-600" aria-hidden="true" />
              <div className="text-3xl font-bold text-gray-900 mb-2">
                {COMPANY_INFO.statistics.yearsInBusiness}+
              </div>
              <div className="text-sm text-gray-600">
                Years of Excellence
              </div>
            </div>

            <div className="text-center p-6 bg-white rounded-lg shadow-md">
              <Users className="w-8 h-8 mx-auto mb-3 text-red-600" aria-hidden="true" />
              <div className="text-3xl font-bold text-gray-900 mb-2">
                {COMPANY_INFO.statistics.happyFamilies}+
              </div>
              <div className="text-sm text-gray-600">
                Happy Families
              </div>
            </div>

            <div className="text-center p-6 bg-white rounded-lg shadow-md">
              <Award className="w-8 h-8 mx-auto mb-3 text-red-600" aria-hidden="true" />
              <div className="text-3xl font-bold text-gray-900 mb-2">
                {COMPANY_INFO.statistics.squareFeetDeveloped}
              </div>
              <div className="text-sm text-gray-600">
                Sq.Ft. Developed
              </div>
            </div>
          </div>
        )}

        {/* Core Values */}
        <div className="mt-12 max-w-4xl mx-auto">
          <h3 className="text-2xl font-bold text-center mb-6">
            Our Core Values
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {COMPANY_INFO.values.map((value, index) => (
              <div 
                key={index}
                className="text-center p-4 bg-gray-50 rounded-lg"
                itemProp="knowsAbout"
              >
                <p className="font-semibold text-gray-800">{value}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Services */}
        <div className="mt-12 max-w-4xl mx-auto">
          <h3 className="text-2xl font-bold text-center mb-6">
            Our Services
          </h3>
          <ul className="space-y-3">
            {COMPANY_INFO.services.map((service, index) => (
              <li 
                key={index}
                className="flex items-start"
                itemProp="makesOffer"
                itemScope
                itemType="https://schema.org/Offer"
              >
                <span className="inline-block w-2 h-2 bg-red-600 rounded-full mt-2 mr-3 flex-shrink-0" aria-hidden="true"></span>
                <span itemProp="itemOffered" itemScope itemType="https://schema.org/Service">
                  <span itemProp="name" className="text-gray-700">{service}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Certifications */}
        {COMPANY_INFO.certifications.length > 0 && (
          <div className="mt-12 max-w-4xl mx-auto text-center">
            <h3 className="text-2xl font-bold mb-6">
              Certifications & Compliance
            </h3>
            <div className="flex flex-wrap justify-center gap-4">
              {COMPANY_INFO.certifications.map((cert, index) => (
                <span 
                  key={index}
                  className="px-4 py-2 bg-green-100 text-green-800 rounded-full font-semibold"
                >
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
