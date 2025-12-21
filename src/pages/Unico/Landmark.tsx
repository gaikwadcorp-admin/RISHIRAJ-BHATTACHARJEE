import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { landmarkData } from "@/components/unico/data";
import React, { Suspense } from "react";

const LandmarkItem = React.lazy(
  () => import("@/components/unico/LandmarkItem")
);

const Landmark = () => {
  return (
    <div className="bg-[#17262A] montserrat-regular text-white">
      <div className="relative p-5 py-8 sm:py-12 sm:px-24 md:px-32 lg:px-0 overflow-hidden">
        {/* Pattern background with opacity */}
        <div className="absolute inset-0 bg-[url('/gray-pattern.png')] bg-[length:1500px_900px] bg-repeat bg-bottom opacity-5 z-0"></div>

        {/* Content over background */}
        <div className="relative z-10">
          <h2 className="text-lg sm:text-xl lg:text-3xl uppercase text-center font-bold mb-6 sm:mb-8 lg:mb-12">
            A Signature Landmark Location
          </h2>

          <div className="flex flex-col lg:flex-row items-start lg:mx-auto gap-6 lg:gap-12 lg:w-[80%] lg:h-[550px] overflow-hidden">
            {/* Left card with scrolling content */}
            <div className="bg-[#E74238] rounded-xl w-full! lg:w-[55%]! h-auto lg:h-full max-h-[450px] lg:max-h-none overflow-hidden relative">
              {/* Inner pattern bg with opacity */}
              <div className="absolute inset-0 bg-[url('/gray-pattern.png')] bg-[length:1000px_500px] bg-repeat bg-bottom opacity-30 z-0"></div>

              <div className="h-full overflow-y-auto relative z-10 scrollbar-thin scrollbar-thumb-gray-600">
                <Accordion
                  type="single"
                  collapsible
                  className="w-full px-3 py-3 sm:px-5 sm:py-5"
                  defaultValue="schools"
                >
                  {landmarkData.map(({ id, category, icon, items }) => (
                    <AccordionItem key={id} value={id} className="w-full">
                      <AccordionTrigger className="w-full py-3">
                        <div className="flex items-center gap-2 sm:gap-3 lg:mx-3 w-full">
                          <img
                            loading="lazy"
                            src={icon}
                            alt=""
                            className="w-6 sm:w-7 lg:w-8"
                          />
                          <h2 className="text-sm sm:text-base lg:text-xl font-medium">{category}</h2>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent className="transition-none w-full">
                        <ul className="flex flex-col gap-2 sm:gap-3 lg:gap-4 text-balance pl-2 sm:pl-4 lg:pl-12 pr-2 sm:pr-4 lg:pr-6 w-full">
                          {items.map((item) => (
                            <Suspense
                              fallback={<div>Loading...</div>}
                              key={item.id}
                            >
                              <LandmarkItem
                                name={item.name}
                                distance={item.distance}
                              />
                            </Suspense>
                          ))}
                        </ul>
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            </div>

            {/* Right Map */}
            <div className="w-full lg:w-[45%] h-[300px] lg:h-full flex items-start rounded-md overflow-hidden">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3780.2505308152354!2d73.72698287519488!3d18.6527503824667!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2bb47ecd3347f%3A0x6e740a130b8b7e7b!2sGaikwad%20UNICO!5e0!3m2!1sen!2sin!4v1753359272075!5m2!1sen!2sin"
                width="100%"
                height="100%"
                loading="lazy"
                className="rounded-md"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Landmark;
