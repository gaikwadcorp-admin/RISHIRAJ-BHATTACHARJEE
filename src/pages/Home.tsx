import { lazy, Suspense } from "react";
import LiveCompletedProjects from "./Home/LiveCompletedProjects";
import Amenities from "./Home/Amenities";
import AboutUs from "./Home/AboutUs";
import Hero from "./Home/Hero";
import GEOWrapper from "@/components/GEOWrapper";
import FAQSection from "@/components/geo/FAQSection";
import CompanySummary from "@/components/geo/CompanySummary";
import { 
  generateOrganizationSchema, 
  generateLocalBusinessSchema,
  generateFAQSchema,
  generateWebSiteSchema
} from "@/utils/structured-data";
import { FAQ_DATA, PAGE_META } from "@/config/geo-config";
import { useEffect } from "react";

// Lazy load below-the-fold components for better initial load performance
const MeetTheTeam = lazy(() => import("./Home/MeetTheTeam"));
const Reviews = lazy(() => import("./Home/Reviews"));
const InstagramHilight = lazy(() => import("./Home/InstagramHilight"));
const Blogs = lazy(() => import("@/components/Blogs"));
const Footer = lazy(() => import("@/components/Footer"));

const Home = () => {
  // Update page title and meta description for SEO/GEO
  useEffect(() => {
    document.title = PAGE_META.home.title;
    
    // Update or create meta description
    let metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
      metaDescription = document.createElement('meta');
      metaDescription.setAttribute('name', 'description');
      document.head.appendChild(metaDescription);
    }
    metaDescription.setAttribute('content', PAGE_META.home.description);
    
    // Update or create meta keywords
    let metaKeywords = document.querySelector('meta[name="keywords"]');
    if (!metaKeywords) {
      metaKeywords = document.createElement('meta');
      metaKeywords.setAttribute('name', 'keywords');
      document.head.appendChild(metaKeywords);
    }
    metaKeywords.setAttribute('content', PAGE_META.home.keywords);
  }, []);

  // Generate structured data for AI chatbots
  const structuredData = [
    generateOrganizationSchema(),
    generateLocalBusinessSchema(),
    generateFAQSchema('home'),
    generateWebSiteSchema()
  ];

  return (
    <GEOWrapper structuredData={structuredData}>
      <div>
        {/* Hero */}
        <Hero/>

        {/* Company Summary - Optimized for AI */}
        <CompanySummary showStatistics={true} />

        {/* Live & Completed Projects */}
        <LiveCompletedProjects />

        {/* Amenities */}
        <Amenities />

        {/* About Us */}
        <AboutUs/>

        {/* FAQ Section - Optimized for AI */}
        <FAQSection 
          faqs={FAQ_DATA.home}
          title="Frequently Asked Questions About Gaikwad Corp"
        />

        {/* Below-the-fold components - lazy loaded */}
        <Suspense fallback={<div className="min-h-[200px]" />}>
          {/* Meet The Team */}
          <MeetTheTeam/>

          {/* Reviews */}
          <Reviews/>

          {/* Instagram Highlight */}
          <InstagramHilight/>

          {/* Blogs */}
          <Blogs />

          {/* Footer */}
          <Footer />
        </Suspense>
      </div>
    </GEOWrapper>
  );
};

export default Home;
