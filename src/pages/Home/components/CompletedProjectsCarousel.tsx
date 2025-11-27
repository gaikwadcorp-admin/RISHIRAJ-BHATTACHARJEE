import { useState, useMemo, useCallback } from "react";

// Move static data outside component to prevent re-creation on every render
const projectImages = [
  {
    id: 1,
    name: "GAIKWAD NIRVANAS",
    image: "/NIRVANAS/Nirvana-Correct-2.png",
    bedrooms: "2BHK + 3BHK",
    area: "770-1077 sqft",
  },
  {
    id: 2,
    name: "SHIVTIRTH APARTMENTS BY GAIKWAD CORP",
    image: "/SHIVTIRTH/Shiv-1.png",
    bedrooms: "1BHKs",
    area: "354-430 sqft",
  },
  {
    id: 3,
    name: "GAIKWAD MIRO",
    image: "/MIRO/miro-2.jpg",
    bedrooms: "2BHKs",
    area: "644-757 sqft",
  },
  {
    id: 4,
    name: "ICON TOWER",
    image: "/ICON TOWERS/icon-2.webp",
    bedrooms: "44 Corporate Offices + 9 Commercial Shops",
    area: "267-1333 sqft",
  },
];

// Static constants
const ITEMS_PER_VIEW = 2;
const TOTAL_PROJECTS = projectImages.length;

// Type for project data
type Project = {
  id: number;
  name: string;
  image: string;
  bedrooms: string;
  area: string;
};

// Individual Project Card Component for better memoization
const ProjectCard = ({ project }: { project: Project }) => {
  return (
    <div className="relative rounded-lg overflow-hidden w-full h-[200px] sm:h-auto transition-all duration-300 ease-in-out will-change-transform">
      <img
        src={project.image}
        alt={project.name}
        className="w-full h-auto object-contain"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black"></div>
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 text-white text-center flex flex-col items-center gap-3 px-4">
        <h2 className="text-base sm:text-lg md:font-semibold md:tracking-wider text-nowrap">
          {project.name === "SHIVTIRTH APARTMENTS BY GAIKWAD CORP" ? (
            <>
              SHIVTIRTH APARTMENTS <br />
              BY GAIKWAD CORP
            </>
          ) : (
            project.name
          )}
        </h2>
        <div className="flex items-center justify-center sm:gap-5 font-extralight flex-wrap">
          <div className="flex items-center gap-4 sm:gap-2">
            <img
              src={
                project.name === "ICON TOWER"
                  ? "/icons/floorplan.png"
                  : "/icons/double-bed.png"
              }
              alt="icon"
              className="size-5"
              loading="lazy"
            />
            <p className="text-nowrap">
              {project.name === "ICON TOWER" ? (
                <>
                  {/* Always show "44 Corporate Offices" */}
                  <span>44 Corporate Offices</span>

                  {/* On mobile: show "+ 9 Commercial Shops" on new line */}
                  <span className="block sm:inline"> + 9 Commercial Shops</span>
                </>
              ) : (
                project.bedrooms
              )}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <img
              src="/icons/floorplan.png"
              alt="floor area"
              className="size-5"
              loading="lazy"
            />
            <p>{project.area}</p>
          </div>
        </div>
        <a
          href="/projects"
          className="bg-white px-3 py-2 rounded-full text-xs md:text-sm text-black transition-transform hover:scale-105 active:scale-95"
        >
          View Details
        </a>
      </div>
    </div>
  );
};

// Navigation Button Component
type NavigationButtonProps = {
  onClick: () => void;
  direction: "prev" | "next";
  className?: string;
};

const NavigationButton = ({
  onClick,
  direction,
  className = "",
}: NavigationButtonProps) => {
  const iconSrc =
    direction === "prev"
      ? "/icons/comp-proj-left-arrow.png"
      : "/icons/comp-proj-right-arrow.png";

  const altText = direction === "prev" ? "previous projects" : "next projects";

  return (
    <button
      onClick={onClick}
      className={`transition-transform hover:scale-110 active:scale-95 cursor-pointer ${className}`}
      aria-label={`Navigate to ${
        direction === "prev" ? "previous" : "next"
      } projects`}
    >
      <img
        src={iconSrc}
        alt={altText}
        className="w-14 md:w-16"
        loading="lazy"
      />
    </button>
  );
};

const CompletedProjectsCarousel = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Memoized navigation functions to prevent re-creation
  const goToNext = useCallback(() => {
    setCurrentSlide((prev) =>
      prev >= TOTAL_PROJECTS - ITEMS_PER_VIEW ? 0 : prev + ITEMS_PER_VIEW
    );
  }, []);

  const goToPrevious = useCallback(() => {
    setCurrentSlide((prev) =>
      prev <= 0 ? TOTAL_PROJECTS - ITEMS_PER_VIEW : prev - ITEMS_PER_VIEW
    );
  }, []);

  // Memoized visible slides calculation
  const visibleSlides = useMemo(() => {
    return Array.from({ length: ITEMS_PER_VIEW }, (_, i) => {
      const index = (currentSlide + i) % TOTAL_PROJECTS;
      return projectImages[index];
    });
  }, [currentSlide]);

  // Keyboard navigation
  const handleKeyDown = useCallback(
    (event: React.KeyboardEvent<HTMLDivElement>) => {
      if (event.key === "ArrowLeft") {
        goToPrevious();
      } else if (event.key === "ArrowRight") {
        goToNext();
      }
    },
    [goToPrevious, goToNext]
  );

  return (
    <div
      className="select-none"
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="region"
      aria-label="Completed Projects Carousel"
    >
      {/* Title */}
      <h2 className="text-center text-white text-2xl md:text-3xl lg:text-2xl py-12 font-medium">
        Completed Projects
      </h2>

      <div className="relative">
        {/* Projects Container */}
        <div className="flex flex-col gap-8 lg:flex-row w-full text-white md:px-32 lg:px-24 2xl:px-42">
          {visibleSlides.map((project) => (
            <ProjectCard
              key={`${project.id}-${currentSlide}`}
              project={project}
            />
          ))}
        </div>

        {/* Navigation Controls */}
        <div className="flex gap-3 items-center justify-center mt-3 md:mt-5">
          <NavigationButton onClick={goToPrevious} direction="prev" />
          <NavigationButton onClick={goToNext} direction="next" />
        </div>
      </div>
    </div>
  );
};

export default CompletedProjectsCarousel;
