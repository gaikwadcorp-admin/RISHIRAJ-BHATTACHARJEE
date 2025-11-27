import React, { useState } from 'react';
import { motion, AnimatePresence, type Variants } from 'framer-motion';

interface Amenity {
  title: string;
  imgUrl: string;
}

interface AmenitiesCarouselProps {
  amenities: Amenity[];
}

const AmenitiesCarousel: React.FC<AmenitiesCarouselProps> = React.memo(
  ({ amenities }) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [direction] = useState<1 | -1>(1); // Track direction

    const next = () => {
      setCurrentIndex((prev) => (prev + 1) % amenities.length);
    };

    const prev = () => {
      setCurrentIndex(
        (prev) => (prev - 1 + amenities.length) % amenities.length
      );
    };

    const currentAmenity = amenities[currentIndex];

    const slideVariants: Variants = {
      enter: (dir: number) => ({
        x: dir > 0 ? 50 : -50,
        opacity: 0,
        scale: 0.95,
      }),
      center: {
        x: 0,
        opacity: 1,
        scale: 1,
        transition: { duration: 0.4, ease: "easeInOut" },
      },
      exit: (dir: number) => ({
        x: dir > 0 ? -50 : 50,
        opacity: 0,
        scale: 0.95,
        transition: { duration: 0.4, ease: "easeInOut" },
      }),
    };

    return (
      <div className="flex flex-col items-center justify-center gap-4 w-full relative">
        {/* Title */}
        <AnimatePresence mode="wait" custom={direction}>
          <motion.h2
            key={currentAmenity.title}
            className="text-lg font-semibold"
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
          >
            {currentAmenity.title}
          </motion.h2>
        </AnimatePresence>

        {/* Amenity Image */}
        <div className="relative w-full lg:w-[70%] h-auto overflow-hidden">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.img
              key={currentAmenity.imgUrl}
              src={currentAmenity.imgUrl}
              alt={currentAmenity.title}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="w-full object-contain rounded-md shadow-md"
              loading="lazy"
            />
          </AnimatePresence>
        </div>

        {/* Navigation Buttons */}
        <div className="flex justify-center gap-4 mt-4">
          <button
            onClick={prev}
            aria-label="Previous Amenity"
            className="rounded-full transition hover:scale-105"
          >
            <img
              src="/icons/comp-proj-left-arrow-black.png"
              alt="Previous"
              className="w-10 object-contain"
              loading="lazy"
            />
          </button>
          <button
            onClick={next}
            aria-label="Next Amenity"
            className="rounded-full transition hover:scale-105"
          >
            <img
              src="/icons/comp-proj-right-arrow-black.png"
              alt="Next"
              className="w-10 object-contain"
              loading="lazy"
            />
          </button>
        </div>
      </div>
    );
  }
);
AmenitiesCarousel.displayName = "AmenitiesCarousel";

export default AmenitiesCarousel;