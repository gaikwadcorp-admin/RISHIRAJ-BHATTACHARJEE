import React, { useState, useRef } from "react";

interface Video3DCardProps {
  videoSrc: string;
}

const Video3DCard = ({ videoSrc }: Video3DCardProps) => {
  const [isHovered, setIsHovered] = useState(false);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    if (!cardRef.current) return;

    const card = cardRef.current;
    const rect = card.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const mouseX = e.clientX - centerX;
    const mouseY = e.clientY - centerY;

    const rotateXValue = (mouseY / (rect.height / 2)) * -15;
    const rotateYValue = (mouseX / (rect.width / 2)) * 15;

    setRotateX(rotateXValue);
    setRotateY(rotateYValue);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setRotateX(0);
    setRotateY(0);
  };

  return (
    <div className="w-[40%] xl:w-[35%] 2xl:w-[25%] flex flex-col justify-between">
      <div
        ref={cardRef}
        className="relative group perspective-1000"
        onMouseEnter={() => setIsHovered(true)}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        {/* Glow effect background */}
        <div className="absolute -inset-0.5 bg-gradient-to-r from-[#ff0000] via-[#ea3939] to-[#f76f6f] rounded-lg blur opacity-30 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>

        {/* Main card container */}
        <div
          className="relative bg-black/20 backdrop-blur-xl border border-white/10 rounded-lg p-2 transition-all duration-300 ease-out shadow-2xl"
          style={{
            transformStyle: "preserve-3d",
            transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(${
              isHovered ? 1.05 : 1
            })`,
          }}
        >
          {/* Video element */}
          <video
            controls
            className="w-full h-auto object-fill rounded-lg relative z-10 transition-all duration-300"
            style={{
              transform: isHovered ? "translateZ(30px)" : "translateZ(0px)",
            }}
          >
            <source src={videoSrc} type="video/mp4" />
          </video>

          {/* Subtle inner glow */}
          <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-white/5 to-transparent pointer-events-none"></div>
        </div>

        {/* Dynamic light reflection based on mouse position */}
        <div
          className="absolute inset-0 rounded-lg pointer-events-none transition-opacity duration-300"
          style={{
            background: `linear-gradient(${
              45 + rotateY
            }deg, transparent 0%, rgba(255,255,255,0.1) 50%, transparent 100%)`,
            opacity: isHovered ? 0.6 : 0,
          }}
        ></div>

        {/* Floating particles effect */}
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              className={`absolute w-1 h-1 bg-white/30 rounded-full transition-all duration-1000 ${
                isHovered ? "opacity-100 animate-pulse" : "opacity-0"
              }`}
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${i * 200}ms`,
                transform: `translateZ(${Math.random() * 20}px)`,
              }}
            ></div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Video3DCard;
