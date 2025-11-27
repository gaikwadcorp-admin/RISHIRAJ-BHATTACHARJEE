import { motion } from "motion/react";
import { useEffect, useState, useCallback } from "react";

// Define the position type
interface Position {
  x: number;
  y: number;
}

const MouseFollower: React.FC = () => {
  const [position, setPosition] = useState<Position>({ x: 0, y: 0 });
  const [followerColor, setFollowerColor] = useState<string>("#E74238"); // Default to red

  // Debounced mouse position update to reduce re-renders
  const updateMousePosition = useCallback(
    (e: MouseEvent) => {
      const element = document.elementFromPoint(e.clientX, e.clientY);
      if (element) {
        const style = window.getComputedStyle(element);
        const bgColor = style.backgroundColor;

        // Convert computed RGB to hex for comparison
        const rgbToHex = (r: number, g: number, b: number) =>
          `#${[r, g, b].map(x => x.toString(16).padStart(2, "0")).join("")}`;
        const rgb = bgColor.match(/\d+/g);
        if (rgb && rgb.length === 3) {
          const r = parseInt(rgb[0]);
          const g = parseInt(rgb[1]);
          const b = parseInt(rgb[2]);
          const hexColor = rgbToHex(r, g, b).toUpperCase();

          // Define your app's specific colors
          const darkGray = "#17262A";
          const red = "#E74238";
          const white = "#FFFFFF";

          // Set follower color based on background
          if (hexColor === darkGray) {
            setFollowerColor(red);
          } else if (hexColor === red || hexColor === white) {
            setFollowerColor(darkGray);
          }
        }
      }
      setPosition({ x: e.clientX, y: e.clientY });
    },
    [] // Empty dependency array since this callback doesn't depend on external state
  );

  useEffect(() => {
    // Debounce the mousemove event using requestAnimationFrame
    let rafId: number;
    const handleMouseMove = (e: MouseEvent) => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => updateMousePosition(e));
    };

    window.addEventListener("mousemove", handleMouseMove);

    // Cleanup event listener on unmount
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(rafId);
    };
  }, [updateMousePosition]);

  return (
    <motion.div
      className="fixed w-4 h-4 rounded-full pointer-events-none z-50"
      style={{ background: followerColor }} // Dynamic color based on background
      animate={{ x: position.x - 8, y: position.y - 8 }}
      transition={{ type: "spring", stiffness: 200, damping: 20 }}
    />
  );
};

export default MouseFollower;