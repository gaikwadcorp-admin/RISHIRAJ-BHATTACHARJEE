import ImageController from "@/components/ImageController";
import { useState } from "react";
import CompletedProjectsCarousel from "./components/CompletedProjectsCarousel";

const images = [
  "/UNICO Gallery Assets/unico-1.webp",
  "/UNICO Gallery Assets/unico-2.webp",
  "/UNICO Gallery Assets/105]_2] RAVET_View-07.webp",
  "/UNICO Gallery Assets/INT/INT-1.webp",
  "/UNICO Gallery Assets/INT/INT-4.webp",
  "/UNICO Gallery Assets/INT/INT-8.webp",
  "/UNICO Gallery Assets/INT/INT-7.webp",
  "/UNICO Gallery Assets/INT/INT-3.webp",
  "/UNICO Gallery Assets/INT/INT-2.webp",
];

const LiveCompletedProjects = () => {
  const [current, setCurrent] = useState(0);

  //Functions
  const handleBrochureAction = () => {
    // Download the PDF
    const downloadLink = document.createElement("a");
    downloadLink.href = "/pdfs/brochure.pdf";
    downloadLink.download = "Project-Brochure.pdf";
    document.body.appendChild(downloadLink);
    downloadLink.click();
    document.body.removeChild(downloadLink);

    // Open in new tab
    window.open("/pdfs/brochure.pdf", "_blank");
  };

  return (
    <div className="bg-gradient-to-r from-[#24343BCC] to-[#17262A] relative">
      <div className="absolute inset-0 bg-[url('/gray-pattern.png')] bg-[length:1300px_750px] bg-repeat bg-bottom opacity-10 " />
      <div className="py-6 2xl:py-12 px-6">
        <h2 className="text-white text-center text-xl sm:text-2xl font-medium">
          Live Projects
        </h2>
        {/* Glassmorphism card */}
        <div className="lg:flex lg:gap-7 xl:gap-10 border border-white/1 backdrop-blur-[50px] shadow-[0_16.54px_33.03px_rgba(0,0,0,0.1)] bg-gradient-to-r from-white/15 to-[#FFFFFF00] p-6 sm:p-10 md:p-12 lg:p-6 xl:px-18 2xl:px-32 rounded-3xl mx-auto max-w-7xl mt-6">
          {/* Images */}
          <div className="lg:w-[50%] flex flex-col items-center justify-center xl:gap-6 2xl:gap-8">
            <img
              src={images[current]}
              alt=""
              className="aspect-video w-full h-[220px] mb-4 sm:mb-0 lg:h-[60%] 2xl:h-[312px] object-cover rounded-xl"
            />
            <ImageController
              current={current}
              setCurrent={setCurrent}
              images={images}
            />
          </div>
          {/* Texts */}
          <div className="text-white flex flex-col justify-between gap-4 mt-5 sm:mt-0 sm:gap-6 lg:gap-3.5 2xl:gap-5">
            {/* 1st Heading */}
            <div className="flex items-center gap-6 md:gap-12">
              <h2 className="uppercase font-semibold text-lg md:text-xl lg:text-xl 2xl:text-2xl">
                Gaikwad Unico
              </h2>
              <h2 className="md:text-xl lg:text-base 2xl:text-xl">
                RERA No. P521 0008 0562
              </h2>
            </div>
            {/* 2nd Line */}
            <div className="flex items-center justify-between 2xl:justify-start 2xl:gap-18 font-extralight">
              <div className="flex items-center gap-2">
                <img
                  src="/icons/double-bed.png"
                  alt="icon-1"
                  className="size-6 md:size-8 lg:size-6"
                />
                <p className="md:text-xl lg:text-base md:font-medium">3BHK</p>
              </div>
              <div className="flex items-center gap-2">
                <img
                  src="/icons/bath-tub.png"
                  alt="icon-1"
                  className="size-6 md:size-8 lg:size-6"
                />
                <p className="md:text-xl lg:text-base md:font-medium">4BA</p>
              </div>
              <div className="flex items-center gap-2">
                <img
                  src="/icons/floorplan.png"
                  alt="icon-1"
                  className="size-5 md:size-8 lg:size-5"
                />
                <p className="md:text-xl lg:text-base md:font-medium">
                  970 - 1201 sqft
                </p>
              </div>
            </div>
            {/* 3rd Line */}
            <div>
              <p className="font-extralight text-sm md:text-lg lg:text-sm italic 2xl:tracking-wide">
                Introducing GAIKWAD UNICO — a towering 28-Storey landmark in
                Ravet where luxury isn't just a label, it's a lived experience.
                Designed exclusively as a 3BHK-only address, UNICO redefines
                what it means to come home — with expansive layouts ranging from
                970 to 1201 Sq.Ft, 4 bathrooms, and a rare Walk-In Wardrobe that
                adds a boutique touch to everyday living.
                <button className="hidden xl:block bg-white text-black font-medium px-5 py-2 rounded-xl mt-3 text-sm">
                  <a href="/unico">Read More</a>
                </button>
              </p>
            </div>
            {/* 4th Line */}
            <div className="flex items-center -mx-6 2xl:-mx-3 2xl:w-fit 2xl:gap-12">
              {/* Floors */}
              <div className="text-center border-r-1 w-full flex flex-col gap-2 2xl:pl-6 2xl:px-12">
                <h2 className="font-extralight tracking-wider text-sm md:text-xl lg:text-lg">
                  Floors
                </h2>
                <h2 className="text-lg md:text-xl lg:text-lg">28</h2>
              </div>
              {/* Units */}
              <div className="text-center w-full flex flex-col gap-2 2xl:px-2">
                <h2 className="font-extralight tracking-wider text-sm md:text-xl lg:text-lg">
                  Units
                </h2>
                <h2 className="text-lg md:text-xl lg:text-lg">112</h2>
              </div>
              {/* Booked */}
              {/* <div className="text-center w-full flex flex-col gap-2 2xl:px-6">
                  <h2 className="font-extralight tracking-wider text-sm md:text-xl lg:text-lg">
                    Booked
                  </h2>
                  <h2 className="text-lg md:text-xl lg:text-lg">80</h2>
                </div> */}
            </div>
            {/* Buttons */}
            <div className="flex flex-col gap-3 md:gap-5">
              <div className="flex flex-col items-center gap-3 sm:flex-row sm:items-center sm:justify-between lg:gap-3">
                <div className="flex items-center justify-between gap-3 w-full">
                  <button
                    onClick={() =>
                      window.open(
                        "https://maps.app.goo.gl/wSX1rfEum5JrCvHa9",
                        "_blank"
                      )
                    }
                    className="cursor-pointer w-full bg-white text-black px-3 sm:px-4 lg:pr-8 py-2 rounded-lg! flex items-center gap-2 text-[13px] sm:text-base text-nowrap md:text-lg lg:text-base"
                  >
                    <img
                      src="/icons/google-maps.png"
                      alt="google-map"
                      className="w-3 sm:w-4 md:w-5 lg:w-4"
                    />
                    Google Maps
                  </button>
                  <button
                    onClick={handleBrochureAction}
                    className="cursor-pointer bg-white text-black text-[13px] sm:text-base px-3 sm:px-4 py-2 md:text-lg lg:text-base text-nowrap rounded-lg! w-full"
                  >
                    Site Plan PDF
                  </button>
                </div>
                <button
                  onClick={handleBrochureAction}
                  className="cursor-pointer bg-white text-black text-[13px] sm:text-base px-3 sm:px-4 py-2 md:text-lg lg:text-base text-nowrap rounded-lg! self-start sm:self-auto w-full"
                >
                  Download Brochure
                </button>
              </div>
              <button className="bg-[#E64237] rounded-lg py-2 md:text-lg lg:text-base">
                <a href="/unico">Explore Now</a>
              </button>
            </div>
          </div>
        </div>

        {/* Completed Projects */}
        <CompletedProjectsCarousel />
      </div>
    </div>
  );
};

export default LiveCompletedProjects;
