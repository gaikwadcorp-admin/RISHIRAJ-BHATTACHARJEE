import { ContainerTextFlip } from "@/components/ui/container-text-flip";
import { flats } from "@/components/unico/data";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { DownloadFormDialog } from "@/components/DownloadFormDialog";
import { handleSubmitWithCRM } from "@/lib/submitToCRM";
import Video3DCard from "./components/Video3DCard";
import { LoadingOverlay } from "@/components/LoadingOverlay";

const Flats = React.lazy(() => import("@/components/unico/Flats"));

const Description = () => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (
    formData: { name: string; mobile: string; email: string },
    fileType: "brochure" | "siteplan"
  ) => {
    setLoading(true);

    try {
      await handleSubmitWithCRM(formData, fileType);

      // Wait 3 seconds for GTM to fire before navigating
      setTimeout(() => {
        setLoading(false);
        navigate("/thankyou");
      }, 3000);
    } catch (error) {
      console.error("Submit error:", error);
      setLoading(false);
    }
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

  return (
    <div className="montserrat-regular">
      <div className="relative bg-[url('/gray-pattern.png')] bg-[length:1500px_900px] bg-repeat bg-bottom px-[20px] py-12">
        <div className="absolute inset-0 bg-black opacity-10"></div>
        <div className="relative z-10">
          <div className="text-center uppercase text-3xl flex items-center justify-center">
            <h2 className="text-3xl lg:text-7xl font-bold mr-6">Live</h2>
            <ContainerTextFlip words={["elevated", "spacious", "exclusive", "luxurious"]} />
          </div>

          {/* Mobile & Tabs */}
          <div className="lg:hidden flex flex-col gap-6 py-8 sm:px-12">
            <p className="text-sm md:mx-24">
              <p className="pt-2">
                Introducing{" "}
                <span className="font-semibold text-[#17262A]">GAIKWAD UNICO</span>{" "}
                — a towering{" "}
                <span className="font-semibold text-[#17262A]">28-Storey</span>{" "}
                landmark in{" "}
                <span className="font-semibold text-[#17262A]">Ravet</span> where
                luxury isn't just a label, it's a lived experience. Designed
                exclusively as a{" "}
                <span className="font-semibold text-[#17262A]">3BHK-only</span>{" "}
                address, UNICO redefines what it means to come home — with
                expansive layouts ranging from{" "}
                <span className="font-semibold text-[#17262A]">
                  970 to 1201 Sq.Ft, 4 bathrooms, and a rare Walk-In Wardrobe
                </span>{" "}
                that adds a boutique touch to everyday living.
              </p>

              <p className="pt-2">
                Strategically located just{" "}
                <span className="font-semibold text-[#17262A]">
                  1 minute from the Mumbai-Pune Expressway, and within 15 minutes
                  of Hinjewadi and Baner
                </span>
                , UNICO brings the city's conveniences closer while keeping the
                noise at bay. Whether you are re heading to work, school, or the
                airport — you're always ahead of time.
              </p>

              <p className="pt-2">
                Step inside and discover a lifestyle carefully curated to elevate
                your every day. Rejuvenate in the{" "}
                <span className="font-semibold text-[#17262A]">Swimming Pool</span>,
                reconnect with nature in the{" "}
                <span className="font-semibold text-[#17262A]">Zen Garden</span>,
                challenge your friends to a quick match at the{" "}
                <span className="font-semibold text-[#17262A]">
                  Box Cricket Turf
                </span>
                , or stay active in the fully equipped{" "}
                <span className="font-semibold text-[#17262A]">Fitness Center</span>
                . And for everything else — from evening walks to weekend catchups
                — the landscaped open spaces offer the perfect backdrop.
              </p>

              <p className="pt-2">
                With{" "}
                <span className="font-semibold text-[#17262A]">
                  Vastu-Certified
                </span>{" "}
                layouts, premium specifications, high-speed elevators, and
                security systems that ensure peace of mind, every inch of UNICO is
                built with purpose and perfection.
              </p>

              <p className="pt-2">
                This isn't just a home. It's a move towards more —{" "}
                <span className="font-medium italic text-[#17262A]">
                  more comfort, more space, more life.
                </span>
              </p>
            </p>

            <div className="flex flex-col gap-4 md:mx-24">
              <h2 className="text-lg font-medium">Configuration</h2>
              <div className="grid grid-cols-1 gap-x-4 gap-y-3 sm:gap-8 sm:gap-y-12">
                {flats.map((flat, index) => (
                  <Flats
                    key={index}
                    name={flat.name}
                    carpetArea={flat.carpetArea}
                  />
                ))}
              </div>
              <DownloadFormDialog
                triggerText="Download Brochure"
                dialogTitle="Personal Details"
                onSubmit={(formData) => handleSubmit(formData, "brochure")}
                checkboxLabel={checkboxLabel}
                buttonClassName="bg-[#E74238] text-white px-4 py-3 rounded-lg text-nowrap lg:mr-12 mt-4"
                dialogContentClassName="w-[90%]"
              />
              <DownloadFormDialog
                triggerText="Download Site Plan"
                dialogTitle="Personal Details"
                onSubmit={(formData) => handleSubmit(formData, "siteplan")}
                checkboxLabel={checkboxLabel}
                buttonClassName="bg-[#E74238] text-white px-4 py-3 rounded-lg text-nowrap lg:mr-12 mt-4"
                dialogContentClassName="w-[90%]"
              />
            </div>

            <video controls className="mx-8 sm:w-1/2 sm:mx-auto rounded-lg!">
              <source src="https://uzr97v9vcfmxyotz.public.blob.vercel-storage.com/unico-description.mp4" type="video/mp4" />
            </video>
          </div>

          {/* Web */}
          <div className="hidden lg:flex lg:mx-20 mx-24 gap-8 py-12 justify-center items-stretch">
            {/* 3D Video Card */}
            <Video3DCard videoSrc={"https://uzr97v9vcfmxyotz.public.blob.vercel-storage.com/unico-description.mp4"} />

            {/* Text column */}
            <div className="w-[50%] flex flex-col justify-between">
              {/* Text */}
              <p className="text-sm mb-4">
                <p className="pt-2">
                  Introducing{" "}
                  <span className="font-semibold text-[#17262A]">
                    GAIKWAD UNICO
                  </span>{" "}
                  — a towering{" "}
                  <span className="font-semibold text-[#17262A]">28-Storey</span>{" "}
                  landmark in{" "}
                  <span className="font-semibold text-[#17262A]">Ravet</span> where
                  luxury isn't just a label, it's a lived experience. Designed
                  exclusively as a{" "}
                  <span className="font-semibold text-[#17262A]">3BHK-only</span>{" "}
                  address, UNICO redefines what it means to come home — with
                  expansive layouts ranging from{" "}
                  <span className="font-semibold text-[#17262A]">
                    970 to 1201 Sq.Ft, 4 bathrooms, and a rare Walk-In Wardrobe
                  </span>{" "}
                  that adds a boutique touch to everyday living.
                </p>

                <p className="pt-2">
                  Strategically located just{" "}
                  <span className="font-semibold text-[#17262A]">
                    1 minute from the Mumbai-Pune Expressway, and within 15
                    minutes of Hinjewadi and Baner
                  </span>
                  , UNICO brings the city's conveniences closer while keeping the
                  noise at bay. Whether you are re heading to work, school, or the
                  airport — you're always ahead of time.
                </p>

                <p className="pt-2">
                  Step inside and discover a lifestyle carefully curated to
                  elevate your every day. Rejuvenate in the{" "}
                  <span className="font-semibold text-[#17262A]">
                    Swimming Pool
                  </span>
                  , reconnect with nature in the{" "}
                  <span className="font-semibold text-[#17262A]">Zen Garden</span>,
                  challenge your friends to a quick match at the{" "}
                  <span className="font-semibold text-[#17262A]">
                    Box Cricket Turf
                  </span>
                  , or stay active in the fully equipped{" "}
                  <span className="font-semibold text-[#17262A]">
                    Fitness Center
                  </span>
                  . And for everything else — from evening walks to weekend
                  catchups — the landscaped open spaces offer the perfect
                  backdrop.
                </p>

                <p className="pt-2">
                  With{" "}
                  <span className="font-semibold text-[#17262A]">
                    Vastu-Certified
                  </span>{" "}
                  layouts, premium specifications, high-speed elevators, and
                  security systems that ensure peace of mind, every inch of UNICO
                  is built with purpose and perfection.
                </p>

                <p className="pt-2">
                  This isn't just a home. It's a move towards more —{" "}
                  <span className="font-medium italic text-[#17262A]">
                    more comfort, more space, more life.
                  </span>
                </p>
              </p>

              {/* Configurations */}
              <div className="flex flex-col gap-4 mt-6">
                <h2 className="text-xl font-bold uppercase">Configurations</h2>

                <div className="grid grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-x-12 gap-y-8 lg:gap-y-2 w-fit">
                  {flats.map((flat, index) => (
                    <Flats
                      key={index}
                      name={flat.name}
                      carpetArea={flat.carpetArea}
                    />
                  ))}
                </div>
                <div className="flex gap-12 lg:gap-0">
                  <DownloadFormDialog
                    triggerText="Download Brochure"
                    dialogTitle="Personal Details"
                    onSubmit={(formData) => handleSubmit(formData, "brochure")}
                    checkboxLabel={checkboxLabel}
                    buttonClassName="bg-[#E74238] text-white px-8 py-3 rounded-lg text-nowrap lg:mr-12 mt-4 cursor-pointer"
                    dialogContentClassName=""
                  />
                  <DownloadFormDialog
                    triggerText="Download Site Plan"
                    dialogTitle="Personal Details"
                    onSubmit={(formData) => handleSubmit(formData, "siteplan")}
                    checkboxLabel={checkboxLabel}
                    buttonClassName="bg-[#E74238] text-white px-8 py-3 rounded-lg text-nowrap lg:mr-12 mt-4 cursor-pointer"
                    dialogContentClassName=""
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Loading Overlay */}
      {loading && <LoadingOverlay message="Please wait..." />}
    </div>
  );
};

export default Description;
