import React, { Suspense } from "react";

const ThingsCarousel = React.lazy(
  () => import("@/components/unico/ThingsCarousel")
);

const thingsThatMatter = [
  {
    imgUrl: "/icons/kitchen.png",
    title: "Kitchen",
    description: (
      <>
        <p className="">Grand L-shaped engineered stone kitchen platform</p>
      </>
    ),
  },
  {
    imgUrl: "/icons/bedroom.png",
    title: "Bedroom",
    description: (
      <>
        <p>Walk-In Wardrobe</p>
        <p className="whitespace-nowrap">Ample Air-Light Ventilation</p>
      </>
    ),
  },
  {
    imgUrl: "/icons/bathroom.png",
    title: "Bathroom",
    description: (
      <>
        <p>Designer DADO Tiles</p>
        <p className="whitespace-nowrap">Premium CP & Sanitary ware</p>
      </>
    ),
  },
  {
    imgUrl: "/icons/balcony.png",
    title: "Balcony",
    description: (
      <>
        <p>Spacious by design, where big moments come alive.</p>
      </>
    ),
  },
  {
    imgUrl: "/icons/safety-and-security.png",
    title: "Safety & Security",
    description: "24 / 7 CCTV and 3-Tier Security Systems",
  },
];

const ThingsThatMatter = () => {
  return (
    <>
      <div className="bg-[#E74238] text-white relative">
        <div className="absolute inset-0 bg-[url('/gray-pattern.png')] bg-[length:1500px_900px] bg-repeat bg-bottom opacity-30"></div>
        <div className="relative z-10 flex flex-col items-center justify-center montserrat-regular px-[20px] py-12 gap-6">
        <h2 className="uppercase text-2xl font-medium text-center">
          Things That Matter
        </h2>
        <div className="w-full">
          {/* Carousel for screens below lg (up to 1023px) */}
          <div className="lg:hidden">
            <Suspense fallback={<div>Loading...</div>}>
              <ThingsCarousel items={thingsThatMatter} />
            </Suspense>
          </div>
          <div className="flex items-start justify-evenly gap-10 w-full">
            {thingsThatMatter.map((item) => (
              <div
                key={item.title}
                className="hidden lg:flex flex-col items-center justify-center gap-3 w-fit max-w-[150px]"
              >
                <img
                  src={item.imgUrl}
                  alt={item.title}
                  className="w-[50%] h-auto object-contain"
                  loading="lazy"
                />
                <h3 className="text-base font-medium">{item.title}</h3>
                <p className="text-xs text-center">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      </div>
    </>
  );
};

export default ThingsThatMatter;