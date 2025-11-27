"use client";

import { cn } from "@/lib/utils";
import { motion, stagger, useAnimate, useInView } from "motion/react";
import { useEffect } from "react";

export const TypewriterEffect = ({
  words,
  className,
  cursorClassName,
}: {
  words: {
    text: string;
    className?: string;
  }[];
  className?: string;
  cursorClassName?: string;
}) => {
  // Split text inside of words into array of characters
  const wordsArray = words.map((word) => {
    return {
      ...word,
      text: word.text.split(""),
    };
  });

  const [scope, animate] = useAnimate();
  const isInView = useInView(scope);

  useEffect(() => {
    if (isInView) {
      const animateLoop = async () => {
        while (true) {
          // Show characters
          await animate(
            "span",
            {
              display: "inline-block",
              opacity: 1,
              width: "fit-content",
            },
            {
              duration: 0.3,
              delay: stagger(0.1),
              ease: "easeInOut",
            }
          );
          // Wait for a moment after showing all characters
          await new Promise((resolve) => setTimeout(resolve, 6000));
          // Hide characters
          await animate(
            "span",
            {
              opacity: 0,
              display: "none",
            },
            {
              duration: 0.3,
              delay: stagger(0.1, { from: "last" }), // Reverse stagger for hiding
              ease: "easeInOut",
            }
          );
          // Wait before restarting
          await new Promise((resolve) => setTimeout(resolve, 500));
        }
      };

      animateLoop();
    }
  }, [isInView, animate]);

  const renderWords = () => {
    return (
      <motion.div ref={scope} className="inline">
        {wordsArray.map((word, idx) => {
          return (
            <div key={`word-${idx}`} className="inline-block">
              {word.text.map((char, index) => (
                <motion.span
                  initial={{ opacity: 0, display: "none" }}
                  key={`char-${index}`}
                  className={cn(
                    `dark:text-white text-white`,
                    word.className
                  )}
                >
                  {char}
                </motion.span>
              ))}
              &nbsp;
            </div>
          );
        })}
      </motion.div>
    );
  };

  return (
    <div
      className={cn(
        "text-base sm:text-xl md:text-3xl lg:text-5xl font-bold text-center",
        className
      )}
    >
      {renderWords()}
      <motion.span
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{
          duration: 0.8,
          repeat: Infinity,
          repeatType: "reverse",
        }}
        className={cn(
          "inline-block rounded-sm w-[4px] h-5 md:h-6 lg:h-10 bg-blue-500",
          cursorClassName
        )}
      />
    </div>
  );
};