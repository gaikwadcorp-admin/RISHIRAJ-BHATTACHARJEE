import { lazy, Suspense } from "react";
import LiveCompletedProjects from "./Home/LiveCompletedProjects";
import Amenities from "./Home/Amenities";
import AboutUs from "./Home/AboutUs";
import Hero from "./Home/Hero";

// Lazy load below-the-fold components for better initial load performance
const MeetTheTeam = lazy(() => import("./Home/MeetTheTeam"));
const Reviews = lazy(() => import("./Home/Reviews"));
const InstagramHilight = lazy(() => import("./Home/InstagramHilight"));
const Blogs = lazy(() => import("@/components/Blogs"));
const Footer = lazy(() => import("@/components/Footer"));

const Home = () => {
  return (
    <div>
      {/* Hero */}
      <Hero/>

      {/* Live & Completed Projects */}
      <LiveCompletedProjects />

      {/* Amenities */}
      <Amenities />

      {/* About Us */}
      <AboutUs/>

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
  );
};

export default Home;
