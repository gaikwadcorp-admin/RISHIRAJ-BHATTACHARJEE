import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { galleryData, imageOrder } from "@/components/unico/data";
import GalleryCarousel from "@/components/UnicoGallery";
import { AnimatePresence, motion } from "framer-motion";
import React, { Suspense, useState } from "react";
import Video3DCard from "./components/Video3DCard";

const AmenitiesCarousel = React.lazy(
  () => import("@/components/unico/AmenitiesCarousel")
);

const AmenitiesGallery = () => {
  const [images, setImages] = useState(imageOrder);
  const [isAnimating, setIsAnimating] = useState(false);

  type MobileTabType =
    | "interior"
    | "exterior"
    | "amenities"
    | "thedesigneredit";

  const [mobileGalleryTab, setMobileGalleryTab] =
    useState<MobileTabType>("interior");

  const mobileGalleryImages = galleryData[mobileGalleryTab];

  const rotateRight = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setTimeout(() => {
      const updated = [...images.slice(1), images[0]];
      setImages(updated);
      setIsAnimating(false);
    }, 300);
  };

  const rotateLeft = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setTimeout(() => {
      const updated = [images[images.length - 1], ...images.slice(0, -1)];
      setImages(updated);
      setIsAnimating(false);
    }, 300);
  };

  return (
    <>
      {/* ✅ Mobile */}
      <div className="lg:hidden">
        {/* Amenities */}
        <div className="px-[20px] py-8">
          <img src="/amenities-designer-headings.png" alt="" loading="lazy" />

          <Suspense fallback={<div>Loading...</div>}>
            <AmenitiesCarousel
              amenities={[
                {
                  imgUrl: "/swimming-pool.webp",
                  title: "Swimming Pool & Lounge",
                },
                { imgUrl: "/gym.webp", title: "Gymnasium" },
                {
                  imgUrl: "/Multipurpose-Hall.webp",
                  title: "Multipurpose Hall",
                },
                {
                  imgUrl: "/box-cricket.webp",
                  title: "Box Cricket & Kid's Play Area",
                },
                { imgUrl: "/Zen-Garden.webp", title: "Zen Garden" },
              ]}
            />
          </Suspense>
        </div>

        {/* ✅ Gallery Section */}
        <div className="px-[20px] py-8 flex flex-col items-center justify-center gap-6">
          <img src="/gallery-designer-headings.png" alt="" loading="lazy" />

          {/* ✅ Dropdown to select category */}
          <Select
            onValueChange={(val: string) =>
              setMobileGalleryTab(val as MobileTabType)
            }
          >
            <SelectTrigger className="w-[80%] border-[#E74238]">
              <SelectValue placeholder="Interior" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="interior">Interior</SelectItem>
              <SelectItem value="exterior">Exterior</SelectItem>
              <SelectItem value="amenities">Amenities</SelectItem>
              <SelectItem value="thedesigneredit">The Designer Edit</SelectItem>
            </SelectContent>
          </Select>

          {/* ✅ Show selected images dynamically */}
          {mobileGalleryImages.length > 0 && (
            <GalleryCarousel
              images={mobileGalleryImages}
              tabType={mobileGalleryTab}
              itemsPerSlide={1}
            />
          )}
        </div>
      </div>

      {/* Web */}
      <div className="hidden lg:block relative p-[20px]">
        {/* <img
          src="/red-pattern.png" // Replace with your image path
          alt="Overlay Image"
          className="absolute bg-[length:1500px_1500px] bg-repeat bg-bottom inset-0 w-full h-full object-cover z-[-10]"
          loading="lazy"
        /> */}
        {/* Amenities */}
        <div className="flex flex-col items-center justify-center py-12">
          <img
            src="/amenities-designer-headings.png"
            alt="amenities-designer-headings"
            className="w-[70%]"
            loading="lazy"
          />
          <div className="mx-32 flex flex-col gap-4">
            {/* Headings */}
            <div className="flex items-center justify-center">
              <h2 className="w-[80%] text-xl font-semibold">{images[0].alt}</h2>
              <h2 className="w-[24%]">Take a Look</h2>
            </div>

            {/* Images */}
            <div className="flex items-start justify-center gap-12 ">
              {/* Main Image with animation */}
              <div className="relative w-[80%] aspect-[15.5/9] rounded-xl overflow-hidden flex flex-col items-end">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={images[0].src}
                    src={images[0].src}
                    alt={images[0].alt}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                    className="w-full h-auto object-cover rounded-xl"
                    loading="lazy"
                  />
                </AnimatePresence>

                {/* Thumbnails */}
                <div className="absolute flex flex-row gap-4 items-center justify-end bottom-24 right-0">
                  {images.slice(1, 3).map((img, idx) => (
                    <div
                      key={idx}
                      className="w-[15%] aspect-[2/3] rounded-lg shadow-md overflow-hidden"
                    >
                      <img
                        src={img.src}
                        alt={img.alt}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Take a Look */}
              <Video3DCard videoSrc="https://uzr97v9vcfmxyotz.public.blob.vercel-storage.com/unico-amenities-video.mp4" />
            </div>

            {/* Navigation Buttons */}
            <div className="flex gap-3 w-[80%] items-center justify-center mt-4">
              <img
                src="/icons/comp-proj-left-arrow-black.png"
                alt="left"
                className="w-[5%] cursor-pointer"
                onClick={rotateLeft}
                loading="lazy"
              />
              <img
                src="/icons/comp-proj-right-arrow-black.png"
                alt="right"
                className="w-[5%] cursor-pointer"
                onClick={rotateRight}
                loading="lazy"
              />
            </div>
          </div>
        </div>
        {/* Gallery */}
        <div className="flex flex-col items-center justify-center py-12">
          <img
            src="/gallery-designer-headings.png"
            alt="gallery-designer-headings"
            className="w-[70%]"
            loading="lazy"
          />
          <div className="">
            <Tabs
              defaultValue="interior"
              className="flex flex-col items-center justify-center gap-6"
            >
              <TabsList>
                <TabsTrigger
                  className="data-[state=active]:bg-[#24343B] data-[state=active]:text-white text-[#24343B] py-5"
                  value="interior"
                >
                  Interior
                </TabsTrigger>
                <TabsTrigger
                  className="data-[state=active]:bg-[#24343B] data-[state=active]:text-white text-[#24343B] py-5"
                  value="exterior"
                >
                  Exterior
                </TabsTrigger>
                <TabsTrigger
                  className="data-[state=active]:bg-[#24343B] data-[state=active]:text-white text-[#24343B] py-5"
                  value="amenities"
                >
                  Amenities
                </TabsTrigger>
                <TabsTrigger
                  className="data-[state=active]:bg-[#24343B] data-[state=active]:text-white text-[#24343B] py-5"
                  value="thedesigneredit"
                >
                  The Designer Edit
                </TabsTrigger>
              </TabsList>

              {Object.entries(galleryData).map(([tabName, images]) => (
                <TabsContent key={tabName} value={tabName}>
                  <GalleryCarousel
                    images={images}
                    tabType={
                      tabName as
                        | "interior"
                        | "exterior"
                        | "amenities"
                        | "thedesigneredit"
                    }
                  />
                </TabsContent>
              ))}
            </Tabs>
          </div>
        </div>
      </div>
    </>
  );
};

export default AmenitiesGallery;
