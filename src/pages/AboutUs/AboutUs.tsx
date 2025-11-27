import VideoPlayer from "@/components/VideoPlayer";

const AboutUs = () => {
  return (
    <div className="relative bg-gradient-to-r from-[#E64237E5] to-[#CE3631]">
      <div className="absolute inset-0 bg-[url('/gray-pattern.png')] bg-[length:1300px_750px] bg-repeat bg-center opacity-30"></div>

      {/* Content Layer */}
      <div className="relative py-12 z-10">
        {/* Glassmorphism Card mobile & tablets*/}
        <div className="lg:hidden flex flex-col gap-7 border border-white/15 backdrop-blur-[50px] shadow-[0_16.54px_33.03px_rgba(0,0,0,0.1)] bg-white/15 text-white rounded-2xl mx-6 sm:mx-18 md:mx-24 p-8 sm:px-12">
          <h2 className="text-center text-white text-xl md:text-2xl">
            About Us
          </h2>
          <p className="text-sm">
            Rooted in Pune, Gaikwad Corp creates premium residences that balance
            design, durability and value. We keep our portfolio selective so
            every home benefits from meticulous detailing, smart layouts and
            thoughtful amenities. Our culture is relationship-first—clear
            commitments, honest timelines and attentive service from booking to
            handover and beyond. The result is addresses that age gracefully and
            communities that feel looked after.
          </p>
          <hr />
          <div className="flex items-center justify-between">
            <div className="flex flex-col items-center justify-center gap-4">
              <h2 className="md:text-lg">State</h2>
              <h2 className="text-2xl">79+</h2>
            </div>
            <div className="flex flex-col items-center justify-center gap-4">
              <h2 className="md:text-lg">Homes To Buy</h2>
              <h2 className="text-2xl">1082</h2>
            </div>
            <div className="flex flex-col items-center justify-center gap-4">
              <h2 className="md:text-lg">Agents</h2>
              <h2 className="text-2xl">219+</h2>
            </div>
          </div>
          <hr />
          <div className="flex flex-col gap-5">
            <img
              src="/about-us-designer-heading.png"
              alt="heading"
              className=""
            />
            <div className="flex gap-2 sm:gap-8 mb-2 sm:items-center sm:justify-center">
              <img src="/MD-image.webp" alt="" className="w-1/2 sm:w-2/5" />
              <p className="text-sm sm:w-[40%]">
                Lorem ipsum dolor sit amet consectetur. Ac consequat at nec id
                turpis porttitor sed cras donec. Id ac molestie purus tincidunt
                in cras. Quis a lacus molestie praesent suspendisse ac tellus.
              </p>
            </div>
            <VideoPlayer
              thumbnailSrc="/video-frame.png"
              videoUrl="https://youtu.be/5hPtU8Jbpg0?si=VLbgJGtWoJBwby7I"
            />
          </div>
        </div>

        {/* Glassmorph Card Web */}
        <div className="hidden lg:flex flex-col border border-white/15 backdrop-blur-[50px] shadow-[0_16.54px_33.03px_rgba(0,0,0,0.1)] bg-white/15 text-white rounded-2xl mx-24 xl:mx-48 p-10 z-10">
          <div className="flex border-b">
            <div className="w-full flex flex-col gap-4">
              <h2 className="text-2xl font-semibold">About Us</h2>
              <p className="text-sm leading-6 py-4">
                Rooted in Pune, Gaikwad Corp creates premium residences that
                balance design, durability and value. We keep our portfolio
                selective so every home benefits from meticulous detailing,
                smart layouts and thoughtful amenities. Our culture is
                relationship-first—clear commitments, honest timelines and
                attentive service from booking to handover and beyond. The
                result is addresses that age gracefully and communities that
                feel looked after.
              </p>
            </div>
            <div className="w-[170%] h-fit mt-auto">
              <img src="/about-us-image-1.webp" alt="" className="" />
            </div>
          </div>
          <div className="relative flex items-center justify-between border-b">
            <img
              src="/about-us-image-2.webp"
              alt=""
              className="w-[35%] absolute -left-10 bottom-0"
            />
            <div className="flex items-center justify-between gap-5 ml-auto py-4 w-[65%]">
              <div className="flex flex-col items-center justify-center gap-4">
                <h2 className="md:text-lg">State</h2>
                <h2 className="text-3xl font-semibold">79+</h2>
              </div>
              <div className="flex flex-col items-center justify-center gap-4">
                <h2 className="md:text-lg">Homes To Buy</h2>
                <h2 className="text-3xl font-semibold">1082</h2>
              </div>
              <div className="flex flex-col items-center justify-center gap-4">
                <h2 className="md:text-lg">Agents</h2>
                <h2 className="text-3xl font-semibold">219+</h2>
              </div>
            </div>
          </div>
        </div>

        <div className="hidden lg:flex flex-col items-center justify-center text-white mt-12 xl:px-16 z-10">
          <img
            src="/about-us-designer-heading.png"
            alt=""
            className="w-[70%] xl:w-[50%]"
          />
          <div className="flex items-start justify-center gap-6 xl:gap-10 w-fit">
            <div className="w-[30%] flex flex-col gap-3">
              <img
                src="/MD-image.webp"
                alt=""
                className="w-2/3 xl:w-[66%] ml-auto"
              />
              <div>
                <h2 className="ml-auto xl:text-lg w-fit pr-5 xl:pr-8">
                  Prathamesh Gaikwad
                </h2>
                <h2 className="ml-auto xl:text-lg w-fit pr-5 xl:pr-8 italic">
                  MD, GAIKWAD CORP
                </h2>
              </div>
            </div>
            <div className="w-[70%] ">
              <VideoPlayer
                thumbnailSrc="/video-frame.png"
                videoUrl="https://youtu.be/5hPtU8Jbpg0?si=VLbgJGtWoJBwby7I"
              />
              <p className="w-[88%] text-xs xl:text-sm mt-4 xl:px-3">
                Lorem ipsum dolor sit amet consectetur. Ac consequat at nec id
                turpis porttitor sed cras donec. Id ac molestie purus tincidunt
                in cras. Quis a lacus molestie praesent suspendisse ac tellus.
                Auctor tristique ultrices magna purus.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
