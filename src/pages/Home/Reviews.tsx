import { useEffect, useRef, useState } from "react";

const reviewSlides = [
  {
    review:
      "One of the best Project to invest your hard earned money. Best layout and carpet in the budgeted segment",
    profileImage: "rahul-srivastava.png",
    name: "Rahul Srivastava",
    designation: "Local Guide",
    rating: 5,
  },
  {
    review:
      "Project is good catering to the middle class and the location is really nice with all the facilities like hospitals and schools in the 1-2 kms range",
    profileImage: "dibyendu-das.png",
    name: "Dibyendu Das",
    designation: "Local Guide",
    rating: 5,
  },
  {
    review:
      "Project us at key location and their construction quality with basic amenities are good. However it's just 3 tower in 1 acre land parcel. This shows builder is new in the market and trying to establish with positive outlook. Few things can concern the new buyers and I believe Gaikawad builders will address those concerns.",
    profileImage: "rohit-pandey.png",
    name: "Rohit Pandey",
    designation: "Local Guide",
    rating: 4,
  },
  {
    review:
      "Good floor plan but read the agreement before going ahead. There is a clause in agreement which says you'll not get any money or will not be able to do anything even if they cancel your parking in the future",
    profileImage: "kiran-sonar.png",
    name: "Kiran Sonar",
    designation: "",
    rating: 3.5,
  },
  {
    review:
      "One of the best Project to invest your hard earned money. Best layout and carpet in the budgeted segment",
    profileImage: "rahul-srivastava.png",
    name: "Rahul Srivastava",
    designation: "Local Guide",
    rating: 5,
  },
  {
    review:
      "Project is good catering to the middle class and the location is really nice with all the facilities like hospitals and schools in the 1-2 kms range",
    profileImage: "dibyendu-das.png",
    name: "Dibyendu Das",
    designation: "Local Guide",
    rating: 5,
  },
  {
    review:
      "Project us at key location and their construction quality with basic amenities are good. However it's just 3 tower in 1 acre land parcel. This shows builder is new in the market and trying to establish with positive outlook. Few things can concern the new buyers and I believe Gaikawad builders will address those concerns.",
    profileImage: "rohit-pandey.png",
    name: "Rohit Pandey",
    designation: "Local Guide",
    rating: 4,
  },
  {
    review:
      "Good floor plan but read the agreement before going ahead. There is a clause in agreement which says you'll not get any money or will not be able to do anything even if they cancel your parking in the future",
    profileImage: "kiran-sonar.png",
    name: "Kiran Sonar",
    designation: "",
    rating: 3.5,
  },
];

const Reviews = () => {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [cardWidth, setCardWidth] = useState(0);
  const [visibleContainerWidth, setVisibleContainerWidth] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const visibleContainerRef = useRef<HTMLDivElement>(null); // Ref for the overflow-hidden parent

  useEffect(() => {
    const measureSizes = () => {
      if (containerRef.current && visibleContainerRef.current) {
        const firstCard = containerRef.current.querySelector(
          ".review-card"
        ) as HTMLElement;
        if (firstCard) {
          // Get computed gap between cards
          const gap = parseFloat(
            getComputedStyle(containerRef.current).gap || "24"
          ); // fallback to 24px if not set
          setCardWidth(firstCard.offsetWidth + gap);
        }
        setVisibleContainerWidth(visibleContainerRef.current.offsetWidth);
      }
    };

    measureSizes();
    window.addEventListener("resize", measureSizes);
    return () => window.removeEventListener("resize", measureSizes);
  }, []);

  const handlePrev = () => {
    setCurrentIndex(
      (prev) => (prev - 1 + reviewSlides.length) % reviewSlides.length
    );
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % reviewSlides.length);
  };

  const getScale = (index: number) => {
    return index === currentIndex ? "scale-100" : "scale-[0.8]";
  };

  const getOpacity = (index: number) => {
    return index === currentIndex ? "opacity-100" : "opacity-70";
  };

  // 🔑 Key fix: Correct centering logic
  const getTranslateX = () => {
    if (!cardWidth || !visibleContainerWidth) return 0;

    // Total offset to move the track so the current card is centered
    const centerOffset =
      (visibleContainerWidth -
        (cardWidth -
          parseFloat(getComputedStyle(containerRef.current!).gap || "24"))) /
      2;
    return centerOffset - currentIndex * cardWidth;
  };

  return (
    <div className="relative bg-gradient-to-r overflow-hidden flex flex-col items-center justify-center gap-8 from-[#24343B] to-[#0C1C20] py-12 md:py-16 lg:py-20 sm:h-[75vh] md:h-[90vh] lg:h-[90vh] xl:h-[90vh] 2xl:h-[78vh]">
      {/* Pattern Background */}
      <div className="absolute inset-0 bg-[url('/gray-pattern.png')] bg-[length:1300px_750px] bg-repeat bg-bottom opacity-10" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center gap-8">
        <h2 className="text-white text-2xl md:text-3xl uppercase font-medium">
          reviews
        </h2>

        <div className="flex flex-col items-center">
          {/* 👇 Added ref here for visible container */}
          <div
            ref={visibleContainerRef}
            className="overflow-hidden w-full flex justify-center max-h-[50vh]"
          >
            <div
              ref={containerRef}
              className="flex items-center gap-10 transition-transform duration-500 ease-in-out"
              style={{
                transform: `translateX(${getTranslateX()}px)`,
              }}
            >
              {reviewSlides.map((slide, index) => (
                <div
                  key={index}
                  className={`review-card flex flex-col items-center justify-between gap-5 p-6 
                    backdrop-blur-[5px] h-full rounded-3xl 
                    shadow-[0_16.54px_33.03px_rgba(0,0,0,0.1)] 
                    transition-all duration-500 ease-in-out
                    ${getScale(index)} ${getOpacity(index)}
                    flex-shrink-0 w-[300px]
                    origin-center`}
                  style={{
                    background:
                      "linear-gradient(to right, #E64237, #A71E22), rgba(255, 255, 255, 0.15)",
                  }}
                >
                  <img
                    loading="lazy"
                    src="/icons/quote.png"
                    alt="quote"
                    className="w-8 md:w-12 lg:w-10 2xl:w-10 self-end mr-6"
                  />
                  <p className="text-white text-xs md:text-sm 2xl:text-xs font-light leading-5 md:leading-6">
                    {slide.review}
                  </p>
                  <div className="flex items-center justify-between w-full">
                    <div className="flex text-white gap-2 text-sm">
                      <img
                        loading="lazy"
                        src={slide.profileImage}
                        alt="avatar"
                        className="w-10 md:w-14 lg:size-10 2xl:w-12"
                      />
                      <div>
                        <h2 className="md:text-lg lg:text-sm 2xl:text-base">
                          {slide.name}
                        </h2>
                        <p className="md:text-lg lg:text-sm 2xl:text-base">
                          {slide.designation}
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-1 md:gap-3 items-center justify-center bg-gray-500 px-1 md:px-3 rounded-xl">
                      <img
                        loading="lazy"
                        src="/icons/Star.png"
                        alt="star"
                        className="w-2.5 md:w-5 lg:w-3 2xl:w-4"
                      />
                      <p className="text-[10px] md:text-xl lg:text-sm 2xl:text-base text-white md:text-center">
                        {slide.rating}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation */}
          {/* <div className="flex gap-3 w-[80%] items-center justify-center mt-10 z-10">
            <button
              className="cursor-pointer hover:scale-110 transition-transform"
              onClick={handlePrev}
            >
              <img
                src="/icons/comp-proj-left-arrow.png"
                alt="left"
                className="w-1/2"
              />
            </button>
            <button
              className="cursor-pointer hover:scale-110 transition-transform"
              onClick={handleNext}
            >
              <img
                src="/icons/comp-proj-right-arrow.png"
                alt="right"
                className="w-1/2"
              />
            </button>
          </div> */}

          {/* Navigation */}
          <div className="flex items-center justify-center gap-5 mt-10 z-10">
            <button
              onClick={handlePrev}
              className="cursor-pointer hover:scale-110 transition-transform"
            >
              <img
                src="/icons/comp-proj-left-arrow.png"
                alt="left"
                className="w-16 md:w-20" // Fixed size for consistency
              />
            </button>
            <button
              onClick={handleNext}
              className="cursor-pointer hover:scale-110 transition-transform"
            >
              <img
                src="/icons/comp-proj-right-arrow.png"
                alt="right"
                className="w-16 md:w-20" // Same size as left
              />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reviews;
