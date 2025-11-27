import { ArrowRight, Linkedin } from "lucide-react";

const Footer = () => {
  return (
    <div className="bg-[#17262A] p-6 text-white md:flex md:flex-col md:gap-4 lg:items-center lg:justify-between lg:p-18">
      {/* Web */}
      <div className="lg:flex justify-evenly w-full">
        <div>
          <img
            loading="lazy"
            src="/gaikwad-footer-logo.png"
            alt="logo"
            className="w-48 md:w-62 lg:w-52"
          />
          {/* Logos */}
          <div className="flex gap-3 lg:gap-5 py-7">
            <a
              href="https://www.instagram.com/gaikwad.corp/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                loading="lazy"
                src="/icons/instagram.png"
                alt="instagram"
                className="w-4 lg:w-6 ml-2"
              />
            </a>
            <a
              href="https://www.facebook.com/profile.php?id=61575813972287"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                loading="lazy"
                src="/icons/facebook.png"
                alt="facebook"
                className="w-4 lg:w-6"
              />
            </a>
            <a
              href="https://www.linkedin.com/company/gaikwad-corp/?viewAsMember=true"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Linkedin />
            </a>
            <a href="https://x.com/GaikwadDevelop" target="_blank" rel="noopener noreferrer">
              <img
                loading="lazy"
                src="/icons/x.png"
                alt="x"
                className="w-4 lg:w-6"
              />
            </a>
          </div>
        </div>
        {/* Links */}
        <div className="flex flex-col justify-between gap-4">
          <ul className="ml-2 flex flex-col md:flex-row gap-5 md:gap-8 text-lg text-nowrap">
            <li>
              <a href="/unico">Home</a>
            </li>
            <li>
              <a href="/about">About Us</a>
            </li>
            <li>
              <a href="/career">Career</a>
            </li>
            <li>
              <a href="/projects">Projects</a>
            </li>
            <li>
              <a href="/unico">Unico</a>
            </li>
            <li>
              <a href="/blogs">Blogs</a>
            </li>
            <li>
              <a href="/newsletter">Newsletter</a>
            </li>
            <li>
              <a href="/privacy">Privacy Policy</a>
            </li>
          </ul>
          <div className="hidden lg:block ">
            <div className=" w-fit ml-auto">
              <p className="text-sm ml-2 py-6 font-light">
                Sign up for exclusive offers & news
              </p>
              <div className="flex border-b w-fit pb-2 ml-2 text-right">
                <input type="text" placeholder="Enter Email" />
                <ArrowRight strokeWidth={1} className="text-white" />
              </div>
            </div>
            <h2 className="text-center text-[#808080] lg:w-fit lg:p-0 lg:mt-10 lg:text-sm px-10 w-fit md:w-full md:text-xl leading-7 pt-12">
              COPYRIGHT 2025 REAL ESTATE ALL RIGHTS RESERVED
            </h2>
          </div>
        </div>
      </div>
      {/* Mobile */}
      <div className="lg:hidden">
        <p className="text-sm ml-2 py-6 font-light">
          Sign up for exclusive offers & news
        </p>
        <div className="flex border-b w-fit pb-2 ml-2">
          <input type="text" placeholder="Enter Email" />
          <ArrowRight strokeWidth={1} className="text-white" />
        </div>
        <h2 className="text-center text-[#808080] px-10 w-fit md:w-full md:text-xl leading-7 pt-12">
          COPYRIGHT 2025 REAL ESTATE ALL RIGHTS RESERVED
        </h2>
      </div>
    </div>
  );
};

export default Footer;
