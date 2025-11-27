import React, { useState } from "react";
import { motion, AnimatePresence, type Variants } from "framer-motion";

interface TeamMember {
  name: string;
  designation: string;
  image: string;
  linkedin: string;
}

const MeetTheTeam: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const teamMembers: TeamMember[] = [
    {
      name: "Prathamesh Gaikwad",
      designation: "Director & MD",
      image: "/MD.png",
      linkedin: "https://www.linkedin.com/in/prathamesh-gaikwad-0248b9238/",
    },
    {
      name: "Adv. Manasi Panchal",
      designation: "Legal Head",
      image: "/Legal-Head.webp",
      linkedin:
        "https://www.linkedin.com/in/advocate-supriya-sagaonkar-panchal-0384b2a7",
    },
    {
      name: "Vivek Parkhe",
      designation: "Sales Head",
      image: "/Sales-Head.webp",
      linkedin: "https://www.linkedin.com/in/vivek-parkhe-b7025aba",
    },
    {
      name: "Mrs. Manisha Ladgaonkar",
      designation: "CRM",
      image: "/CRM.webp",
      linkedin:
        "https://www.linkedin.com/in/manisha-ladgaonkar-606106361?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
    },
    {
      name: "Miss. Siddhi Dhavle",
      designation: "Marketing Executive",
      image: "/Siddhi-Dhavale.webp",
      linkedin:
        "⁠https://www.linkedin.com/in/siddhi-dhavale-0286b12ba?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app",
    },
    {
      name: "Miss. Reema Hinge",
      designation: "HR & Admin Manager",
      image: "/Reema-Hinge.jpg",
      linkedin:
        "⁠https://www.linkedin.com/in/reema-hinge-8b73a1212?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app",
    },
    {
      name: "Mrs. Reena Acharya",
      designation: "Sales Manager",
      image: "/Reena.webp",
      linkedin:
        "https://www.linkedin.com/in/reena-acharya-57ba81360?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
    },
    {
      name: "Mr. Yash Motwani",
      designation: "Sr. Sales Executive",
      image: "/Yash-Motwani.webp",
      linkedin:
        "https://www.linkedin.com/in/yash-motwani-ba3a81360?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
    },
    {
      name: "Mr. Akshay Bharekar",
      designation: "Sourcing manager",
      image: "/Askhay.webp",
      linkedin: "https://www.linkedin.com/in/akshay-bharekar-058927342?",
    },
    {
      name: "Amit Wadekar",
      designation: "Liaisoning Manager",
      image: "/Lisoning-Manager.webp",
      linkedin: "https://www.linkedin.com/in/amit-wadekar-04a976360",
    },
    {
      name: "Mr. Pradip Halke",
      designation: "Project Head",
      image: "/Project-Head.webp",
      linkedin: "https://www.linkedin.com/in/pradip-halake-98332637b",
    },
    {
      name: "Mr. Tanaji Bagal",
      designation: "Accounts Manager",
      image: "/Accounts-Manager.webp",
      linkedin: "https://www.linkedin.com/in/tanaji-bagal-b75b96360",
    },
    {
      name: "Mr. Shrikant Shete",
      designation: "Project Head",
      image: "/Project-Head-Unico.webp",
      linkedin: "https://www.linkedin.com/in/shrikant-shete-a9006a104",
    },
  ];

  const itemsPerView = 4;
  const totalSlides = Math.ceil(teamMembers.length / itemsPerView);

  const handleNavigation = (direction: "prev" | "next") => {
    if (isAnimating) return;

    setIsAnimating(true);

    if (direction === "next") {
      setCurrentIndex((prev) => (prev + 1) % totalSlides);
    } else {
      setCurrentIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
    }

    setTimeout(() => setIsAnimating(false), 600);
  };

  const getProgressPercentage = (): number => {
    return totalSlides > 1 ? ((currentIndex + 1) / totalSlides) * 100 : 100;
  };

  const getCurrentSlideItems = (): TeamMember[] => {
    const startIndex = currentIndex * itemsPerView;
    const endIndex = startIndex + itemsPerView;
    return teamMembers.slice(startIndex, endIndex);
  };

  // Animation variants without bouncy effects
  const containerVariants: Variants = {
    hidden: {
      opacity: 0,
    },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1,
        ease: "easeInOut",
        duration: 0.4,
      },
    },
    exit: {
      opacity: 0,
      transition: {
        staggerChildren: 0.05,
        staggerDirection: -1,
        ease: "easeInOut",
        duration: 0.3,
      },
    },
  };

  const cardVariants: Variants = {
    hidden: {
      opacity: 0,
      y: 30,
      scale: 0.95,
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
    exit: {
      opacity: 0,
      y: -30,
      scale: 0.95,
      transition: {
        duration: 0.3,
        ease: "easeIn",
      },
    },
  };

  const TeamCard: React.FC<{ member: TeamMember; index: number }> = ({
    member,
    index,
  }) => (
    <motion.div
      variants={cardVariants}
      whileHover={{
        scale: 1.03,
        y: -3,
        transition: { duration: 0.2, ease: "easeOut" },
      }}
      className="relative overflow-hidden rounded-xl cursor-pointer"
      initial="hidden"
      animate="visible"
      exit="exit"
    >
      <div
        className="w-full bg-cover bg-top bg-no-repeat h-[40vh] sm:h-[50vh] 2xl:h-[60vh] rounded-xl flex flex-col items-start justify-end pl-2 pb-2 relative"
        style={{ backgroundImage: `url('${member.image}')` }}
      >
        {/* Black overlay with hover effect */}
        <motion.div
          className="absolute inset-1 bg-black/10 rounded-xl"
          whileHover={{ backgroundColor: "rgba(23, 38, 42, 0.2)" }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
        />

        {/* Content */}
        <motion.div
          className="relative z-10"
          initial={{ y: 15, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{
            delay: 0.3 + index * 0.1,
            duration: 0.4,
            ease: "easeOut",
          }}
        >
          <div
            className="flex items-center gap-4"
            onClick={(e) => {
              e.stopPropagation();
              console.log(`Navigate to ${member.name}'s LinkedIn`);
              // navigate(member.linkedin);
              window.open(member.linkedin, "_blank", "noopener,noreferrer");
            }}
          >
            <div className="text-nowrap flex flex-col">
              <motion.h2
                className="text-xs lg:text-base font-semibold text-white"
                initial={{ x: -15, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{
                  delay: 0.4 + index * 0.1,
                  duration: 0.3,
                  ease: "easeOut",
                }}
              >
                {member.name}
              </motion.h2>
              <motion.h2
                className="text-xs text-white/90"
                initial={{ x: -15, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{
                  delay: 0.5 + index * 0.1,
                  duration: 0.3,
                  ease: "easeOut",
                }}
              >
                {member.designation}
              </motion.h2>
            </div>
            <motion.button
              className="transition-transform"
              onClick={(e) => {
                e.stopPropagation();
                console.log(`Navigate to ${member.name}'s LinkedIn`);
                // navigate(member.linkedin);
                window.open(member.linkedin, "_blank", "noopener,noreferrer");
              }}
              whileHover={{
                scale: 1.1,
                rotate: 3,
                transition: { duration: 0.2, ease: "easeOut" },
              }}
              whileTap={{
                scale: 0.95,
                transition: { duration: 0.1, ease: "easeInOut" },
              }}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{
                delay: 0.6 + index * 0.1,
                duration: 0.3,
                ease: "easeOut",
              }}
            >
              <img
                loading="lazy"
                src="/icons/linkedin.png"
                alt="linkedin"
                className="size-3 md:size-5 cursor-pointer"
              />
            </motion.button>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );

  return (
    <div className="bg-[#EBEAEA]">
      <div className="relative">
        {/* Pattern Background */}
        <div className="absolute inset-0 bg-[url('/red-pattern.png')] bg-[length:1300px_750px] bg-repeat bg-bottom opacity-30" />

        {/* Content Container */}
        <div className="relative z-10 py-12">
          <motion.h2
            className="text-center text-xl font-medium mb-8"
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            Meet The Team
          </motion.h2>

          {/* Carousel Container */}
          <div className="px-8 sm:px-12 md:px-32 lg:px-12 xl:px-42">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-8"
              >
                {getCurrentSlideItems().map((member, index) => (
                  <TeamCard
                    key={`${currentIndex}-${index}`}
                    member={member}
                    index={index}
                  />
                ))}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Controls */}
          <motion.div
            className="flex items-center justify-between px-8 sm:px-12 md:px-32 lg:px-12 xl:px-32 mt-8"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.4, ease: "easeOut" }}
          >
            {/* Progress Bar */}
            <div className="flex w-32 sm:w-40 md:w-48 lg:w-56 xl:w-64 2xl:w-72 bg-zinc-300 rounded-full overflow-hidden">
              <motion.div
                className="h-1 bg-blue-950 rounded-full"
                initial={{ width: "0%" }}
                animate={{ width: `${getProgressPercentage()}%` }}
                transition={{
                  duration: 0.6,
                  ease: "easeInOut",
                }}
              />
            </div>

            {/* Navigation Arrows */}
            <div className="flex items-center justify-end gap-1">
              <motion.button
                onClick={() => handleNavigation("prev")}
                disabled={currentIndex === 0 || isAnimating}
                className="transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                whileHover={{
                  scale: 1.05,
                  transition: { duration: 0.2, ease: "easeOut" },
                }}
                whileTap={{
                  scale: 0.98,
                  transition: { duration: 0.1, ease: "easeInOut" },
                }}
                initial={{ x: 15, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.7, duration: 0.3, ease: "easeOut" }}
              >
                <img
                  src="/icons/chevron-left.png"
                  alt="Previous"
                  className="size-12"
                />
              </motion.button>
              <motion.button
                onClick={() => handleNavigation("next")}
                disabled={currentIndex === totalSlides - 1 || isAnimating}
                className="transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                whileHover={{
                  scale: 1.05,
                  transition: { duration: 0.2, ease: "easeOut" },
                }}
                whileTap={{
                  scale: 0.98,
                  transition: { duration: 0.1, ease: "easeInOut" },
                }}
                initial={{ x: 15, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.8, duration: 0.3, ease: "easeOut" }}
              >
                <img
                  src="/icons/chevron-right.png"
                  alt="Next"
                  className="size-12"
                />
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default MeetTheTeam;
