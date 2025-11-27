import Footer from "@/components/Footer";
import Hero from "./AboutUs/Hero";
import OurCoreValues from "./AboutUs/OurCoreValues";
import AboutUs from "./Home/AboutUs";
import MeetTheTeam from "./Home/MeetTheTeam";
import OurPartners from "./AboutUs/OurPartners";
const AboutUsPage = () => {
  return (
    <div>
      {/* Hero */}
      <Hero />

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
    </div>
  );
};

export default AboutUsPage;
