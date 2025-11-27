const AboutUs = () => {
  return (
    <div className="relative bg-gradient-to-r from-[#E64237E5] to-[#CE3631]">
      {/* Pattern Background - Separate Layer */}
      <div className="absolute inset-0 bg-[url('/gray-pattern.png')] bg-[length:1300px_750px] bg-repeat bg-bottom opacity-30" />

      {/* Content Container - Full Opacity */}
      <div className="relative py-12 z-10">
        {/* Glassmorphism Card mobile & tablets */}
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
            <div className="flex flex-col items-center justify-center gap-2">
              <h2 className="">
                <span className="text-2xl font-semibold">6L+ </span>
                Sq. Ft.
              </h2>
              <h2 className="">Constructed</h2>
            </div>
            <div className="flex flex-col items-center justify-center gap-2">
              <h2 className="md:">
                <span className="text-2xl font-semibold">2M+ </span>
                Sq. Ft.
              </h2>
              <h2 className="">
                Under <br /> Construction
              </h2>
            </div>
          </div>
          <hr />
          <div className="flex flex-col gap-5">
            <img
              src="/about-us-designer-heading.png"
              alt="heading"
              className=""
            />
            <div className="flex flex-col gap-2 sm:gap-8 mb-2 sm:items-center sm:justify-center">
              <img src="/MD.png" alt="" className="" />
              <p className="text-base">
                <span className="font-semibold uppercase">
                  A Message from the Director
                </span>
                <br />
                <br />
                At Gaikwad Corp, we believe that a home is not just a structure
                — it is the foundation of a family’s story, a place where
                aspirations take shape and memories last a lifetime.
                <br />
                <br />
                As Director, my vision has always been to go beyond conventional
                real estate. For me, building homes is not about quantity, it is
                about curation. Every project we deliver is designed to balance
                aesthetics with functionality, comfort with community, and
                modern living with enduring value.
                <br />
                <br />
                Pune is one of India’s most vibrant and evolving cities. With
                every development, we aim to create not just residences, but
                landmarks of trust and quality that stand the test of time. Each
                space we design reflects our philosophy: Curated. Not Common.
                <br />
                <br />
                I take immense pride in leading a team that shares this
                commitment to excellence. Together, we are shaping environments
                where people don’t just live — they thrive.
                <br />
                <br />
                Because at Gaikwad Corp, we don’t just build homes. We build
                legacies.
                <br />
                <br />
                <span className="font-semibold">
                  Mr. Prathamesh Gaikwad
                  <br />
                  Director, Gaikwad Corp
                </span>
              </p>
            </div>
          </div>
        </div>

        {/* Glassmorph Card Web */}
        <div className="hidden lg:flex flex-col border border-white/15 backdrop-blur-[50px] shadow-[0_16.54px_33.03px_rgba(0,0,0,0.1)] bg-white/15 text-white rounded-2xl mx-24 xl:mx-48 p-10">
          <div className="flex border-b">
            <div className="w-full flex flex-col gap-4">
              <h2 className="text-4xl font-semibold">About Us</h2>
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
            <div className="flex items-center justify-evenly gap-5 ml-auto py-4 w-[65%]">
              <div className="flex flex-col items-center justify-center gap-2">
                <h2 className="md:text-lg">
                  <span className="text-3xl font-semibold">6L+ </span>
                  Sq. Ft.
                </h2>
                <h2 className="text-xl">Constructed</h2>
              </div>
              <div className="flex flex-col items-center justify-center gap-2">
                <h2 className="md:text-lg">
                  <span className="text-3xl font-semibold">2M+ </span>
                  Sq. Ft.
                </h2>
                <h2 className="text-xl">Under Construction</h2>
              </div>
            </div>
          </div>
        </div>

        <div className="hidden lg:flex flex-col items-center justify-center text-white mt-12 xl:px-16">
          <img
            src="/about-us-designer-heading.png"
            alt=""
            className="w-[70%] xl:w-[50%]"
          />
          <div className="flex items-start justify-center gap-6 xl:gap-10 w-full ">
            <div className="w-[30%] flex flex-col gap-3 ">
              <img
                src="/MD-image.webp"
                alt=""
                className="w-2/3 xl:w-[66%] ml-auto"
              />
            </div>
            <div className="w-[60%] ">
              {/* <VideoPlayer
                thumbnailSrc="/video-frame.png"
                videoUrl="https://youtu.be/5hPtU8Jbpg0?si=VLbgJGtWoJBwby7I"
              /> */}
              <p className="text-lg">
                <span className="font-semibold uppercase">
                  A Message from the Director
                </span>
                <br />
                <br />
                At Gaikwad Corp, we believe that a home is not just a structure
                — it is the foundation of a family’s story, a place where
                aspirations take shape and memories last a lifetime.
                <br />
                <br />
                As Director, my vision has always been to go beyond conventional
                real estate. For me, building homes is not about quantity, it is
                about curation. Every project we deliver is designed to balance
                aesthetics with functionality, comfort with community, and
                modern living with enduring value.
                <br />
                <br />
                Pune is one of India’s most vibrant and evolving cities. With
                every development, we aim to create not just residences, but
                landmarks of trust and quality that stand the test of time. Each
                space we design reflects our philosophy: Curated. Not Common.
                <br />
                <br />
                I take immense pride in leading a team that shares this
                commitment to excellence. Together, we are shaping environments
                where people don’t just live — they thrive.
                <br />
                <br />
                Because at Gaikwad Corp, we don’t just build homes. We build
                legacies.
                <br />
                <br />
                <span className="font-semibold">
                  Mr. Prathamesh Gaikwad
                  <br />
                  Director, Gaikwad Corp
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
