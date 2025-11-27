import React, { useState, useRef, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog";
import { InputWithIcon } from "../ui/InputWithIcon";
import { Separator } from "@radix-ui/react-select";
import { CheckBox, CheckBoxLabel } from "../ui/checkbox";
import { Maximize2, X } from "lucide-react";

const UnitCard = React.memo(
  ({
    name,
    imgUrl,
    isViewed,
    setIsViewed,
  }: {
    name: string;
    imgUrl: string;
    isViewed: boolean;
    setIsViewed: React.Dispatch<React.SetStateAction<boolean>>;
  }) => {
    const [isHovered, setIsHovered] = useState(false);
    const [rotateX, setRotateX] = useState(0);
    const [rotateY, setRotateY] = useState(0);
    const [isEnlarged, setIsEnlarged] = useState(false);
    const [scale, setScale] = useState(1);
    
    // NEW: Dragging states
    const [isDragging, setIsDragging] = useState(false);
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const dragStart = useRef({ x: 0, y: 0 });
    const imgContainerRef = useRef<HTMLDivElement>(null);
    
    const cardRef = useRef<HTMLDivElement>(null);

    const handleMouseMove = (
      e: React.MouseEvent<HTMLDivElement, MouseEvent>
    ) => {
      if (!cardRef.current || isEnlarged) return;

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
      if (isEnlarged) return;
      setIsHovered(false);
      setRotateX(0);
      setRotateY(0);
    };

    // NEW: Dragging functions
    const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
      if (scale <= 1) return; // Only allow drag when zoomed in
      e.preventDefault();
      setIsDragging(true);
      dragStart.current = {
        x: e.clientX - position.x,
        y: e.clientY - position.y,
      };
      document.body.style.userSelect = 'none'; // Prevent text selection during drag
    };

    const handleImageMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
      if (!isDragging || scale <= 1) return;
      e.preventDefault();
      const newX = e.clientX - dragStart.current.x;
      const newY = e.clientY - dragStart.current.y;
      setPosition({ x: newX, y: newY });
    };

    const handleMouseUpOrLeave = (e: React.MouseEvent<HTMLDivElement>) => {
      if (isDragging) {
        e.preventDefault();
        setIsDragging(false);
        document.body.style.userSelect = 'auto'; // Re-enable text selection
      }
    };

    // Updated wheel handler to reset position when zooming back to 1x
    interface WheelEventWithPreventDefault
      extends React.WheelEvent<HTMLDivElement> {
      preventDefault(): void;
    }

    const handleWheel = (e: WheelEventWithPreventDefault) => {
      e.preventDefault();
      const delta: number = e.deltaY;
      const zoomSensitivity: number = 0.001;

      setScale((prevScale: number) => {
        let newScale: number = prevScale - delta * zoomSensitivity;
        
        const minZoom = 0.5;
        const maxZoom = 4;
        
        if (newScale < minZoom) newScale = minZoom;
        if (newScale > maxZoom) newScale = maxZoom;
        
        // Reset position when zoom level reaches 1 or below
        if (newScale <= 1) {
          setPosition({ x: 0, y: 0 });
        }
        
        return newScale;
      });
    };

    const handleMaximizeClick = () => {
      setIsEnlarged(true);
      setScale(1);
      setPosition({ x: 0, y: 0 }); // Reset position
      document.body.style.overflow = "hidden";
    };

    const handleCloseEnlarged = () => {
      setIsEnlarged(false);
      setScale(1);
      setPosition({ x: 0, y: 0 }); // Reset position
      setIsDragging(false); // Reset dragging state
      document.body.style.overflow = "auto";
      document.body.style.userSelect = 'auto'; // Ensure text selection is restored
      setRotateX(0);
      setRotateY(0);
      setIsHovered(false);
    };

    // Add global mouse event listeners for dragging
    useEffect(() => {
      if (!isEnlarged) return;

      const handleGlobalMouseMove = (e: MouseEvent) => {
        if (!isDragging || scale <= 1) return;
        e.preventDefault();
        const newX = e.clientX - dragStart.current.x;
        const newY = e.clientY - dragStart.current.y;
        setPosition({ x: newX, y: newY });
      };

      const handleGlobalMouseUp = (e: MouseEvent) => {
        if (isDragging) {
          e.preventDefault();
          setIsDragging(false);
          document.body.style.userSelect = 'auto';
        }
      };

      if (isDragging) {
        document.addEventListener('mousemove', handleGlobalMouseMove);
        document.addEventListener('mouseup', handleGlobalMouseUp);
      }

      return () => {
        document.removeEventListener('mousemove', handleGlobalMouseMove);
        document.removeEventListener('mouseup', handleGlobalMouseUp);
      };
    }, [isDragging, scale]);

    return (
      <>
        <div
          ref={cardRef}
          className="relative group perspective-1000 w-full"
          onMouseEnter={() => !isEnlarged && setIsHovered(true)}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
        >
          <div
            className="relative bg-black/20 backdrop-blur-xl border border-white/10 rounded-lg p-2 transition-all duration-300 ease-out shadow-2xl w-full"
            style={{
              transformStyle: "preserve-3d",
              transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(${
                isHovered ? 1.05 : 1
              })`,
            }}
          >
            <div className="relative flex flex-col items-center justify-center gap-4 w-full">
              <div className="flex items-center w-full relative">
                <h2 className="font-medium text-white w-full text-center">
                  {name}
                </h2>
                {isViewed && (
                  <Maximize2
                    className="text-white absolute right-2 size-5 cursor-pointer hover:scale-110 transition-transform"
                    onClick={handleMaximizeClick}
                  />
                )}
              </div>

              <div className="relative w-full flex justify-center">
                <img
                  src={imgUrl}
                  alt={name}
                  loading="lazy"
                  className={`w-full h-auto rounded-lg transition-all duration-500 ${
                    isViewed ? "blur-0" : "blur-[4px]"
                  }`}
                  style={{
                    transform: isHovered
                      ? "translateZ(30px)"
                      : "translateZ(0px)",
                  }}
                />
                {!isViewed && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/20 rounded-lg">
                    <Dialog>
                      <DialogTrigger
                        className="bg-white rounded-md px-6 py-2 text-black"
                        aria-label="View and download"
                      >
                        View
                      </DialogTrigger>
                      <DialogContent className="">
                        <DialogHeader>
                          <DialogTitle className="bg-[#24343B] text-center text-white font-semibold text-xl rounded-t-lg p-4">
                            Personal Details
                          </DialogTitle>
                          <DialogDescription className="flex flex-col items-center justify-center gap-6 p-6">
                            <div>
                              <p className="text-base font-medium">
                                Please fill the required fields
                              </p>
                            </div>
                            <div className="flex flex-col gap-3 lg:w-[58vw] xl:w-[28vw]">
                              <InputWithIcon
                                icon={
                                  <img
                                    src="/icons/user.png"
                                    alt="User Icon"
                                    className="w-5 h-5"
                                    loading="lazy"
                                  />
                                }
                                placeholder="Name"
                                className=""
                              />
                              <InputWithIcon
                                icon={
                                  <img
                                    src="/icons/phone.png"
                                    alt="User Icon"
                                    className="w-5 h-5"
                                    loading="lazy"
                                  />
                                }
                                placeholder="Whatsapp No."
                                className=""
                              />
                              <InputWithIcon
                                icon={
                                  <img
                                    src="/icons/mail.png"
                                    alt="User Icon"
                                    className="w-5 h-5"
                                    loading="lazy"
                                  />
                                }
                                placeholder="Email"
                                className=""
                              />
                            </div>
                          </DialogDescription>
                        </DialogHeader>
                        <Separator className="border-t border-gray-300 dark:border-gray-700" />
                        <DialogFooter className="">
                          <CheckBox className="">
                            <CheckBoxLabel>
                              I authorise Gaikwad Corp & its representatives to
                              contact me with updates and notifications via
                              Email/SMS/What'sApp/Call. This will override
                              DND/NDNC.
                              <br />
                              <br />
                              By submitting your details you agree to the Terms
                              & Conditions
                            </CheckBoxLabel>
                          </CheckBox>
                          <button
                            className="bg-[#E74238] w-fit mx-auto text-white px-4 py-2 text-nowrap rounded-md mt-8"
                            onClick={() => setIsViewed(true)}
                          >
                            Submit
                          </button>
                        </DialogFooter>
                      </DialogContent>
                    </Dialog>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Updated Enlarged Image Modal with Dragging */}
        {isEnlarged && (
          <div
            className="fixed inset-0 z-[9999] bg-black/80 backdrop-blur-sm flex items-center justify-center overflow-hidden"
            onClick={handleCloseEnlarged}
            onWheel={handleWheel}
          >
            {/* Close button */}
            <button
              className="absolute top-4 right-4 z-[10000] bg-white/10 hover:bg-white/20 rounded-full p-2 transition-colors"
              onClick={handleCloseEnlarged}
            >
              <X className="w-6 h-6 text-white" />
            </button>

            {/* Zoom level indicator */}
            <div className="absolute top-4 left-4 z-[10000] bg-white/10 backdrop-blur-sm rounded-lg px-3 py-2">
              <span className="text-white text-sm font-medium">
                {Math.round(scale * 100)}%
              </span>
            </div>

            {/* Title */}
            <h3 className="absolute top-20 left-1/2 transform -translate-x-1/2 text-white text-xl font-medium z-[10000]">
              {name}
            </h3>

            {/* Zoomable and Draggable image container */}
            <div
              ref={imgContainerRef}
              className="transition-transform duration-100 ease-out select-none"
              onClick={(e) => e.stopPropagation()}
              onMouseDown={handleMouseDown}
              onMouseMove={handleImageMouseMove}
              onMouseUp={handleMouseUpOrLeave}
              onMouseLeave={handleMouseUpOrLeave}
              style={{
                transform: `scale(${scale}) translate(${position.x}px, ${position.y}px)`,
                transformOrigin: "center center",
                cursor: scale > 1 ? (isDragging ? 'grabbing' : 'grab') : 'zoom-in',
              }}
            >
              <img
                src={imgUrl}
                alt={name}
                className="object-contain rounded-lg shadow-2xl"
                loading="lazy"
                style={{
                  maxWidth: "80vw",
                  maxHeight: "75vh",
                }}
                draggable={false} // Prevent default image dragging
              />
            </div>

            {/* Updated Instructions */}
            <p className="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-white/70 text-sm text-center z-[10000]">
              Scroll to zoom • {scale > 1 ? 'Drag to explore • ' : ''}Click outside to close
            </p>
          </div>
        )}
      </>
    );
  }
);
UnitCard.displayName = "UnitCard";

export default UnitCard;
