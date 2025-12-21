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
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);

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
          })
          .catch(() => {
            // Autoplay was prevented (mobile browsers)
            // Video will start on first user interaction with the scene
            setIsPlaying(false);
          });
      }

      // Listen for play/pause events
      const handlePlay = () => setIsPlaying(true);
      const handlePause = () => setIsPlaying(false);

      video.addEventListener('play', handlePlay);
      video.addEventListener('pause', handlePause);

      return () => {
        video.removeEventListener('play', handlePlay);
        video.removeEventListener('pause', handlePause);
      };
    }

    // Listen for fullscreen changes
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);

    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
    };
  }, [title]);

  const handleSceneClick = () => {
    const video = videoRef.current;
    if (video && !hasInteracted) {
      setHasInteracted(true);
      video.play().catch((error) => {
        console.error('Error playing video:', error);
      });
    }
  };

  const toggleFullscreen = () => {
    const container = sceneRef.current;
    if (!container) return;

    if (!document.fullscreenElement) {
      container.requestFullscreen().catch((err) => {
        console.error('Error attempting to enable fullscreen:', err);
      });
    } else {
      document.exitFullscreen();
    }
  };

  return (
    <div
      ref={sceneRef}
      className="relative w-full aspect-video rounded-xl overflow-hidden shadow-lg"
      onClick={handleSceneClick}
    >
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
        <a-camera look-controls="magicWindowTrackingEnabled: false">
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

      {/* Fullscreen button */}
      {isPlaying && (
        <button
          onClick={toggleFullscreen}
          className="absolute top-4 right-4 bg-black/50 hover:bg-black/70 text-white p-3 rounded-lg transition-all z-20"
          aria-label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
        >
          {isFullscreen ? (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
            </svg>
          )}
        </button>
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
