import Video360 from "@/components/Video360";
import { useState } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const videos360 = [
  {
    id: "bedroom-1",
    title: "Bedroom 1",
    src: "https://uzr97v9vcfmxyotz.public.blob.vercel-storage.com/Bedroom%201.mp4",
  },
  {
    id: "bedroom-2",
    title: "Bedroom 2",
    src: "https://uzr97v9vcfmxyotz.public.blob.vercel-storage.com/Bedroom%202.mp4"
  },
  {
    id: "bedroom-3",
    title: "Bedroom 3",
    src: "https://uzr97v9vcfmxyotz.public.blob.vercel-storage.com/Bedroom%203.mp4",
  },
  {
    id: "kitchen-dining",
    title: "Kitchen & Dining",
    src: "https://uzr97v9vcfmxyotz.public.blob.vercel-storage.com/Kitchen%20%2B%20Dining.mp4",
  },
  {
    id: "hall",
    title: "Hall",
    src: "https://uzr97v9vcfmxyotz.public.blob.vercel-storage.com/Hall.mp4",
  },
  {
    id: "walk-in-wardrobe",
    title: "Walk-in Wardrobe",
    src: "https://uzr97v9vcfmxyotz.public.blob.vercel-storage.com/Walk%20In%20Wardrobe.mp4",
  },
];

const View360 = () => {
  const [selectedVideo, setSelectedVideo] = useState(videos360[0].id);

  const currentVideo = videos360.find((v) => v.id === selectedVideo) || videos360[0];

  return (
    <div className="montserrat-regular">
      {/* Mobile & Tablet */}
      <div className="lg:hidden px-[20px] py-12 bg-[url('/gray-pattern.png')] bg-[length:1500px_900px] bg-repeat bg-bottom relative">
        <div className="absolute inset-0 bg-black opacity-5"></div>
        <div className="relative z-10">
          <div className="text-center mb-8">
            <h2 className="text-3xl md:text-5xl font-bold uppercase mb-2">
              View in <span className="text-[#E74238]">360°</span>
            </h2>
            <p className="text-sm md:text-base text-gray-600 mt-2">
              Experience every corner of your future home
            </p>
          </div>

          {/* Mobile Dropdown */}
          <div className="mb-6">
            <Select
              value={selectedVideo}
              onValueChange={(val: string) => setSelectedVideo(val)}
            >
              <SelectTrigger className="w-full border-[#E74238] text-base">
                <SelectValue placeholder="Select a room" />
              </SelectTrigger>
              <SelectContent>
                {videos360.map((video) => (
                  <SelectItem key={video.id} value={video.id}>
                    {video.title}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Video Player */}
          <Video360 src={currentVideo.src} title={currentVideo.title} />

          {/* Info text */}
          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">
              Use your finger to drag and explore the 360° view
            </p>
          </div>
        </div>
      </div>

      {/* Desktop */}
      <div className="hidden lg:block px-[20px] py-16 bg-[url('/gray-pattern.png')] bg-[length:1500px_900px] bg-repeat bg-bottom relative">
        <div className="absolute inset-0 bg-black opacity-5"></div>
        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-5xl lg:text-7xl font-bold uppercase mb-4">
              View in <span className="text-[#E74238]">360°</span>
            </h2>
            <p className="text-lg text-gray-600">
              Experience every corner of your future home in immersive 360°
            </p>
          </div>

          {/* Tabs for Desktop */}
          <Tabs
            defaultValue={videos360[0].id}
            className="flex flex-col items-center justify-center gap-8"
            onValueChange={(val) => setSelectedVideo(val)}
          >
            <TabsList className="flex flex-wrap justify-center gap-2">
              {videos360.map((video) => (
                <TabsTrigger
                  key={video.id}
                  className="data-[state=active]:bg-[#E74238] data-[state=active]:text-white text-[#24343B] py-3 px-6 transition-all"
                  value={video.id}
                >
                  {video.title}
                </TabsTrigger>
              ))}
            </TabsList>

            {videos360.map((video) => (
              <TabsContent
                key={video.id}
                value={video.id}
                className="w-full max-w-5xl"
              >
                <Video360 src={video.src} title={video.title} />
              </TabsContent>
            ))}
          </Tabs>

          {/* Info text */}
          <div className="mt-8 text-center">
            <p className="text-gray-600">
              Click and drag to explore • Scroll to zoom • Full immersive experience
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default View360;
