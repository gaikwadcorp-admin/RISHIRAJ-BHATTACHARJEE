import React, { Suspense } from "react";
import Hero from "./Unico/Hero";
import Description from "./Unico/Description";
import Plans from "./Unico/Plans";
import ThingsThatMatter from "./Unico/ThingsThatMatter";
import AmenitiesGallery from "./Unico/AmenitiesGallery";
import Landmark from "./Unico/Landmark";

const Footer = React.lazy(() => import("@/components/Footer"));
const MouseFollower = React.lazy(() => import("@/components/ui/MouseFollower"));

const Unico = () => {
  return (
    <div>
      <Suspense fallback={null}>
        <MouseFollower />
      </Suspense>
      <Hero />
      <Description />
      <Plans />
      <ThingsThatMatter />
      <AmenitiesGallery />
      <Landmark />
      {/* Footer */}
      <Suspense fallback={<div>Loading...</div>}>
        <Footer />
      </Suspense>
    </div>
  );
};

export default Unico;
