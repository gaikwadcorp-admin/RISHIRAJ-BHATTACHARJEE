const MeetTheTeam = () => {
  return (
    <div className="bg-[#EBEAEA] py-12">
      <div className="bg-[url('/mobile-pattern.png')] bg-cover bg-center bg-repeat">
        <h2 className="text-center text-xl font-medium">Meet The Team</h2>
        <div className="grid grid-cols-2 lg:flex items-center justify-center gap-4 sm:gap-8 p-8 sm:px-12 md:px-32 lg:px-12 xl:px-32 text-white">
          {/* Card-1 */}
          <div className="bg-[url('/meet-the-team-1.png')] bg-cover bg-center bg-no-repeat h-[40vh] sm:h-[50vh] 2xl:h-[60vh] rounded-xl flex flex-col items-start justify-end pl-2 pb-2">
            {/* Name, Designation & Linkedin */}
            <div className="flex items-center gap-4">
              {/* Name and Designation */}
              <div className="text-nowrap flex flex-col">
                <h2 className="text-xs lg:text-base font-semibold">
                  Jasmine Jasmine
                </h2>
                <h2 className="text-xs">Sales Head</h2>
              </div>
              {/* Linkedin */}
              <img
                loading="lazy"
                src="/icons/linkedin.png"
                alt="linkedin"
                className="size-3 md:size-5"
              />
            </div>
            <p className="text-xs md:text-[14px] font-light leading-5">
              Lorem Ipsum is simply dummy text of the{" "}
            </p>
          </div>
          {/* Card-2 */}
          <div className="bg-[url('/meet-the-team-2.png')] bg-cover bg-center bg-no-repeat h-[40vh] sm:h-[50vh] 2xl:h-[60vh] rounded-xl flex flex-col items-start justify-end pl-2 pb-2">
            {/* Name, Designation & Linkedin */}
            <div className="flex items-center gap-4">
              {/* Name and Designation */}
              <div className="text-nowrap flex flex-col">
                <h2 className="text-xs lg:text-base font-semibold">
                  Jasmine Jasmine
                </h2>
                <h2 className="text-xs">Sales Head</h2>
              </div>
              {/* Linkedin */}
              <img
                loading="lazy"
                src="/icons/linkedin.png"
                alt="linkedin"
                className="size-3 md:size-5"
              />
            </div>
            <p className="text-xs md:text-[14px] font-light leading-5">
              Lorem Ipsum is simply dummy text of the{" "}
            </p>
          </div>
          {/* Card-3 */}
          <div className="bg-[url('/meet-the-team-3.png')] bg-cover bg-center bg-no-repeat h-[40vh] sm:h-[50vh] 2xl:h-[60vh] rounded-xl flex flex-col items-start justify-end pl-2 pb-2">
            {/* Name, Designation & Linkedin */}
            <div className="flex items-center gap-4">
              {/* Name and Designation */}
              <div className="text-nowrap flex flex-col">
                <h2 className="text-xs lg:text-base font-semibold">
                  Jasmine Jasmine
                </h2>
                <h2 className="text-xs">Sales Head</h2>
              </div>
              {/* Linkedin */}
              <img
                loading="lazy"
                src="/icons/linkedin.png"
                alt="linkedin"
                className="size-3 md:size-5"
              />
            </div>
            <p className="text-xs md:text-[14px] font-light leading-5">
              Lorem Ipsum is simply dummy text of the{" "}
            </p>
          </div>
          {/* Card-4 */}
          <div className="bg-[url('/meet-the-team-4.png')] bg-cover bg-center bg-no-repeat h-[40vh] sm:h-[50vh] 2xl:h-[60vh] rounded-xl flex flex-col items-start justify-end pl-2 pb-2">
            {/* Name, Designation & Linkedin */}
            <div className="flex items-center gap-4">
              {/* Name and Designation */}
              <div className="text-nowrap flex flex-col">
                <h2 className="text-xs lg:text-base font-semibold">
                  Jasmine Jasmine
                </h2>
                <h2 className="text-xs">Sales Head</h2>
              </div>
              {/* Linkedin */}
              <img
                loading="lazy"
                src="/icons/linkedin.png"
                alt="linkedin"
                className="size-3 md:size-5"
              />
            </div>
            <p className="text-xs md:text-[14px] font-light leading-5">
              Lorem Ipsum is simply dummy text of the{" "}
            </p>
          </div>
        </div>
        <div className="flex items-center justify-between px-8 sm:px-12 md:px-32 lg:px-12 xl:px-32">
          <div className="flex">
            <div className="w-[20vw] h-1 bg-blue-950" />
            <div className="w-[20vw] h-1 bg-zinc-300" />
          </div>
          <div className="flex items-center justify-end gap-1">
            <img
              src="/icons/chevron-left.png"
              alt="chevron-left"
              className="w-1/5"
            />
            <img
              src="/icons/chevron-right.png"
              alt="chevron-left"
              className="w-1/5"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default MeetTheTeam;
