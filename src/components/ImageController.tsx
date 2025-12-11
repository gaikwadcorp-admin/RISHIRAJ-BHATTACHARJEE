import { ChevronLeft, ChevronRight } from 'lucide-react';
import { memo, useMemo } from "react";

interface ImageControllerProps {
  current: number;
  setCurrent: (index: number) => void;
  images: string[];
  visibleCount?: number;
}

const ImageController = memo(({
  current,
  setCurrent,
  images,
  visibleCount = 3,
}: ImageControllerProps) => {
  const total = images.length;

  const prev = () => setCurrent((current - 1 + total) % total);
  const next = () => setCurrent((current + 1) % total);

  const getVisibleImages = useMemo(() => {
    const start = Math.max(0, current - Math.floor(visibleCount / 2));
    return Array.from({ length: visibleCount }, (_, i) => {
      const idx = (start + i) % total;
      return { src: images[idx], index: idx };
    });
  }, [current, images, visibleCount, total]);

  return (
    <div className="relative w-full flex items-center justify-center overflow-hidden max-w-4xl h-[10vh] md:h-[12vh] 2xl:h-[10vh]">
      <button onClick={prev} className="cursor-pointer absolute left-0 h-full bg-red-600 w-8 md:w-10 flex items-center justify-center text-white z-10" aria-label="Previous">
        <ChevronLeft />
      </button>
      <div className="flex gap-4 overflow-hidden px-12 w-full justify-center">
        {getVisibleImages.map(({ src, index }) => (
          <div
            key={index}
            onClick={() => setCurrent(index)}
            className={`w-[150px] h-[100px] md:h-[12vh] flex-shrink-0 rounded overflow-hidden cursor-pointer transition-all ${index === current ? 'border-2 border-blue-500 opacity-100' : 'opacity-70'}`}
          >
            <img loading="lazy" src={src} alt={`carousel-${index}`} className="w-full h-full object-cover" />
          </div>
        ))}
      </div>
      <button onClick={next} className="cursor-pointer absolute right-0 h-full bg-red-600 w-8 md:w-10 flex items-center justify-center text-white z-10" aria-label="Next">
        <ChevronRight />
      </button>
    </div>
  );
});

export default ImageController;
