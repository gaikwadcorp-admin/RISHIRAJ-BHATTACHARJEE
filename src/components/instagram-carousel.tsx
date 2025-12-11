import { memo, useState, useRef, useId, useEffect } from "react";

interface SlideData {
  video: string;
  description?: string;
  poster?: string; // Optional poster image for video (will be ignored as per requirement)
}

interface SlideProps {
  card: SlideData;
  index: number;
  current: number;
  handleSlideClick: (index: number) => void;
  videoPlaybackEnabled: boolean;
}

const Slide = memo(({
  card,
  index,
  current,
  handleSlideClick,
  videoPlaybackEnabled,
}: SlideProps) => {
  const slideRef = useRef<HTMLLIElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const xRef = useRef(0);
  const yRef = useRef(0);
  const frameRef = useRef<number>(0);

  useEffect(() => {
    const animate = () => {
      if (!slideRef.current) return;
      const x = xRef.current;
      const y = yRef.current;
      slideRef.current.style.setProperty("--x", `${x}px`);
      slideRef.current.style.setProperty("--y", `${y}px`);
      frameRef.current = requestAnimationFrame(animate);
    };
    frameRef.current = requestAnimationFrame(animate);
    return () => {
      if (frameRef.current) {
        cancelAnimationFrame(frameRef.current);
      }
    };
  }, []);

  // Video autoplay effect based on current slide
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (current === index && videoPlaybackEnabled) {
      // Attempt to play the video
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch((error) => {
          console.log("Video autoplay failed:", error);
          setTimeout(() => {
            video.play().catch(() => {
              console.log("Second attempt to autoplay video failed");
            });
          }, 100);
        });
      }
    } else {
      video.pause();
      video.currentTime = 0;
    }
  }, [current, index, videoPlaybackEnabled]); // ✅ Add videoPlaybackEnabled here

  const handleMouseMove = (event: React.MouseEvent) => {
    const el = slideRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    xRef.current = event.clientX - (r.left + Math.floor(r.width / 2));
    yRef.current = event.clientY - (r.top + Math.floor(r.height / 2));
  };

  const handleMouseLeave = () => {
    xRef.current = 0;
    yRef.current = 0;
  };

  return (
    <div className="">
      <li
        ref={slideRef}
        className="flex flex-1 flex-col items-center justify-center relative text-center text-white transition-all duration-300 ease-in-out w-[250px] h-[385px] mx-[4vmin] sm:mx-2 md:mx-[1vmin] lg:mx-1 z-10"
        onClick={() => handleSlideClick(index)}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          transform:
            current !== index
              ? "scale(0.98) rotateX(8deg)"
              : "scale(1) rotateX(0deg)",
          opacity: current === index ? 1 : 0.5,
          transformOrigin: "bottom",
        }}
      >
        <div
          className="absolute top-0 left-0 sm:left-26 md:left-22 lg:left-46 w-full h-full md:w-[30vh] md:h-[50vh] 2xl:w-[28vh] 2xl:h-[45vh] rounded-sm overflow-hidden"
          style={{
            transform:
              current === index
                ? "translate3d(calc(var(--x) / 30), calc(var(--y) / 30))"
                : "none",
          }}
        >
          <video
            ref={videoRef}
            className="w-full h-full object-cover"
            loop
            playsInline
            preload="auto" // Changed from metadata to auto for better autoplay experience
            autoPlay={current === index} // Add autoplay attribute when current
            controls={true} // Hide controls as per requirement
          >
            <source src={card.video} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>
      </li>
    </div>
  );
});

interface CarouselControlProps {
  type: string;
  title: string;
  handleClick: () => void;
}

const CarouselControl = memo(({
  type,
  title,
  handleClick,
}: CarouselControlProps) => {
  return (
    <button
      className={`cursor-pointer w-14 h-14 md:w-18 md:h-18 2xl:w-18 2xl:h-18 flex items-center mx-2 justify-center border-3 border-transparent rounded-full focus:outline-none hover:-translate-y-0.5 active:translate-y-0.5 transition duration-200 ${
        type === "previous" ? "rotate-180" : ""
      }`}
      title={title}
      onClick={handleClick}
    >
      <img
        loading="lazy"
        src="/icons/comp-proj-right-arrow.png"
        alt=""
        className="invert"
      />
    </button>
  );
});

interface CarouselProps {
  slides: SlideData[];
}

export function InstagramCarousel({ slides }: CarouselProps) {
  const [current, setCurrent] = useState(0);
  const [videoPlaybackEnabled, setVideoPlaybackEnabled] = useState(false);
  const carouselRef = useRef<HTMLDivElement>(null);

  const handlePreviousClick = () => {
    const previous = current - 1;
    setCurrent(previous < 0 ? slides.length - 1 : previous);
  };

  const handleNextClick = () => {
    const next = current + 1;
    setCurrent(next === slides.length ? 0 : next);
  };

  const handleSlideClick = (index: number) => {
    if (current !== index) {
      setCurrent(index);
    }
  };

  const id = useId();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Carousel is now in view → enable playback
            setVideoPlaybackEnabled(true);
          } else {
            // Carousel is out of view → disable playback
            setVideoPlaybackEnabled(false);
          }
        });
      },
      { threshold: 0.1 } // Trigger at 10% visibility
    );

    if (carouselRef.current) {
      observer.observe(carouselRef.current);
    }

    return () => {
      if (carouselRef.current) {
        observer.unobserve(carouselRef.current);
      }
    };
  }, []);

  return (
    <div
      ref={carouselRef}
      className="relative z-10 w-[70vmin] h-[110vmin] sm:h-[67vmin] md:h-[60vmin] 2xl:h-[50vmin] mx-auto"
      aria-labelledby={`carousel-heading-${id}`}
    >
      {/* Video Carousel */}
      <ul
        className="absolute flex 2xl:gap-6 mx-[-4vmin] md:mx-12 lg:-mx-10 2xl:-mx-0 transition-transform duration-1000 ease-in-out"
        style={{
          transform: `translateX(-${current * (100 / slides.length)}%)`,
        }}
      >
        {slides.map((slide, index) => (
          <Slide
            key={index}
            card={slide}
            index={index}
            current={current}
            handleSlideClick={handleSlideClick}
            videoPlaybackEnabled={videoPlaybackEnabled}
          />
        ))}
      </ul>

      {/* Navigation Buttons - Positioned 20px below the video */}
      <div className="absolute -bottom-10 left-1/2 transform -translate-x-1/2 flex justify-center gap-4">
        <CarouselControl
          type="previous"
          title="Go to previous slide"
          handleClick={handlePreviousClick}
        />
        <CarouselControl
          type="next"
          title="Go to next slide"
          handleClick={handleNextClick}
        />
      </div>
    </div>
  );
}
