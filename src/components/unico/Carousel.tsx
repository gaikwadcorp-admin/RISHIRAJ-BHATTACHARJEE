import React from "react";
import { DownloadFormDialog } from "@/components/DownloadFormDialog";
import { handleSubmitWithCRM } from "@/lib/submitToCRM";

interface Image {
  name: string;
  imgUrl: string;
}

interface CarouselProps {
  images: Image[];
  showPlans?: boolean;
}

const Carousel: React.FC<CarouselProps> = ({ images, showPlans = false }) => {
  const [currentIndex, setCurrentIndex] = React.useState(0);

  const nextImage = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentIndex(
      (prevIndex) => (prevIndex - 1 + images.length) % images.length
    );
  };

  const handleSubmit = (
    formData: { name: string; mobile: string; email: string },
    fileType: "brochure" | "siteplan"
  ) => {
    handleSubmitWithCRM(formData, fileType);
  };

  const checkboxLabel = (
    <>
      I authorise Gaikwad Corp & its representatives to contact me with updates
      and notifications via Email/SMS/What'sApp/Call. This will override
      DND/NDNC.
      <br />
      <br />
      By submitting your details you agree to the Terms & Conditions
    </>
  );

  const currentImage = images[currentIndex];

  return (
    <div className="flex flex-col gap-4 items-center justify-center">
      <h2 className="text-lg font-medium text-white text-center mt-6">
        {currentImage.name}
      </h2>
      <div className={`carousel-container relative w-full max-w-[600px] overflow-hidden mx-auto ${!showPlans ? "blur-carousel-images" : ""}`} >
        <div
          className="carousel-content flex transition-transform duration-500 ease-in-out"
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
        >
          {images.map((image, index) => (
            <div key={index} className="carousel-item flex-shrink-0 w-full">
              <img
                src={image.imgUrl}
                alt={`Image ${index + 1}`}
                className="w-full h-auto object-contain"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>
      {/* Carousel Navigation */}
      <div className="flex gap-3">
        <button onClick={prevImage} aria-label="Previous image">
          <img
            src="/icons/comp-proj-left-arrow.png"
            alt="Previous"
            className="w-16"
            loading="lazy"
          />
        </button>
        <button onClick={nextImage} aria-label="Next image">
          <img
            src="/icons/comp-proj-right-arrow.png"
            alt="Next"
            className="w-16"
            loading="lazy"
          />
        </button>
      </div>
      <DownloadFormDialog
        triggerText="Download Brochure"
        dialogTitle="Personal Details"
        onSubmit={(formData) => handleSubmit(formData, "brochure")}
        checkboxLabel={checkboxLabel}
        buttonClassName="bg-white text-black w-full px-4 py-3 rounded-lg text-nowrap lg:mr-12 mt-4"
        dialogContentClassName="w-[90%]"
      />
      <DownloadFormDialog
        triggerText="Download Site Plan"
        dialogTitle="Personal Details"
        onSubmit={(formData) => handleSubmit(formData, "siteplan")}
        checkboxLabel={checkboxLabel}
        buttonClassName="bg-white text-black w-full px-4 py-3 rounded-lg text-nowrap lg:mr-12 mt-4"
        dialogContentClassName="w-[90%]"
      />
    </div>
  );
};

export default Carousel;
