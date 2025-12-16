import React, { Suspense, useEffect } from "react";
import Hero from "./Unico/Hero";
import Description from "./Unico/Description";
import Plans from "./Unico/Plans";
import ThingsThatMatter from "./Unico/ThingsThatMatter";
import AmenitiesGallery from "./Unico/AmenitiesGallery";
import View360 from "./Unico/View360";
import Landmark from "./Unico/Landmark";
import GEOWrapper from "@/components/GEOWrapper";
import FAQSection from "@/components/geo/FAQSection";
import { 
  generateOrganizationSchema,
  generateProductSchema,
  generateApartmentComplexSchema,
  generateBreadcrumbSchema,
  generateFAQSchema
} from "@/utils/structured-data";
import { FAQ_DATA, PAGE_META } from "@/config/geo-config";

const Footer = React.lazy(() => import("@/components/Footer"));
const MouseFollower = React.lazy(() => import("@/components/ui/MouseFollower"));

const Unico = () => {
  // Update page title and meta description
  useEffect(() => {
    document.title = PAGE_META.unico.title;
    
    let metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
      metaDescription = document.createElement('meta');
      metaDescription.setAttribute('name', 'description');
      document.head.appendChild(metaDescription);
    }
    metaDescription.setAttribute('content', PAGE_META.unico.description);
    
    let metaKeywords = document.querySelector('meta[name="keywords"]');
    if (!metaKeywords) {
      metaKeywords = document.createElement('meta');
      metaKeywords.setAttribute('name', 'keywords');
      document.head.appendChild(metaKeywords);
    }
    metaKeywords.setAttribute('content', PAGE_META.unico.keywords);
  }, []);

  // Generate structured data
  const structuredData = [
    generateOrganizationSchema(),
    generateProductSchema('unico'),
    generateApartmentComplexSchema('unico'),
    generateBreadcrumbSchema([
      { name: "Home", url: "https://gaikwad.com/" },
      { name: "Projects", url: "https://gaikwad.com/projects" },
      { name: "Unico", url: "https://gaikwad.com/unico" }
    ]),
    generateFAQSchema('unico')
  ];

  return (
    <GEOWrapper structuredData={structuredData}>
      <div>
        <Suspense fallback={null}>
          <MouseFollower />
        </Suspense>
        <Hero />
        <Description />
        <Plans />
        <ThingsThatMatter />
        <AmenitiesGallery />
        <View360 />
        <Landmark />
        
        {/* FAQ Section - Optimized for AI */}
        <FAQSection 
          faqs={FAQ_DATA.unico}
          title="Frequently Asked Questions About Unico"
        />
        
        {/* Footer */}
        <Suspense fallback={<div>Loading...</div>}>
          <Footer />
        </Suspense>
      </div>
    </GEOWrapper>
  );
};

export default Unico;
