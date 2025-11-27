import { InstagramCarousel } from "@/components/instagram-carousel";

const highlights = [
  {
    video: "/instagram/reel-1.mp4",
    // description: "Lorem ipsum dolor sit amet consectetur.",
  },
  {
    video: "/instagram/reel-2.mp4",
    // description: "Lorem ipsum dolor sit amet consectetur.",
  },
  {
    video: "/instagram/reel-3.mp4",
    // description: "Lorem ipsum dolor sit amet consectetur.",
  },
  {
    video: "/instagram/reel-4.mp4",
    // description: "Lorem ipsum dolor sit amet consectetur.",
  },
  {
    video: "https://uzr97v9vcfmxyotz.public.blob.vercel-storage.com/reel-5.mp4",
    // description: "Lorem ipsum dolor sit amet consectetur.",
  },
  {
    video: "https://uzr97v9vcfmxyotz.public.blob.vercel-storage.com/reel-6.mp4",
    // description: "Lorem ipsum dolor sit amet consectetur.",
  },
  {
    video: "https://uzr97v9vcfmxyotz.public.blob.vercel-storage.com/reel-7.mp4",
    // description: "Lorem ipsum dolor sit amet consectetur.",
  },
  {
    video: "https://uzr97v9vcfmxyotz.public.blob.vercel-storage.com/reel-8.mp4",
    // description: "Lorem ipsum dolor sit amet consectetur.",
  },
];



const InstagramHilight = () => {
  return (
    <div className="relative py-10 md:py-16 overflow-hidden">
      {/* Pattern Background */}
      <div className="absolute inset-0 bg-[url('/red-pattern.png')] bg-[length:1300px_750px] bg-repeat bg-bottom opacity-30 z-0" />

      {/* Content */}
      <div className="relative z-10 px-4 sm:px-6 md:px-8 flex flex-col items-center justify-center">
        <h2 className="text-[#24343B] text-xl md:text-2xl font-semibold text-center mb-10">
          Instagram Highlights
        </h2>
        <InstagramCarousel slides={highlights} />
      </div>
    </div>
  );
};

export default InstagramHilight;
