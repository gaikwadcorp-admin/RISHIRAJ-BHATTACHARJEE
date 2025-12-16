import Footer from "@/components/Footer";
import Header from "@/components/Header";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { XIcon } from "lucide-react";
import { memo, useCallback, useEffect, useState, useRef, type FormEvent } from "react";
import GEOWrapper from "@/components/GEOWrapper";
import FAQSection from "@/components/geo/FAQSection";
import { 
  generateOrganizationSchema,
  generateBreadcrumbSchema,
  generateFAQSchema
} from "@/utils/structured-data";
import { FAQ_DATA, PAGE_META } from "@/config/geo-config";

const facilities = [
  {
    img: "/icons/environment.png",
    title: "Conducive Environment",
    description:
      "Work in thoughtfully designed spaces that inspire productivity.",
  },
  {
    img: "/icons/gadgets.png",
    title: "Best Gadgets",
    description: "Access cutting-edge tools and tech to do your best work.",
  },
  {
    img: "/icons/learning.png",
    title: "Culture of Learning",
    description:
      "Upskill through training, workshops, and mentorship programs.",
  },
  {
    img: "/icons/success.png",
    title: "Shared Success",
    description:
      "Grow with us — we celebrate collective wins and individual milestones.",
  },
];

const openPositions = [
  {
    title: "Sales Manager",
  },
  {
    title: "Sr. Sales Executive",
  },
  {
    title: "Sales Executive",
  },
  {
    title: "Branding & Marketing Head",
  },
  {
    title: "HR & Admin",
  },
  {
    title: "Guest Relation Executive",
  },
  {
    title: "Quality Engineer",
  },
  {
    title: "Safety Engineer",
  },
  {
    title: "Civil Engineer",
  },
];

const sidePanelForm = [
  "First Name",
  "Last Name",
  "Email",
  "Phone",
  "Qualification",
  "Experience",
  "Designation",
  "Current City",
];

const qualificationOptions = [
  "Diploma",
  "Under Graduate",
  "Graduate",
  "Post Graduate",
  "Other",
];

const experienceOptions = [
  "Less than 1 year",
  "1-3 years",
  "3-5 years",
  "5-10 years",
  "More than 10 years",
];

const Career = () => {
  const [fileText, setFileText] = useState<string>("No file chosen");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [qualification, setQualification] = useState<string>("");
  const [experience, setExperience] = useState<string>("");
  const [selectedPosition, setSelectedPosition] = useState<string | null>(null);
  const [hasRealEstateExp, setHasRealEstateExp] = useState<boolean>(false);
  const [availableOnsite, setAvailableOnsite] = useState<boolean>(false);
  const [cvFile, setCvFile] = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [countdown, setCountdown] = useState(5);
  const [isVideoMuted, setIsVideoMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  // Update page title and meta description
  useEffect(() => {
    document.title = PAGE_META.career.title;
    
    let metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
      metaDescription = document.createElement('meta');
      metaDescription.setAttribute('name', 'description');
      document.head.appendChild(metaDescription);
    }
    metaDescription.setAttribute('content', PAGE_META.career.description);
    
    let metaKeywords = document.querySelector('meta[name="keywords"]');
    if (!metaKeywords) {
      metaKeywords = document.createElement('meta');
      metaKeywords.setAttribute('name', 'keywords');
      document.head.appendChild(metaKeywords);
    }
    metaKeywords.setAttribute('content', PAGE_META.career.keywords);
  }, []);

  useEffect(() => {
    let timer: NodeJS.Timeout | null = null;

    if (showSuccessModal) {
      setCountdown(10); // reset countdown
      timer = setInterval(() => {
        setCountdown((prev) => {
          if (prev <= 1) {
            setShowSuccessModal(false);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => {
      if (timer) clearInterval(timer);
    };
  }, [showSuccessModal]);

  // Pause video when hero section is not in view
  useEffect(() => {
    // Add a small delay to ensure the video element is mounted
    const timeoutId = setTimeout(() => {
      const heroElement = document.querySelector('.career-hero-section');
      const videoElement = videoRef.current;
      
      if (!heroElement || !videoElement) {
        console.log("Hero element or video not found");
        return;
      }

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            console.log("Intersection ratio:", entry.intersectionRatio, "Is intersecting:", entry.isIntersecting);
            
            if (entry.isIntersecting) {
              // Hero is in view, resume video if it was paused
              if (videoElement.paused) {
                videoElement.play().catch(err => console.log("Play failed:", err));
                console.log("Video resumed - hero section back in view");
              }
            } else {
              // Hero is out of view, pause video
              if (!videoElement.paused) {
                videoElement.pause();
                console.log("Video paused - hero section out of view");
              }
            }
          });
        },
        { 
          threshold: 0.5, // Trigger when at least 50% is visible/hidden
          rootMargin: '0px'
        }
      );

      observer.observe(heroElement);

      return () => {
        observer.disconnect();
      };
    }, 100);

    return () => {
      clearTimeout(timeoutId);
    };
  }, []);

  const handleUnmute = useCallback(() => {
    const videoElement = videoRef.current;
    if (videoElement) {
      videoElement.muted = false;
      setIsVideoMuted(false);
      console.log("Video unmuted by user");
    }
  }, []);

  const toggleModal = useCallback((positionTitle?: string) => {
    if (positionTitle) {
      setSelectedPosition(positionTitle);
      setIsModalOpen(true);
    } else {
      setIsModalOpen(!isModalOpen);
    }
  }, []);

  const resetForm = useCallback(() => {
    setQualification("");
    setExperience("");
    setFileText("No file chosen");
    setCvFile(null); // if you're tracking the file in state
    setHasRealEstateExp(false);
    setAvailableOnsite(false);
    setSelectedPosition(null);
  }, []);

  const handleFileChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    setCvFile(file);
    setFileText(file ? file.name : "No file chosen");
  }, []);

  const handleSubmit = useCallback(async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    if (!selectedPosition) {
      alert("Please select a position");
      setIsSubmitting(false);
      return;
    }

    if (!cvFile) {
      alert("Please upload your CV");
      setIsSubmitting(false);
      return;
    }

    const formData = new FormData();
    formData.append("firstName", (e.target as any).firstName.value);
    formData.append("lastName", (e.target as any).lastName.value);
    formData.append("email", (e.target as any).email.value);
    formData.append("phone", (e.target as any).phone.value);
    formData.append("designation", (e.target as any).designation.value);
    formData.append("currentCity", (e.target as any).currentCity.value);
    formData.append("qualification", qualification);
    formData.append("experience", experience);
    formData.append("position", selectedPosition);
    formData.append("hasRealEstateExp", hasRealEstateExp.toString());
    formData.append("availableOnsite", availableOnsite.toString());
    formData.append("cvFile", cvFile);

    try {
      const response = await fetch("http://localhost:5000/api/apply", {
        method: "POST",
        body: formData,
      });

      const result = await response.json();

      if (response.ok) {
        setShowSuccessModal(true);
        setIsModalOpen(false);
        resetForm();
        (e.target as HTMLFormElement).reset();
      } else {
        alert(result.error || "Submission failed");
      }
    } catch (error) {
      console.error("Network error:", error);
      alert("Failed to connect to server. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }, [qualification, experience, selectedPosition, cvFile, hasRealEstateExp, availableOnsite, resetForm]);

  // Generate structured data
  const structuredData = [
    generateOrganizationSchema(),
    generateBreadcrumbSchema([
      { name: "Home", url: "https://gaikwad.com/" },
      { name: "Career", url: "https://gaikwad.com/career" }
    ]),
    generateFAQSchema('career')
  ];

  return (
    <GEOWrapper structuredData={structuredData}>
      <>
      {/* Hero */}
      <div className="career-hero-section relative text-white h-screen p-6 flex flex-col items-center justify-between overflow-hidden">
        {/* Video Background with Overlay */}
        <div className="absolute inset-0 z-0">
          {/* Dark overlay */}
          <div className="absolute inset-0 bg-black/40 z-10"></div>
          
          {/* Video element */}
          <video
            ref={videoRef}
            className="absolute inset-0 w-full h-full object-cover"
            autoPlay
            loop
            muted={true}
            playsInline
            preload="auto"
            disablePictureInPicture
            controlsList="nodownload nofullscreen noremoteplayback"
            style={{ objectFit: 'cover' }}
            x5-video-player-type="h5"
            x5-video-player-fullscreen="true"
            webkit-playsinline="true"
          >
            <source src="https://uzr97v9vcfmxyotz.public.blob.vercel-storage.com/career_hero.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>

        {/* Content */}
        <div className="relative z-20 w-full">
          <Header />
        </div>
        
        {/* <div className="relative z-20 flex flex-col items-center justify-between gap-4 md:gap-10 pb-12">
          <h2 className="text-3xl md:text-5xl lg:text-8xl font-bold">
            Build the Future With Us
          </h2>
          <p className="text-sm md:text-xl lg:text-center lg:text-lg lg:w-2/3">
            Join a legacy of innovation, trust, and architectural excellence. At
            Gaikwad Corp, your work shapes skylines and lives.
          </p>
          <button
            onClick={() => {
              const el = document.getElementById("open-positions");
              if (el) {
                el.scrollIntoView({
                  behavior: "smooth",
                });
              }
            }}
            className="bg-white px-3 py-2 text-black rounded-xl cursor-pointer"
          >
            View Jobs
          </button>
        </div> */}

        {/* Unmute Button */}
        {isVideoMuted && (
          <button
            onClick={handleUnmute}
            className="fixed bottom-24 lg:bottom-12 left-1/2 transform -translate-x-1/2 z-50 bg-white/90 hover:bg-white text-black px-6 py-3 rounded-full flex items-center gap-2 shadow-lg transition-all duration-300 hover:scale-105"
            aria-label="Unmute video"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
              <line x1="23" y1="9" x2="17" y2="15" />
              <line x1="17" y1="9" x2="23" y2="15" />
            </svg>
            <span className="font-semibold">Tap to Unmute</span>
          </button>
        )}
      </div>

      {/* About Working Here */}
      <div className="relative bg-gradient-to-l from-[#CE3631] to-[#E64237E5] text-white px-6 md:px-18 py-12">
        {/* Background Pattern Layer - Extreme Back */}
        <div className="absolute inset-0 bg-[url('/gray-pattern.png')] bg-[length:1300px_750px] bg-center bg-repeat opacity-30 "></div>

        {/* Content Layer - Forward */}
        <div className="relative z-10">
          <h2 className="uppercase text-center font-semibold text-xl md:text-3xl">
            Why Choose Gaikwad Corp?
          </h2>
          <p className="text-center py-12 font-light md:text-lg">
            At Gaikwad Corp, we believe our people are the cornerstone of our
            success. We foster a culture that's built on collaboration,
            creativity, and continuous learning. Whether you're designing
            spaces, managing operations, or driving innovation — your ideas and
            energy find a home here. Our work culture balances performance with
            well-being, and ambition with empathy — making every team member
            feel valued and empowered.
          </p>
          <div className="grid grid-cols-2 gap-y-12 md:flex items-center justify-evenly">
            {facilities.map((facility, index) => (
              <div
                key={index}
                className="flex flex-col gap-4 items-center justify-center"
              >
                <img
                  loading="lazy"
                  src={facility.img}
                  alt={facility.title}
                  className="w-8 md:w-12"
                />
                <h2 className="font-semibold text-center md:text-xl">
                  {facility.title}
                </h2>
                <p className="text-center text-xs md:text-lg">
                  {facility.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Images */}
      <div className="flex">
        <img
          loading="lazy"
          src="/career-1.jpg"
          alt="career-image"
          className="lg:size-1/3"
        />
        <img
          loading="lazy"
          src="/career-2.jpg"
          alt="career-image"
          className="hidden lg:block size-1/3 "
        />
        <img
          loading="lazy"
          src="/career-3.jpg"
          alt="career-image"
          className="hidden lg:block size-1/3"
        />
      </div>

      {/* Open Positions */}
      <div id="open-positions" className="relative py-12 px-8 md:px-28">
        {/* Brand Pattern */}
        <div className="absolute inset-0 bg-[url('/red-pattern.png')] bg-[length:1300px_750px] bg-repeat bg-bottom opacity-30" />

        {/* Content Wrapper */}
        <div className="relative z-10">
          <h2 className="text-xl md:text-3xl uppercase text-center font-semibold pt-6">
            Open Positions
          </h2>
          <div className="my-12 sm:mx-12">
            {openPositions.map((position, index) => (
              <div
                key={index}
                className="border-b border-zinc-500 py-6 md:py-0 md:pt-7.5 flex items-center justify-between"
              >
                <div className="flex flex-col gap-2">
                  <h2 className="font-semibold text-xl md:text-2xl">
                    {position.title}
                  </h2>
                </div>
                <button
                  onClick={() => {
                    toggleModal(position.title);
                    setIsModalOpen(true);
                  }}
                  className="text-white text-nowrap text-sm md:text-lg bg-[#E74238] hover:bg-red-600 my-5 px-4 md:px-5.5 py-3 rounded-full z-10 relative cursor-pointer"
                >
                  Apply Now
                </button>
              </div>
            ))}
          </div>

          {/* Popup Modal */}
          {isModalOpen && (
            <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
              <div className="relative bg-[#24343B] text-white rounded-lg w-80 md:w-120 max-h-[95vh] md:max-h-[97vh] lg:w-[90vw] overflow-y-auto p-6 lg:px-22">
                <div className="flex justify-end">
                  <XIcon
                    className="cursor-pointer size-8"
                    strokeWidth={1}
                    onClick={() => toggleModal()}
                  />
                </div>

                <form onSubmit={handleSubmit}>
                  <div className="px-4 lg:grid grid-cols-2 gap-8">
                    {sidePanelForm.map((field, index) => {
                      const fieldName = field
                        .replace(/\s+/g, "")
                        .replace(/^(.)/, (match) => match.toLowerCase());

                      console.log("Field Names:- ", fieldName);

                      if (field === "Qualification") {
                        return (
                          <div key={index}>
                            <Select
                              onValueChange={setQualification}
                              value={qualification}
                            >
                              <SelectTrigger className="flex items-center justify-between text-sm md:text-base py-2 md:py-3 md:mt-3 mb-4 w-full text-white bg-transparent">
                                <SelectValue placeholder="Select Qualification" />
                              </SelectTrigger>
                              <SelectContent className="bg-black text-white border-zinc-500">
                                {qualificationOptions.map((option, idx) => (
                                  <SelectItem key={idx} value={option}>
                                    {option}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </div>
                        );
                      } else if (field === "Experience") {
                        return (
                          <div key={index}>
                            <Select
                              onValueChange={setExperience}
                              value={experience}
                            >
                              <SelectTrigger className="border-b text-sm md:text-base py-2 mb-4 md:py-3 md:mt-3 lg:mt-4 w-full text-white bg-transparent">
                                <SelectValue placeholder="Select Experience" />
                              </SelectTrigger>
                              <SelectContent className="bg-black text-white border-zinc-500">
                                {experienceOptions.map((option, idx) => (
                                  <SelectItem key={idx} value={option}>
                                    {option}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </div>
                        );
                      } else {
                        return (
                          <input
                            key={index}
                            name={fieldName}
                            type="text"
                            placeholder={field}
                            className="border-b text-sm md:text-base lg:text-lg py-2 md:py-3 mb-4 md:mb-5 outline-none w-full text-white bg-transparent"
                          />
                        );
                      }
                    })}
                  </div>

                  <input
                    type="hidden"
                    name="qualification"
                    value={qualification}
                  />
                  <input type="hidden" name="experience" value={experience} />

                  <div className="flex gap-6 pt-3">
                    <h2 className="text-sm text-zinc-400 ml-4">Upload CV</h2>
                    <div className="flex flex-col items-center gap-2">
                      <label className="relative">
                        <input
                          name="cvFile"
                          type="file"
                          accept=".pdf,.doc,.docx"
                          className="opacity-0 absolute w-0 h-0"
                          onChange={handleFileChange}
                        />
                        <span className="inline-block bg-white text-black px-3 py-2 md:px-4 md:py-3 rounded-full text-xs cursor-pointer hover:bg-gray-100">
                          Choose Files
                        </span>
                      </label>
                      <span className="text-xs text-zinc-400">{fileText}</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-2 mt-5 md:ml-5">
                    <input
                      type="checkbox"
                      checked={hasRealEstateExp}
                      onChange={(e) => setHasRealEstateExp(e.target.checked)}
                      className="mt-0.5 md:mt-2"
                    />
                    <p className="text-[10px] md:text-sm">
                      Check this box if you have prior experience working in
                      Real-Estate.
                    </p>
                  </div>

                  <div className="flex items-start gap-2 mt-5 md:ml-5">
                    <input
                      type="checkbox"
                      checked={availableOnsite}
                      onChange={(e) => setAvailableOnsite(e.target.checked)}
                      className="mt-0.5 md:mt-2"
                    />
                    <p className="text-[10px] md:text-sm">
                      Available for working on-site
                    </p>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`bg-[#E74238] text-sm mx-auto block px-3 py-2 rounded-full mt-8 ${
                      isSubmitting ? "opacity-70 cursor-not-allowed" : ""
                    }`}
                  >
                    {isSubmitting ? "Submitting..." : "Submit"}
                  </button>
                </form>
              </div>
            </div>
          )}
          {/* Success Modal */}
          {showSuccessModal && (
            <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
              <div className="bg-white text-gray-800 rounded-xl w-full max-w-md p-8 text-center shadow-xl">
                {/* Content */}
                <h3 className="text-2xl font-bold text-[#E74238] mb-3">
                  Thank You!
                </h3>
                <p className="text-gray-600 mb-6">
                  Your application has been submitted successfully. We’ll get
                  back to you soon!
                </p>
                <button
                  onClick={() => setShowSuccessModal(false)}
                  className="bg-[#E74238] text-white px-8 py-2 rounded-full mb-4 hover:bg-red-600 cursor-pointer"
                  aria-label="Close"
                >
                  Close
                </button>

                {/* Countdown hint */}
                <p className="text-sm text-gray-500">
                  This window will close automatically in{" "}
                  <span className="font-semibold text-[#E74238]">
                    {countdown}
                  </span>{" "}
                  second
                  {countdown !== 1 ? "s" : ""}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* FAQ Section - Optimized for AI */}
      <FAQSection 
        faqs={FAQ_DATA.career}
        title="Frequently Asked Questions About Careers at Gaikwad Corp"
      />

      {/* Footer */}
      <Footer />
    </>
    </GEOWrapper>
  );
};

export default memo(Career);
