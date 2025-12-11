import { lazy, Suspense } from "react";
import Hero from "./AboutUs/Hero";

// Lazy load below-the-fold components
const AboutUs = lazy(() => import("./Home/AboutUs"));
const MeetTheTeam = lazy(() => import("./Home/MeetTheTeam"));
const OurCoreValues = lazy(() => import("./AboutUs/OurCoreValues"));
const OurPartners = lazy(() => import("./AboutUs/OurPartners"));
const Footer = lazy(() => import("@/components/Footer"));

const AboutUsPage = () => {
  return (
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

        {/* Footer */}
        <Footer />
      </Suspense>
    </div>
  );
};

export default AboutUsPage;
