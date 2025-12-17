import Header from "@/components/Header";
import { TypewriterEffect } from "@/components/ui/typewriter";
import { useState, useEffect, useRef, type JSX } from "react";

const words = [
  {
    text: "28",
    className: "text-white font-bold text-lg lg:text-4xl uppercase",
  },
  {
    text: "STOREYS",
    className: "text-white font-extralight text-lg lg:text-4xl uppercase",
  },
  {
    text: ".",
    className: "text-white font-bold text-lg lg:text-4xl uppercase",
  },
  {
    text: "SINGULARLY",
    className: "text-white font-extralight text-lg lg:text-4xl uppercase",
  },
  {
    text: "3BHK",
    className: "text-white font-bold text-lg lg:text-4xl uppercase",
  },
];

// Define carousel slides with mobile/desktop variants
const slides = [
  {
    id: 1,
    mobile: "/unico-hero-mobile.webp",
    desktop: "/unico-hero-web.webp",
    showContent: true, // Only this slide shows the typewriter/content
  },
  {
    id: 2,
    mobile: "/second-hero-mobile.webp", // Replace with your second image path
    desktop: "/second-hero-desktop.webp", // Replace with your second image path
    showContent: false,
  },
  {
    id: 3,
    mobile: "https://uzr97v9vcfmxyotz.public.blob.vercel-storage.com/homepage_hero_video-mobile.mp4", // Replace with your second image path
    desktop: "https://uzr97v9vcfmxyotz.public.blob.vercel-storage.com/homepage_hero_video-desktop.mp4", // Replace with your second image path
    showContent: false,
  },
];

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isVideoMuted, setIsVideoMuted] = useState(true); // Muted by default
  const mobileVideoRef = useRef<HTMLVideoElement | null>(null);
  const desktopVideoRef = useRef<HTMLVideoElement | null>(null);

  // Handle video ended event
  const handleVideoEnded = () => {
    console.log("Video ended, moving to next slide");
    setCurrentSlide((prev) => (prev + 1) % slides.length);
    setIsVideoMuted(true);
  };

  // Handle unmute button click
  const handleUnmute = () => {
    const videoElement = window.innerWidth < 1024 ? mobileVideoRef.current : desktopVideoRef.current;
    if (videoElement) {
      videoElement.muted = false;
      setIsVideoMuted(false);
      console.log("Video unmuted by user");
    }
  };

  // Auto-rotate slides every 5 seconds for images, handle video playback
  useEffect(() => {
    const current = slides[currentSlide];
    const isCurrentVideo = isVideo(current.mobile) || isVideo(current.desktop);

    let interval: NodeJS.Timeout | null = null;
    let playTimeout: NodeJS.Timeout | null = null;

    if (isCurrentVideo) {
      // Video will autoplay muted - browsers require user interaction to unmute
      playTimeout = setTimeout(() => {
        const videoElement = window.innerWidth < 1024 ? mobileVideoRef.current : desktopVideoRef.current;
        if (videoElement) {
          console.log("Video element found, resetting to start");
          // Reset video to start
          videoElement.currentTime = 0;
        } else {
          console.error("Video element not found");
        }
      }, 100);
    } else {
      // For images, auto-rotate every 5 seconds
      interval = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % slides.length);
      }, 5000);
    }

    return () => {
      if (interval) clearInterval(interval);
      if (playTimeout) clearTimeout(playTimeout);
    };
  }, [currentSlide]);

  // Pause video when hero section is not in view
  useEffect(() => {
    const heroElement = document.querySelector('.hero-section');
    if (!heroElement) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const videoElement = window.innerWidth < 1024 ? mobileVideoRef.current : desktopVideoRef.current;
          if (videoElement) {
            if (entry.isIntersecting) {
              // Hero is in view, resume video if it was paused and it's the video slide
              const current = slides[currentSlide];
              const isCurrentVideo = isVideo(current.mobile) || isVideo(current.desktop);

              if (isCurrentVideo && videoElement.paused) {
                videoElement.play().catch(err => console.log("Play failed:", err));
                console.log("Video resumed - hero section back in view");
              }
            } else {
              // Hero is out of view, pause video
              if (!videoElement.paused) {
                videoElement.pause();
                console.log("Video paused - hero section out of view");
              }
            }
          }
        });
      },
      { threshold: 0.1 } // Trigger when at least 10% is visible
    );

    observer.observe(heroElement);

    return () => {
      observer.disconnect();
    };
  }, [currentSlide]);

  const handleCertificateClick = () => {
    const pdfUrl = "/pdfs/GAIKWAD UNICO RERA CERTIFICATE.pdf";
    window.open(pdfUrl, "_blank", "noopener,noreferrer");
  };

  // Get current slide data
  const current = slides[currentSlide];

  // Only show content on first slide
  const shouldShowContent = current.showContent;

  // Helper function to determine if the source is a video
  const isVideo = (src: string): boolean => {
    return (
      src.endsWith(".mp4") || src.endsWith(".webm") || src.endsWith(".ogg")
    );
  };

  // Render slide content based on whether it's an image or video
  const renderSlideContent = (src: string, isMobile: boolean, isCurrentSlide: boolean): JSX.Element => {
    if (isVideo(src)) {
      return (
        <video
          key={`video-${src}-${isCurrentSlide}`} // Force re-render when slide changes
          ref={isMobile ? mobileVideoRef : desktopVideoRef}
          className={`absolute inset-0 w-full h-full object-cover ${isMobile ? "lg:hidden" : "hidden lg:block"
            }`}
          autoPlay={isCurrentSlide}
          loop={false}
          muted={true} // Always start muted for autoplay, we'll unmute programmatically
          playsInline
          preload="metadata" // Changed from 'auto' to reduce initial bandwidth
          onEnded={handleVideoEnded}
          disablePictureInPicture
          controlsList="nodownload nofullscreen noremoteplayback"
          style={{ objectFit: 'cover' }}
          // Additional attributes to maintain quality
          x5-video-player-type="h5"
          x5-video-player-fullscreen="true"
          webkit-playsinline="true"
        >
          <source src={src} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      );
    } else {
      return (
        <div
          className={`absolute inset-0 bg-cover bg-center ${isMobile ? "lg:hidden" : "hidden lg:block"
            }`}
          style={{ backgroundImage: `url(${src})` }}
        />
      );
    }
  };

  return (
    <div className="hero-section relative w-full h-screen flex flex-col montserrat-regular overflow-hidden bg-black">
      {/* Carousel Slides */}
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${currentSlide === index
              ? "opacity-100 z-10"
              : "opacity-0 z-0"
            }`}
        >
          {/* Mobile Background - Image or Video */}
          {renderSlideContent(slide.mobile, true, currentSlide === index)}

          {/* Desktop Background - Image or Video */}
          {renderSlideContent(slide.desktop, false, currentSlide === index)}
        </div>
      ))}

      <Header />

      {/* Content only appears on first slide */}
      {shouldShowContent && (
        <>
          {/* Mobile Content */}
          <div className="relative z-10 flex-grow lg:hidden flex flex-col items-center justify-start pb-12">
            <div className="flex items-center gap-3 p-4">
              <div className="flex flex-col leading-2">
                <h2 className="text-white font-semibold text-xl">
                  RERA No. P521 0008 0562
                </h2>
                <button
                  onClick={handleCertificateClick}
                  className="text-xs flex items-center text-white hover:underline focus:outline-none focus:ring-2 focus:ring-white"
                  aria-label="View RERA Certificate"
                >
                  View RERA Certificate
                  <img
                    src="/icons/maki_arrow.png"
                    alt="Arrow icon"
                    className="size-4 ml-1"
                    loading="lazy"
                  />
                </button>
              </div>
              <img
                src="/icons/qr-code.png"
                alt="RERA QR code"
                className="size-8"
                loading="lazy"
              />
            </div>

            <div className="absolute top-[30vh] left-[3vw] p-2 z-20 bg-[#17262A]">
              <TypewriterEffect words={words} />
            </div>

            <div className="absolute top-[37vh] left-[3vw] z-20">
              <h3 className="text-white text-lg uppercase">
                DESIGNED FOR THE SELECT FEW
              </h3>
            </div>
          </div>

          {/* Desktop Content */}
          <div className="relative z-10 hidden lg:flex flex-col items-center justify-start gap-10 flex-grow">
            <div className="w-full flex flex-col justify-center items-center">
              <div className="flex gap-3 mt-8 ml-[12rem]">
                <div className="flex flex-col leading-2">
                  <h2 className="text-white font-semibold text-xl">
                    RERA No. P521 0008 0562
                  </h2>
                  <button
                    onClick={handleCertificateClick}
                    className="text-xs flex items-center text-white hover:underline focus:outline-none focus:ring-2 focus:ring-white"
                    aria-label="View RERA Certificate"
                  >
                    View RERA Certificate
                    <img
                      src="/icons/maki_arrow.png"
                      alt="Arrow icon"
                      className="size-4 ml-1"
                      loading="lazy"
                    />
                  </button>
                </div>
                <img
                  src="/icons/qr-code.png"
                  alt="RERA QR code"
                  className="size-14"
                  loading="lazy"
                />
              </div>
            </div>

            <div className="absolute top-[34vh] left-[8vw] py-2 px-4 z-20 bg-[#17262A]">
              <TypewriterEffect words={words} />
            </div>

            <div className="absolute top-[44vh] left-[8vw] z-20">
              <h3 className="text-white font-bold text-4xl uppercase">
                DESIGNED FOR THE SELECT FEW
              </h3>
            </div>
          </div>
        </>
      )}

      {/* Unmute Button - Shows when video is playing and muted */}
      {currentSlide === 2 && isVideoMuted && (
        <button
          onClick={handleUnmute}
          className="fixed bottom-24 lg:bottom-12 left-1/2 transform -translate-x-1/2 z-50 bg-white/90 hover:bg-white text-black px-6 py-3 rounded-full flex items-center gap-2 shadow-lg transition-all duration-300 hover:scale-105"
          aria-label="Unmute video"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
            <line x1="23" y1="9" x2="17" y2="15" />
            <line x1="17" y1="9" x2="23" y2="15" />
          </svg>
          <span className="font-semibold">Tap to Unmute</span>
        </button>
      )}

      {/* Action Buttons - Always Visible */}
      <div className="fixed flex justify-between w-full lg:w-fit lg:flex-col lg:gap-3 -bottom-[2px] lg:bottom-6 lg:right-12 z-50">
        {/* Call Button */}
        <a
          href="tel:+919129292626"
          target="_blank"
          rel="noopener noreferrer"
          className="block"
          aria-label="Call sales team"
        >
          <img
            src="/icons/unico-hero-call.png"
            alt="Call button (mobile)"
            className="w-full lg:hidden"
            loading="lazy"
          />
          <img
            src="/icons/instant-callback.png"
            alt="Call button (desktop)"
            className="hidden lg:block w-12"
            loading="lazy"
          />
        </a>

        {/* WhatsApp Button - FIXED URL */}
        <a
          href="https://wa.me/919129292626" // Properly formatted number
          target="_blank"
          rel="noopener noreferrer"
          className="block"
          aria-label="Chat on WhatsApp"
        >
          <img
            src="/icons/mobile-cta-whatsapp.png"
            alt="WhatsApp button (mobile)"
            className="w-full lg:hidden"
            loading="lazy"
          />
          <img
            src="/icons/uniqo-whatsapp.png"
            alt="WhatsApp button (desktop)"
            className="hidden lg:block w-8 lg:w-12"
            loading="lazy"
          />
        </a>
      </div>
    </div>
  );
};

export default Hero;
