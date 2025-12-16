import Footer from "@/components/Footer";
import Header from "@/components/Header";
import ImageController from "@/components/ImageController";
import { memo, useCallback, useState, useEffect } from "react";
import GEOWrapper from "@/components/GEOWrapper";
import FAQSection from "@/components/geo/FAQSection";
import { 
  generateOrganizationSchema,
  generateLocalBusinessSchema,
  generateBreadcrumbSchema,
  generateFAQSchema,
  generateProductSchema
} from "@/utils/structured-data";
import { FAQ_DATA, PAGE_META } from "@/config/geo-config";

const projectImages = {
  shivtirth: ["SHIVTIRTH/Shiv-1.png", "SHIVTIRTH/Shiv-2.png"],
  nirvanas: [
    // "NIRVANAS/nirvanas-8.jpeg",
    "/NIRVANAS/Nirvana-Correct-2.png",
    "NIRVANAS/nirvanas-1.jpg",
    "NIRVANAS/nirvanas-2.jpg",
    "NIRVANAS/nirvanas-3.jpg",
    "NIRVANAS/nirvanas-4.jpg",
    "NIRVANAS/nirvanas-5.jpg",
    "NIRVANAS/nirvanas-6.jpg",
    "NIRVANAS/nirvanas-7.jpg",
  ],
  iconTowers: [
    "ICON TOWERS/icon-1.webp",
    "ICON TOWERS/icon-2.webp",
    "ICON TOWERS/icon-3.jpg",
  ],
  gaikwadMiro: [
    "MIRO/miro-1.webp",
    "MIRO/miro-2.webp",
    "MIRO/miro-3.webp",
    "MIRO/miro-4.webp",
    "MIRO/miro-5.webp",
    "MIRO/miro-6.webp",
    "MIRO/miro-7.webp",
  ],
};

const images = [
  "/UNICO Gallery Assets/unico-1.webp",
  "/UNICO Gallery Assets/unico-2.webp",
  "/UNICO Gallery Assets/105]_2] RAVET_View-03.webp",
  "/UNICO Gallery Assets/105]_2] RAVET_View-07.webp",
];

interface Project {
  name: string;
  reraNo: string;
  bedrooms: string;
  bathrooms: string;
  size: string;
  floors: number;
  units: number;
  tower: number;
  location?: string;
  description: string;
  imageKey: keyof typeof projectImages; // Add this to link project to its images
}

const projects: Project[] = [
  {
    name: "Shivtirth Apartments by gaikwad corp",
    reraNo: "XXXX XXXX XX",
    bedrooms: "1BHK",
    bathrooms: "4BA",
    size: "354 - 430 sqft",
    floors: 7,
    units: 21,
    tower: 1,
    location: "https://share.google/PErw7txR3FDtPK5CV",
    description:
      "Gaikwad Shivtirth Apartments redefines urban living by offering spacious 1BHK homes thoughtfully designed for singles, couples, and young families. Carefully crafted with universal design principles, these apartments ensure accessibility, comfort, and a lifestyle that’s both refined and relaxed.",
    imageKey: "shivtirth",
  },
  {
    name: "Gaikwad Nirvanas",
    reraNo: "P521 0004 7315",
    bedrooms: "2BHK + 3BHK",
    bathrooms: "6BA",
    size: "772 - 1077 sqft",
    floors: 13,
    units: 156,
    tower: 3,
    location: "https://share.google/PErw7txR3FDtPK5CV",
    description:
      "Located in Bhumkar Nagar, Wakad, Pune, Gaikwad Nirvanas spans 1 acre and comprises 156 apartments across three towers. Consisting             of thoughtfully designed 2 & 3 BHK units.             Positioned in the fast-emerging Wakad suburb, Nirvanas boasts unrivaled connectivity to the Mumbai–Pune Expressway, Pune–Bangalore             Highway, and surrounding IT corridors. With schools, hospitals, malls, and metro access just minutes away, it’s the perfect             confluence of convenience and community",
    imageKey: "nirvanas",
  },
  {
    name: "Icon Tower",
    reraNo: "P521 0003 0416",
    bedrooms: "44 Corporate Offices + 9 Commercial Shops",
    bathrooms: "9 Commercial Shops",
    size: "267 - 1333 sqft",
    floors: 6,
    units: 53,
    tower: 1,
    location: "https://share.google/EahAmvI3URfNKKzbs",
    description:
      "Set in vibrant Wakad, Pune, Gaikwad Icon Tower offers turnkey office and retail spaces tailored for growth and prestige. Your enterprise deserves the spotlight—this is where it shines. Ideally located at the crossroads of Wakad and Pimpri‑Chinchwad (PCMC), the Icon Tower promises seamless access to the Mumbai–Bangalore Highway, Pune’s commercial hub, top schools, and everyday conveniences",
    imageKey: "iconTowers",
  },
  {
    name: "Gaikwad Miro",
    reraNo: "P521 0001 6064",
    bedrooms: "2BHK",
    bathrooms: "6BA",
    size: "644-757 sqft",
    floors: 11,
    units: 130,
    tower: 3,
    location: "https://share.google/JgNLxgpArsQOskCp7",
    description:
      "Nestled in a peaceful yet well-connected neighborhood, Gaikwad Miro is more than an address — it’s a lifestyle statement. With boutique 2 BHK residences, Miro blends contemporary architecture with natural surroundings to create homes that breathe, flow, and elevate. From expansive balconies to curated amenities, every inch of Miro has been designed to inspire calm and connection — whether with family, nature, or yourself. Backed by three decades of trust, this is your chance to live in a space that feels truly yours.",
    imageKey: "gaikwadMiro",
  },
];

const Projects = () => {
  const [unicoCurrent, setUnicoCurrent] = useState(0);

  const [projectImageStates, setProjectImageStates] = useState<
    Record<string, number>
  >({
    shivtirth: 0,
    nirvanas: 0,
    iconTowers: 0,
    gaikwadMiro: 0,
  });

  // Update page title and meta description
  useEffect(() => {
    document.title = PAGE_META.projects.title;
    
    let metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
      metaDescription = document.createElement('meta');
      metaDescription.setAttribute('name', 'description');
      document.head.appendChild(metaDescription);
    }
    metaDescription.setAttribute('content', PAGE_META.projects.description);
    
    let metaKeywords = document.querySelector('meta[name="keywords"]');
    if (!metaKeywords) {
      metaKeywords = document.createElement('meta');
      metaKeywords.setAttribute('name', 'keywords');
      document.head.appendChild(metaKeywords);
    }
    metaKeywords.setAttribute('content', PAGE_META.projects.keywords);
  }, []);

  // Function to update individual project image state
  const updateProjectImageState = (projectKey: string, index: number) => {
    setProjectImageStates((prev) => ({
      ...prev,
      [projectKey]: index,
    }));
  };

  // Functions wrapped in useCallback to prevent re-creation on every render
  const handleBrochureAction = useCallback(() => {
    // Download the PDF
    const downloadLink = document.createElement("a");
    downloadLink.href = "/pdfs/brochure.pdf";
    downloadLink.download = "Project-Brochure.pdf";
    document.body.appendChild(downloadLink);
    downloadLink.click();
    document.body.removeChild(downloadLink);

    // Open in new tab
    window.open("/pdfs/brochure.pdf", "_blank");
  }, []);

  const handleSitePLanAction = useCallback(() => {
    // Download the PDF
    const downloadLink = document.createElement("a");
    downloadLink.href = "/pdfs/siteplan.pdf";
    downloadLink.download = "Unico-Siteplan.pdf";
    document.body.appendChild(downloadLink);
    downloadLink.click();
    document.body.removeChild(downloadLink);

    // Open in new tab
    window.open("/pdfs/siteplan.pdf", "_blank");
  }, []);

  // Generate structured data
  const structuredData = [
    generateOrganizationSchema(),
    generateLocalBusinessSchema(),
    generateBreadcrumbSchema([
      { name: "Home", url: "https://gaikwad.com/" },
      { name: "Projects", url: "https://gaikwad.com/projects" }
    ]),
    generateFAQSchema('projects')
  ];

  return (
    <GEOWrapper structuredData={structuredData}>
      <div className="relative bg-gradient-to-r from-[#24343B] to-[#17262A]">
      {/* Background Pattern Layer - Extreme Back */}
      <div className="absolute inset-0 bg-[url('/gray-pattern.png')] bg-[length:1300px_750px] bg-center bg-repeat opacity-20"></div>

      {/* Content Layer - Forward */}
      <div className="relative z-10">
        <Header />
        <h2 className="text-white font-semibold text-3xl text-center">
          Live Projects
        </h2>
        {/* Live project card */}
        <div className="lg:flex lg:gap-7 xl:gap-10 border border-white/1 backdrop-blur-[50px] shadow-[0_16.54px_33.03px_rgba(0,0,0,0.1)] bg-gradient-to-r from-white/15 to-[#FFFFFF00] p-6 sm:p-10 md:p-12 lg:p-6 xl:px-18 2xl:px-32 rounded-3xl mx-auto max-w-7xl mt-6">
          {/* Images */}
          <div className="lg:w-[50%] flex flex-col items-center justify-center xl:gap-6 2xl:gap-8">
            <img
              src={images[unicoCurrent]}
              alt=""
              className="aspect-video w-full mb-4 md:mb-0 h-[220px] lg:h-[60%] 2xl:h-[312px] object-cover rounded-xl"
            />
            <ImageController
              current={unicoCurrent}
              setCurrent={setUnicoCurrent}
              images={images}
            />
          </div>

          {/* Texts */}
          <div className="text-white flex flex-col justify-between gap-4 mt-4 md:mt-0 sm:gap-6 lg:gap-3.5 2xl:gap-5">
            {/* 1st Heading */}
            <div className="flex items-center gap-6 md:gap-12">
              <h2 className="uppercase font-semibold text-lg md:text-xl lg:text-xl 2xl:text-2xl">
                Gaikwad Unico
              </h2>
              <h2 className="md:text-xl lg:text-base 2xl:text-xl">
                RERA No. P521 0008 0562
              </h2>
            </div>

            {/* 2nd Line */}
            <div className="flex items-center justify-between 2xl:justify-start 2xl:gap-18 font-extralight">
              <div className="flex items-center gap-2">
                <img
                  src="/icons/double-bed.png"
                  alt="icon-1"
                  className="size-6 md:size-8 lg:size-6"
                />
                <p className="md:text-xl lg:text-base md:font-medium">3BHK</p>
              </div>
              <div className="flex items-center gap-2">
                <img
                  src="/icons/bath-tub.png"
                  alt="icon-1"
                  className="size-6 md:size-8 lg:size-6"
                />
                <p className="md:text-xl lg:text-base md:font-medium">4BA</p>
              </div>
              <div className="flex items-center gap-2">
                <img
                  src="/icons/floorplan.png"
                  alt="icon-1"
                  className="size-5 md:size-8 lg:size-5"
                />
                <p className="md:text-xl lg:text-base md:font-medium">
                  970 - 1201 sqft
                </p>
              </div>
            </div>

            {/* 3rd Line */}
            <div>
              <p className="font-extralight text-sm md:text-lg lg:text-sm italic 2xl:tracking-wide">
                Introducing GAIKWAD UNICO — a towering 28-Storey landmark in
                Ravet where luxury isn't just a label, it's a lived experience.
                Designed exclusively as a 3BHK-only address, UNICO redefines
                what it means to come home — with expansive layouts ranging from
                970 to 1201 Sq.Ft, 4 bathrooms, and a rare Walk-In Wardrobe that
                adds a boutique touch to everyday living.
                <button className="hidden xl:block bg-white text-black font-medium px-5 py-2 rounded-xl mt-3 text-sm">
                  <a href="/unico">Read More</a>
                </button>
              </p>
            </div>

            {/* 4th Line */}
            <div className="flex items-center -mx-6 2xl:-mx-3 2xl:w-fit 2xl:gap-12">
              {/* Floors */}
              <div className="text-center border-r-1 w-full flex flex-col gap-2 2xl:pl-6 2xl:px-12">
                <h2 className="font-extralight tracking-wider text-sm md:text-xl lg:text-lg">
                  Floors
                </h2>
                <h2 className="text-lg md:text-xl lg:text-lg">28</h2>
              </div>
              {/* Units */}
              <div className="text-center w-full flex flex-col gap-2 2xl:px-2">
                <h2 className="font-extralight tracking-wider text-sm md:text-xl lg:text-lg">
                  Units
                </h2>
                <h2 className="text-lg md:text-xl lg:text-lg">112</h2>
              </div>
            </div>

            {/* Buttons */}
            <div className="flex flex-col gap-3 md:gap-5">
              <div className="flex flex-col items-center gap-3 sm:flex-row sm:items-center sm:justify-between lg:gap-3">
                <div className="flex items-center justify-between gap-3 w-full">
                  <button
                    onClick={() =>
                      window.open(
                        "https://maps.app.goo.gl/wSX1rfEum5JrCvHa9",
                        "_blank"
                      )
                    }
                    className="cursor-pointer w-full bg-white text-black px-3 sm:px-4 lg:pr-8 py-2 rounded-lg! flex items-center gap-2 text-[13px] sm:text-base text-nowrap md:text-lg lg:text-base"
                  >
                    <img
                      src="/icons/google-maps.png"
                      alt="google-map"
                      className="w-3 sm:w-4 md:w-5 lg:w-4"
                    />
                    Google Maps
                  </button>
                  <button
                    onClick={handleSitePLanAction}
                    className="cursor-pointer bg-white text-black text-[13px] sm:text-base px-3 sm:px-4 py-2 md:text-lg lg:text-base text-nowrap rounded-lg! w-full"
                  >
                    Site Plan PDF
                  </button>
                </div>
                <button
                  onClick={handleBrochureAction}
                  className="cursor-pointer bg-white text-black text-[13px] sm:text-base px-3 sm:px-4 py-2 md:text-lg lg:text-base text-nowrap rounded-lg! self-start sm:self-auto w-full"
                >
                  Download Brochure
                </button>
              </div>
              <button className="bg-[#E64237] rounded-lg py-2 md:text-lg lg:text-base">
                <a href="/unico">Explore Now</a>
              </button>
            </div>
          </div>
        </div>

        {/* Completed Projects */}
        <div className="pt-6 pb-12">
          <h2 className="text-3xl text-center font-semibold text-white py-6">
            Completed Projects
          </h2>

          {/* Card */}
          <div className="border border-white/1 backdrop-blur-[50px] shadow-[0px_16.54px_33.09px_0px_#0000001A] bg-white/15 p-6 sm:p-10 md:p-12 lg:p-6 xl:px-24 xl:pt-12 2xl:px-32 rounded-3xl mx-6 sm:mx-18 md:mx-24 2xl:mx-42 mt-6">
            {projects.map((item, index) => {
              return (
                <>
                  <CompletedProjects
                    current={projectImageStates[item.imageKey]}
                    setCurrent={(newIndex: number) =>
                      updateProjectImageState(item.imageKey, newIndex)
                    }
                    images={projectImages[item.imageKey]}
                    project={item}
                    key={index}
                  />
                  {index < projects.length - 1 && (
                    <div className="my-12 lg:my-16 border border-zinc-400" />
                  )}
                </>
              );
            })}
          </div>
        </div>

        {/* FAQ Section - Optimized for AI */}
        <FAQSection 
          faqs={FAQ_DATA.projects}
          title="Frequently Asked Questions About Our Projects"
          className="bg-transparent text-white"
        />

        {/* Footer */}
        <Footer />
      </div>
    </div>
    </GEOWrapper>
  );
};

export default memo(Projects);

const CompletedProjects = memo(({
  current,
  setCurrent,
  images,
  project,
}: {
  current: number;
  setCurrent: (index: number) => void;
  images: string[];
  project: Project;
}) => {
  return (
    <div className="lg:flex items-center justify-center lg:gap-7 xl:gap-10">
      {/* Images */}
      <div className="lg:w-[50%] flex flex-col items-center justify-center xl:gap-6 2xl:gap-8">
        <img
          src={images[current]}
          alt=""
          className="aspect-video w-full h-[220px] lg:h-[100%] 2xl:h-[312px] mb-4 md:mb-0 object-cover bg-top rounded-xl"
        />
        <ImageController
          current={current}
          setCurrent={setCurrent}
          images={images}
        />
      </div>
      {/* Texts */}
      <div className="text-white flex flex-col justify-between gap-4 mt-4 md:mt-0 sm:gap-6 lg:gap-3.5 2xl:gap-8.5">
        {/* 1st Heading */}
        <div className="flex flex-col lg:flex-row items-start gap-3 md:gap-12 lg:gap-16 xl:gap-18 2xl:gap-20">
          <h2 className="font-semibold text-lg md:text-xl lg:text-xl 2xl:text-2xl uppercase text-nowrap">
            {project.name === "Shivtirth Apartments by gaikwad corp" ? (
              <>
                SHIVTIRTH APARTMENTS <br />
                BY GAIKWAD CORP
              </>
            ) : (
              project.name
            )}
          </h2>
          {project.name !== "Shivtirth Apartments by gaikwad corp" && (
            <h2 className="md:text-xl lg:text-base 2xl:text-xl text-nowrap">
              RERA No: {project.reraNo}
            </h2>
          )}
        </div>

        {/* 2nd Line */}
        <div
          className={
            project.name === "Icon Tower"
              ? "flex flex-col 2xl:justify-start 2xl:gap-1 font-extralight"
              : "flex items-center justify-between 2xl:justify-start 2xl:gap-18 font-extralight"
          }
        >
          {/* Wrapper for both floorplan rows */}
          <div className="flex flex-col md:flex-row gap-2 md:gap-6">
            <div className="flex items-center gap-2">
              {project.name === "Icon Tower" ? (
                <img
                  src="/icons/floorplan.png"
                  alt="icon-1"
                  className="size-5 md:size-8 lg:size-5"
                />
              ) : (
                <img
                  src="/icons/double-bed.png"
                  alt="icon-1"
                  className="size-6 md:size-8 lg:size-6"
                />
              )}
              <p className="md:text-xl lg:text-base md:font-medium">
                {project.bedrooms}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <img
                src="/icons/floorplan.png"
                alt="icon-1"
                className="size-5 md:size-8 lg:size-5"
              />
              <p className="md:text-xl lg:text-base md:font-medium text-nowrap">
                {project.size}
              </p>
            </div>
          </div>
        </div>

        {/* 3rd Line */}
        <div>
          <p className="font-extralight text-sm md:text-lg lg:text-sm italic 2xl:tracking-wide leading-6">
            {project.description}
          </p>
        </div>

        {/* 4th Line */}
        <div className="flex items-center -mx-6 2xl:mx-0 2xl:w-fit 2xl:gap-12">
          {/* Floors */}
          <div className="text-center border-r-1 w-full flex flex-col gap-2 2xl:px-6">
            <h2 className="font-extralight tracking-wider text-sm md:text-xl lg:text-lg">
              Floors
            </h2>
            <h2 className="text-lg md:text-xl lg:text-lg">{project.floors}</h2>
          </div>
          {/* Units */}
          <div className="text-center border-r-1 w-full flex flex-col gap-2 2xl:px-6">
            <h2 className="font-extralight tracking-wider text-sm md:text-xl lg:text-lg">
              Units
            </h2>
            <h2 className="text-lg md:text-xl lg:text-lg">{project.units}</h2>
          </div>
          {/* Sold */}
          <div className="text-center w-full flex flex-col gap-2 2xl:px-6">
            <h2 className="font-extralight tracking-wider text-sm md:text-xl lg:text-lg">
              Tower
            </h2>
            <h2 className="text-lg md:text-xl lg:text-lg">{project.tower}</h2>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex w-full ">
          {/* Project Location */}
          <div className="flex flex-col items-start gap-2 justify-between w-full">
            <h2 className="">Project Location</h2>
            <a
              href={project.location}
              target="_blank"
              rel="noopener noreferrer"
              className="cursor-pointer"
            >
              <button className="cursor-pointer bg-white text-black px-3 sm:px-4 py-2 rounded-lg! flex items-center gap-2 text-[13px] sm:text-base text-nowrap md:text-lg lg:text-base">
                <img
                  src="/icons/google-maps.png"
                  alt="google-map"
                  className="w-3 sm:w-4 md:w-5 lg:w-4 cursor-pointer"
                />
                Google Maps
              </button>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
});
