/**
 * FAQ Section Component with GEO Optimization
 * 
 * Displays FAQ in an accessible accordion format with proper semantic HTML
 * for AI comprehension.
 */

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface FAQ {
  question: string;
  answer: string;
}

interface FAQSectionProps {
  faqs: FAQ[];
  title?: string;
  className?: string;
}

export const FAQSection: React.FC<FAQSectionProps> = ({
  faqs,
  title = "Frequently Asked Questions",
  className = ""
}) => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  if (!faqs || faqs.length === 0) {
    return null;
  }

  return (
    <section
      className={`relative py-20 bg-gradient-to-r from-[#24343BCC] to-[#17262A] overflow-hidden ${className}`}
      aria-labelledby="faq-heading"
    >
      {/* Decorative Background Pattern */}
      <div className="absolute inset-0 bg-[url('/gray-pattern.png')] bg-[length:1300px_750px] bg-repeat bg-bottom opacity-30" />

      <div className="container mx-auto px-4 relative z-10">
        <h2
          id="faq-heading"
          className="text-4xl md:text-5xl font-bold text-center mb-4 bg-gradient-to-r from-[#E64237] to-[#CE3631] bg-clip-text text-transparent montserrat-bold"
        >
          {title}
        </h2>
        <p className="text-center text-white mb-12 montserrat-regular max-w-2xl mx-auto">
          Find answers to common questions about our services and projects
        </p>

        <div className="max-w-4xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <article
              key={index}
              className="group relative border border-white/40 backdrop-blur-md bg-white/80 rounded-2xl overflow-hidden shadow-lg transition-all duration-500 hover:shadow-2xl hover:scale-[1.01]"
              itemScope
              itemType="https://schema.org/Question"
            >
              {/* Gradient Accent on Hover */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#E64237]/0 via-[#CE3631]/0 to-[#E64237]/0 group-hover:from-[#E64237]/5 group-hover:via-[#CE3631]/5 group-hover:to-[#E64237]/5 transition-all duration-500 pointer-events-none" />

              <button
                onClick={() => toggleFAQ(index)}
                className="relative w-full px-6 md:px-8 py-5 md:py-6 text-left flex justify-between items-center transition-all duration-300 hover:bg-white/50"
                aria-expanded={openIndex === index}
                aria-controls={`faq-answer-${index}`}
              >
                <h3
                  className="text-base md:text-lg font-semibold pr-4 text-gray-900 montserrat-semibold group-hover:text-[#E64237] transition-colors duration-300"
                  itemProp="name"
                >
                  {faq.question}
                </h3>
                <div className={`flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-br from-[#E64237] to-[#CE3631] flex items-center justify-center transition-all duration-500 ${openIndex === index ? 'rotate-180 scale-110' : 'group-hover:scale-110'
                  }`}>
                  <ChevronDown
                    className="w-5 h-5 text-white"
                    aria-hidden="true"
                  />
                </div>
              </button>

              <div
                className={`overflow-hidden transition-all duration-500 ease-in-out ${openIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                  }`}
              >
                <div
                  id={`faq-answer-${index}`}
                  className="relative px-6 md:px-8 py-5 md:py-6 bg-gradient-to-br from-gray-50/80 to-white/80 border-t border-gray-200/50"
                  itemScope
                  itemType="https://schema.org/Answer"
                  itemProp="acceptedAnswer"
                >
                  {/* Decorative Element */}
                  <div className="absolute top-0 left-8 w-1 h-full bg-gradient-to-b from-[#E64237] to-[#CE3631] opacity-30" />

                  <p
                    className="text-gray-700 leading-relaxed montserrat-regular pl-4"
                    itemProp="text"
                  >
                    {faq.answer}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom CTA Hint */}
        <div className="mt-12 text-center">
          <p className="text-white montserrat-regular">
            Still have questions?{' '}
            <a
              href="tel:+919129292626"
              className="text-[#E64237] font-semibold hover:text-[#CE3631] transition-colors duration-300 montserrat-semibold"
            >
              Contact us
            </a>
          </p>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
