import React, { useState, useEffect } from 'react';

interface ThingThatMatters {
  title: string;
  description: string | React.ReactNode;
  imgUrl: string;
}

// Carousel Component for Smaller Screens
interface ThingsCarouselProps {
  items: ThingThatMatters[];
}

const ThingsCarousel: React.FC<ThingsCarouselProps> = React.memo(
  ({ items }) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [itemWidthPercentage, setItemWidthPercentage] = useState(100);

    // Detect screen size and set the item width percentage
    useEffect(() => {
      const handleResize = () => {
        if (window.innerWidth >= 640) {
          // Tailwind's sm breakpoint
          setItemWidthPercentage(33.33); // Show ~3 items at a time
        } else {
          setItemWidthPercentage(100); // Show 1 item at a time
        }
      };

      // Set initial value
      handleResize();

      // Add event listener for window resize
      window.addEventListener("resize", handleResize);

      // Cleanup event listener on component unmount
      return () => window.removeEventListener("resize", handleResize);
    }, []);

    // Navigation functions
    const next = () => {
      setCurrentIndex((prev) => (prev + 1) % items.length);
    };

    const prev = () => {
      setCurrentIndex((prev) => (prev - 1 + items.length) % items.length);
    };

    return (
      <div className="w-full">
        {/* Carousel Container */}
        <div className="overflow-hidden">
          <div
            className="flex transition-transform duration-300 ease-in-out"
            style={{
              transform: `translateX(-${currentIndex * itemWidthPercentage}%)`,
            }}
          >
            {items.map((item) => (
              <div
                key={item.title}
                className="w-full sm:w-1/3 flex-shrink-0 sm:py-6 sm:my-0 "
              >
                <div className="flex flex-col items-center justify-center gap-3 w-fit sm:max-w-[200px] mx-auto">
                  <img
                    src={item.imgUrl}
                    alt={item.title}
                    className="w-1/4 h-full object-contain"
                    loading="lazy"
                  />
                  <h3 className="text-xl sm:text-base font-medium">
                    {item.title}
                  </h3>
                  <p className="text-base sm:text-xs text-center">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Navigation Buttons */}
        <div className="flex justify-center gap-4 mt-4">
          <button
            onClick={prev}
            aria-label="Previous item"
            className="rounded-full transition-colors"
          >
            <img
              src="/icons/comp-proj-left-arrow.png"
              alt="Previous"
              className="w-13 object-contain" // Corrected from w-18 h-18
              loading="lazy"
            />
          </button>
          <button
            onClick={next}
            aria-label="Next item"
            className="rounded-full transition-colors"
          >
            <img
              src="/icons/comp-proj-right-arrow.png"
              alt="Next"
              className="w-13 object-contain" // Corrected from w-18 h-18
              loading="lazy"
            />
          </button>
        </div>
      </div>
    );
  }
);
ThingsCarousel.displayName = "ThingsCarousel";

export default ThingsCarousel;