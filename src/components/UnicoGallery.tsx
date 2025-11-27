import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

// ✅ Type for each image
export interface GalleryImage {
  src: string;
  alt: string;
}

// ✅ Props type
export interface GalleryCarouselProps {
  images: GalleryImage[];
  tabType:
    | "interior"
    | "exterior"
    | "amenities"
    | "specification"
    | "thedesigneredit";
  itemsPerSlide?: number;
}

// ✅ Framer Motion Variants (direction-aware)
const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 100 : -100,
    opacity: 0,
    scale: 0.95,
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
    transition: { duration: 0.3, ease: "easeInOut" },
  },
  exit: (direction: number) => ({
    x: direction > 0 ? -100 : 100,
    opacity: 0,
    scale: 0.95,
    transition: { duration: 0.3, ease: "easeInOut" },
  }),
};

const GalleryCarousel: React.FC<GalleryCarouselProps> = ({
  images,
  tabType,
  itemsPerSlide = 2,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  // ✅ Show dynamic number of images
  const currentImages = images.slice(
    currentIndex,
    currentIndex + itemsPerSlide
  );

  // ✅ Max navigation index
  const maxIndex = Math.max(0, images.length - itemsPerSlide);

  const handleNext = () => {
    if (currentIndex < maxIndex) {
      setDirection(1); // moving forward
      setCurrentIndex((prev) => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setDirection(-1); // moving backward
      setCurrentIndex((prev) => prev - 1);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center gap-4 w-full">
      {/* ✅ If it's thedesigneredit → Show only a single video */}
      {tabType === "thedesigneredit" ? (
        <div className="w-full flex justify-center">
          <video
            src="https://uzr97v9vcfmxyotz.public.blob.vercel-storage.com/unico_designer-edit.mp4"
            className="w-full max-w-md lg:max-w-3xl rounded-2xl shadow-lg"
            controls
            playsInline // ✅ iOS Safari fix
          />
        </div>
      ) : (
        <>
          {/* ✅ Image Carousel for other tabs */}
          <div className="relative w-full overflow-hidden">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={currentIndex}
                custom={direction}
                //@ts-expect-error - Framer Motion variants type issue
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="flex items-center justify-center gap-4"
              >
                {currentImages.map((image, idx) => (
                  <img
                    key={`${currentIndex}-${idx}`}
                    src={image.src}
                    alt={image.alt}
                    loading="lazy"
                    className={`w-full lg:w-1/3 rounded-2xl aspect-video object-cover`}
                  />
                ))}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* ✅ Navigation Buttons */}
          <div className="flex items-center justify-center gap-3 mt-3">
            <button
              onClick={handlePrev}
              disabled={currentIndex <= 0}
              className={`transition-opacity ${
                currentIndex <= 0
                  ? "opacity-50 cursor-not-allowed"
                  : "hover:opacity-80"
              }`}
            >
              <img
                src="/icons/comp-proj-left-arrow-black.png"
                alt="Previous"
                className="w-12"
              />
            </button>

            <button
              onClick={handleNext}
              disabled={currentIndex >= maxIndex}
              className={`transition-opacity ${
                currentIndex >= maxIndex
                  ? "opacity-50 cursor-not-allowed"
                  : "hover:opacity-80"
              }`}
            >
              <img
                src="/icons/comp-proj-right-arrow-black.png"
                alt="Next"
                className="w-12"
              />
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default GalleryCarousel;
