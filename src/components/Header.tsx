import { AlignRight, Phone, XIcon } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { useLocation } from "react-router-dom";

const Header = () => {
  const [isPanelOpen, setIsPanelOpen] = useState(false);

  // Inside your Navbar component
  const location = useLocation();

  // Define which routes use which accent
  const getAccentColor = () => {
    if (location.pathname.startsWith("/blogs")) {
      return "bg-white";
    } else {
      return "bg-[#CE3631]"; // default
    }
  };

  const accentClass = getAccentColor();

  const togglePanel = () => {
    setIsPanelOpen(!isPanelOpen);
  };

  return (
    <div className="flex items-center justify-between py-8 px-3 sm:px-8 md:px-12 2xl:px-12 text-white z-10">
      <img
        src="/logo.png"
        alt=""
        className="w-1/3 sm:w-1/4 md:w-1/5 lg:w-2/10 2xl:w-1/7"
      />
      <AlignRight onClick={togglePanel} className="text-white lg:hidden" />
      <ul className="hidden lg:flex gap-3 mx-auto xl:text-lg xl:gap-12 lg:gap-12">
        {[
          { to: "/", label: "Home" },
          { to: "/about", label: "About Us" },
          { to: "/career", label: "Career" },
          { to: "/projects", label: "Projects" },
          { to: "/unico", label: "Unico" },
          { to: "/blogs", label: "Blogs" },
        ].map((item) => (
          <li key={item.to} className="relative group">
            <Link
              to={item.to}
              className="relative z-10 py-2 px-1 transition-colors duration-300"
            >
              {item.label}
            </Link>
            {/* Sliding underline */}
            <span
              className={`absolute bottom-0 left-0 w-0 h-0.5 transition-all duration-300 group-hover:w-full ${accentClass}`}
            ></span>
          </li>
        ))}
      </ul>

      <button className="hidden lg:flex items-center gap-2 bg-[#CE3631] px-3 py-2 rounded-xl">
        <Phone fill="#ffffff" stroke="none" />
        Contact Us
      </button>

      {/* Side Panel */}
      <div
        className={`fixed top-0 right-0 h-full w-64 md:w-[24rem] bg-black text-white transition-transform duration-300 ease-in-out z-10 ${
          isPanelOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex justify-end p-4">
          <XIcon
            className="cursor-pointer m-4 size-8 md:size-12"
            strokeWidth={1}
            onClick={togglePanel}
          />
        </div>
        <ul className="mx-6 mt-6 flex flex-col gap-6 md:gap-8 text-xl md:text-2xl">
          <Link to="/" className="border-b border-zinc-500 pb-3 md:pb-5">
            Home
          </Link>
          <Link to="/about" className="border-b border-zinc-500 pb-3 md:pb-5">
            About Us
          </Link>
          <Link to="/career" className="border-b border-zinc-500 pb-3 md:pb-5">
            Career
          </Link>
          <Link
            to="/projects"
            className="border-b border-zinc-500 pb-3 md:pb-5"
          >
            Projects
          </Link>
          <Link to="/unico" className="border-b border-zinc-500 pb-3 md:pb-5">
            Unico
          </Link>
          <Link to="/blogs" className="border-b border-zinc-500 pb-3 md:pb-5">
            Blogs
          </Link>
          <Link to="/unico" className="border-b border-zinc-500 pb-3 md:pb-5">
            Newsletter
          </Link>
        </ul>
      </div>
    </div>
  );
};

export default Header;
