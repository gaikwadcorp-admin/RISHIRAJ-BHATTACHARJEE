import { AnimatePresence, motion } from "motion/react";
import { useState, useCallback, useMemo } from "react";

// Move OUTSIDE component
const AMENITY_IMAGES = [
  { src: "/swimming-pool.webp", alt: "Swimming Pool & Lounge" },
  { src: "/gym.webp", alt: "Gymnasium" },
  { src: "/Multipurpose-Hall.webp", alt: "Multipurpose Hall" },
  { src: "/box-cricket.webp", alt: "Box Cricket & Kid's Play Area" },
  { src: "/Zen-Garden.webp", alt: "Zen Garden" },
];

const Amenities = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const images = AMENITY_IMAGES;
  const imageCount = images.length;

  // Navigation optimized with useCallback
  const goToIndex = useCallback(
    (newIdx: number) => setCurrentIndex((newIdx + imageCount) % imageCount),
    [imageCount]
  );

  const handlePrevClick = useCallback(
    () => goToIndex(currentIndex - 1),
    [currentIndex, goToIndex]
  );
  const handleNextClick = useCallback(
    () => goToIndex(currentIndex + 1),
    [currentIndex, goToIndex]
  );
  const rotateRight = handleNextClick;
  const rotateLeft = handlePrevClick;

  // Memoized thumbnails
  const thumbnails = useMemo(() => {
    return [1, 2].map((i) => images[(currentIndex + i) % imageCount]);
  }, [currentIndex, imageCount, images]);

  return (
    <div>
      {/* Mobile & Tablets */}
      <div className="lg:hidden px-6 flex flex-col gap-6 md:gap-10 py-12">
        <h2 className="capitalize text-center font-semibold text-xl md:text-3xl">
          Check out our
          <br />
          top class <span className="uppercase text-red-500">Amenities</span>
        </h2>
        {/* Amenities */}
        <div className="flex flex-col gap-4 md:gap-8">
          <div className="relative w-[340px] sm:w-[85%] md:w-full overflow-hidden">
            <div
              className="flex transition-transform duration-300 ease-in-out"
              style={{
                transform: `translateX(-${currentIndex * 280}px)`,
              }}
            >
              {images.map((image, index) => (
                <img
                  key={index}
                  src={image.src}
                  alt={image.alt || `carousel-image-${index}`}
                  className="w-[280px] h-[207px] md:w-[480px] md:h-[327px] object-cover rounded-3xl flex-shrink-0 mr-4"
                  loading="lazy"
                />
              ))}
            </div>
            <div className="absolute inset-y-0 right-0 bg-gradient-to-l from-slate-50 pointer-events-none w-10 md:w-32" />
          </div>
          <h2 className="font-semibold text-lg md:text-2xl">
            {String(currentIndex + 1).padStart(2, "0")}{" "}
            {images[currentIndex]?.alt || "Amenity"}
          </h2>
          <p className="text-sm md:text-xl">
            Designed for every mood—train hard, switch off, and spend time
            together. From active play to quiet corners, every amenity is
            crafted to elevate daily life.
          </p>
          <div className="flex justify-center gap-4 mt-4">
            <img
              src="/icons/comp-proj-left-arrow.png"
              alt="Previous"
              className="invert w-16 md:w-20 cursor-pointer"
              onClick={handlePrevClick}
              loading="lazy"
            />
            <img
              src="/icons/comp-proj-right-arrow.png"
              alt="Next"
              className="invert w-16 md:w-20 cursor-pointer"
              onClick={handleNextClick}
              loading="lazy"
            />
          </div>
        </div>
      </div>

      {/* Desktop */}
      <div className="hidden relative lg:flex flex-col items-center justify-center gap-12 pt-8 px-12 py-24 h-full w-full">
        <img
          src="/red-pattern.png"
          alt="Overlay Image"
          className="absolute inset-0 w-full h-full object-cover z-0 opacity-40"
          loading="lazy"
        />

        {/* Texts and Headings */}
        <div className="flex flex-col">
          <img
            src="/amenities-designer-headings.png"
            alt=""
            className="size-[60%] mx-auto"
          />
          <div className="flex px-32 items-start justify-center gap-24 w-full mt-12">
            <div className="w-1/2">
              <h2 className="capitalize text-3xl font-semibold float-right">
                Check out our <br />
                top class{" "}
                <span className="uppercase text-[#E64237]">amenities</span>
              </h2>
            </div>
            <div className="w-full">
              <p>
                Designed for every mood—train hard, switch off, and spend time
                together. From active play to quiet corners, every amenity is
                crafted to elevate daily life.
              </p>
            </div>
          </div>
        </div>

        {/* Image Slider */}
        <div className="relative w-[60%] h-full aspect-video rounded-xl flex flex-col items-end z-10">
          <AnimatePresence mode="wait">
            <motion.img
              key={currentIndex}
              src={images[currentIndex].src}
              alt={images[currentIndex].alt}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="w-full h-auto object-cover rounded-xl"
              loading="lazy"
            />
          </AnimatePresence>

          {/* Thumbnails */}
          <div className="absolute flex flex-row gap-4 items-center justify-end bottom-24 right-0">
            {thumbnails.map((img, idx) => (
              <div
                key={`thumb-${currentIndex}-${img.alt}`}
                className="w-[15%] aspect-[2/3] rounded-lg shadow-md overflow-hidden cursor-pointer hover:scale-105 transition-transform"
                onClick={() => goToIndex(currentIndex + idx + 1)}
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
          {/* Title overlay */}
          <div className="absolute bottom-4 left-4 bg-black/70 text-white px-4 py-2 rounded-lg">
            <h3 className="text-lg font-semibold">
              {String(currentIndex + 1).padStart(2, "0")}
              {". "}
              {images[currentIndex]?.alt}
            </h3>
          </div>
        </div>

        {/* Navigation Buttons */}
        <div className="flex gap-3 w-[80%] items-center justify-center mt-4 z-10">
          <button
            onClick={rotateLeft}
            className="w-[5%] cursor-pointer hover:scale-110 transition-transform"
          >
            <img
              src="/icons/comp-proj-left-arrow-black.png"
              alt="left"
              className="w-full"
              loading="lazy"
            />
          </button>
          <button
            onClick={rotateRight}
            className="w-[5%] cursor-pointer hover:scale-110 transition-transform"
          >
            <img
              src="/icons/comp-proj-right-arrow-black.png"
              alt="right"
              className="w-full"
              loading="lazy"
            />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Amenities;
