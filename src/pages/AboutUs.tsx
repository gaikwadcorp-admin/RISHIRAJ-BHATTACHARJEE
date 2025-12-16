import { lazy, Suspense, useEffect } from "react";
import Hero from "./AboutUs/Hero";
import GEOWrapper from "@/components/GEOWrapper";
import FAQSection from "@/components/geo/FAQSection";
import { 
  generateOrganizationSchema,
  generateBreadcrumbSchema,
  generateFAQSchema
} from "@/utils/structured-data";
import { FAQ_DATA, PAGE_META } from "@/config/geo-config";

// Lazy load below-the-fold components
const AboutUs = lazy(() => import("./Home/AboutUs"));
const MeetTheTeam = lazy(() => import("./Home/MeetTheTeam"));
const OurCoreValues = lazy(() => import("./AboutUs/OurCoreValues"));
const OurPartners = lazy(() => import("./AboutUs/OurPartners"));
const Footer = lazy(() => import("@/components/Footer"));

const AboutUsPage = () => {
  // Update page title and meta description
  useEffect(() => {
    document.title = PAGE_META.aboutUs.title;
    
    let metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
      metaDescription = document.createElement('meta');
      metaDescription.setAttribute('name', 'description');
      document.head.appendChild(metaDescription);
    }
    metaDescription.setAttribute('content', PAGE_META.aboutUs.description);
    
    let metaKeywords = document.querySelector('meta[name="keywords"]');
    if (!metaKeywords) {
      metaKeywords = document.createElement('meta');
      metaKeywords.setAttribute('name', 'keywords');
      document.head.appendChild(metaKeywords);
    }
    metaKeywords.setAttribute('content', PAGE_META.aboutUs.keywords);
  }, []);

  // Generate structured data
  const structuredData = [
    generateOrganizationSchema(),
    generateBreadcrumbSchema([
      { name: "Home", url: "https://gaikwad.com/" },
      { name: "About Us", url: "https://gaikwad.com/about" }
    ]),
    generateFAQSchema('aboutUs')
  ];

  return (
    <GEOWrapper structuredData={structuredData}>
      <div>
        {/* Hero */}
        <Hero />

        {/* Below-the-fold components - lazy loaded */}
        <Suspense fallback={<div className="min-h-[200px]" />}>
          {/* About Us */}
          <AboutUs />

          {/* Meet The Team */}
          <MeetTheTeam />

          {/* Our Core Values */}
          <OurCoreValues />

          {/* Our partners */}
          <OurPartners />

          {/* FAQ Section - Optimized for AI */}
          <FAQSection 
            faqs={FAQ_DATA.aboutUs}
            title="Frequently Asked Questions About Our Company"
          />

          {/* Footer */}
          <Footer />
        </Suspense>
      </div>
    </GEOWrapper>
  );
};

export default AboutUsPage;
