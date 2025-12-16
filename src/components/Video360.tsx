import 'aframe';
import { useEffect, useRef, useState } from 'react';



interface Video360Props {
  src: string;
  title: string;
}

const Video360 = ({ src, title }: Video360Props) => {
  const sceneRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showPlayButton, setShowPlayButton] = useState(true);

  useEffect(() => {
    // Ensure A-Frame is properly initialized
    if (sceneRef.current) {
      const scene = sceneRef.current.querySelector('a-scene');
      if (scene && !(scene as any).hasLoaded) {
        (scene as any).addEventListener('loaded', () => {
          console.log('A-Frame scene loaded for:', title);
        });
      }
    }

    // Try to autoplay (will work on desktop, fail on mobile)
    const video = videoRef.current;
    if (video) {
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            // Autoplay started successfully
            setIsPlaying(true);
            setShowPlayButton(false);
          })
          .catch(() => {
            // Autoplay was prevented (mobile browsers)
            setIsPlaying(false);
            setShowPlayButton(true);
          });
      }

      // Listen for play/pause events
      const handlePlay = () => {
        setIsPlaying(true);
        setShowPlayButton(false);
      };
      const handlePause = () => setIsPlaying(false);

      video.addEventListener('play', handlePlay);
      video.addEventListener('pause', handlePause);

      return () => {
        video.removeEventListener('play', handlePlay);
        video.removeEventListener('pause', handlePause);
      };
    }
  }, [title]);

  const handlePlayClick = () => {
    const video = videoRef.current;
    if (video) {
      video.play().then(() => {
        setIsPlaying(true);
        setShowPlayButton(false);
      }).catch((error) => {
        console.error('Error playing video:', error);
      });
    }
  };

  return (
    <div ref={sceneRef} className="relative w-full aspect-video rounded-xl overflow-hidden shadow-lg">
      {/* @ts-ignore */}
      <a-scene
        embedded
        vr-mode-ui="enabled: false"
        loading-screen="enabled: false"
        renderer="antialias: true; colorManagement: true; sortObjects: true; physicallyCorrectLights: true; maxCanvasWidth: 1920; maxCanvasHeight: 1920;"
      >
        {/* @ts-ignore */}
        <a-assets>
          <video
            ref={videoRef}
            id={`video360-${title.replace(/\s+/g, '-').toLowerCase()}`}
            src={src}
            loop
            muted
            playsInline
            crossOrigin="anonymous"
            preload="auto"
            webkit-playsinline="true"
          />
          {/* @ts-ignore */}
        </a-assets>
        {/* @ts-ignore */}
        <a-videosphere
          src={`#video360-${title.replace(/\s+/g, '-').toLowerCase()}`}
          rotation="0 -130 0"
        />
        {/* @ts-ignore */}
        <a-camera>
          {/* @ts-ignore */}
          <a-cursor
            color="#E74238"
            opacity="0.5"
            scale="0.5 0.5 0.5"
          />
          {/* @ts-ignore */}
        </a-camera>
        {/* @ts-ignore */}
      </a-scene>

      {/* Play button overlay for mobile */}
      {showPlayButton && (
        <div
          className="absolute inset-0 flex items-center justify-center bg-black/50 cursor-pointer z-10"
          onClick={handlePlayClick}
        >
          <div className="bg-white/90 rounded-full p-6 hover:bg-white transition-all transform hover:scale-110">
            <svg
              className="w-16 h-16 text-[#E74238]"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
        </div>
      )}

      {/* Title overlay */}
      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
        <h3 className="text-white text-lg font-semibold montserrat-semibold">
          {title}
        </h3>
        <p className="text-white/80 text-sm montserrat-regular">
          {isPlaying ? 'Drag to explore • Pinch to zoom' : 'Tap to start exploring'}
        </p>
      </div>
    </div>
  );
};

export default Video360;
