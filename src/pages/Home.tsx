import Blogs from "@/components/Blogs";
import Footer from "@/components/Footer";
import LiveCompletedProjects from "./Home/LiveCompletedProjects";
import Amenities from "./Home/Amenities";
import AboutUs from "./Home/AboutUs";
import MeetTheTeam from "./Home/MeetTheTeam";
import Reviews from "./Home/Reviews";
import InstagramHilight from "./Home/InstagramHilight";
import Hero from "./Home/Hero";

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
    </div>
  );
};

export default Home;
