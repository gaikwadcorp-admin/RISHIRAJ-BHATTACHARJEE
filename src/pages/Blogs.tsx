import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { blogs } from "@/lib/blogs";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const Blogs = () => {
  return (
    <div className="relative">
      <div
        className="relative z-10 bg-gradient-to-b from-[#CE3631] to-[#E64237E5] p-6 montserrat-regular"
        style={{
          backgroundImage: `url('/gray-pattern.png'), linear-gradient(to bottom, #CE3631, #E64237E5)`,
          backgroundSize: "1300px 750px, auto",
          backgroundRepeat: "repeat, no-repeat",
          backgroundPosition: "bottom, center",
          backgroundBlendMode: "overlay",
        }}
      >
        <Header />
        <h2 className="text-2xl md:text-3xl text-white font-semibold text-center uppercase mt-12">
          our blogs
        </h2>

        {/* Featured Blog - Mobile Card */}
        <div className="lg:hidden bg-white mt-12 flex flex-col justify-center items-center gap-4 p-6 sm:mx-24 md:p-8 md:mx-18 rounded-[40px] md:rounded-[50px]">
          <img loading="lazy" src="/blogs-1.png" alt="blog-1" className="" />
          <Link to={"/blogs/why-pune-is-emerging-as-indias-hottest-real-estate-destination-in-2025"}>
            <p className="font-semibold md:w-full md:text-xl">
              Why Pune is Emerging as India’s Hottest Real Estate Destination in
              2025
            </p>
          </Link>
          <p className="self-start text-sm md:text-lg text-zinc-500">
            01 Oct, 2025
          </p>
        </div>

        {/* Featured Blog - Web Card */}
        <div className="hidden lg:flex bg-white rounded-3xl mx-18 mt-12">
          {/* Texts */}
          <div className="p-12 flex flex-col gap-4 w-full">
            <h2 className="text-2xl font-semibold">
              Why Pune is Emerging as India’s Hottest Real Estate Destination in
              2025
            </h2>
            <p className="text-xs text-zinc-500">12 jun, 2025</p>
            <ul className="list-disc ml-5">
              <li className="list-disc">Pune real estate 2025</li>
              <li>Buy property in Pune</li>
              <li>Pune housing trends</li>
              <li>Best residential projects in Ravet Pune</li>
              <li>Flats near Hinjewadi IT Park</li>
            </ul>
            <h2 className="text-xl font-semibold">
              Pune’s Evolution as a Metro City
            </h2>
            <p className="text-sm">
              Pune has transformed from a cultural capital into one of India’s
              fastest-growing metros. With the IT industry, world-class
              education, and a thriving manufacturing hub, Pune is now on every
              homebuyer’s and investor’s radar. Compared to Mumbai, Pune offers
              affordability without compromising lifestyle, making it the go-to
              city for young professionals and NRIs.
            </p>
            <button className="w-fit bg-[#17262A] text-white px-8 py-2 rounded-lg mt-6">
              Read More
            </button>
          </div>
          {/* image */}
          <div className="w-full">
            <img src="/blogs-img.png" alt="" />
          </div>
        </div>

        <hr className="text-white my-12 lg:hidden" />

        <div className="sm:mx-20 md:px-18">
          <h2 className="text-2xl md:text-3xl text-white font-semibold text-center uppercase mb-6 lg:mt-18">
            Read All Articles
          </h2>

          {/* Mobile Articles Grid */}
          <div className="lg:hidden">
            {blogs.map((article, index) => (
              <div
                key={index}
                className="flex items-center gap-5 p-4 rounded-lg mb-4"
              >
                <img
                  loading="lazy"
                  src={article.image}
                  alt=""
                  className="aspect-video w-32 md:w-42"
                />
                <div className="flex flex-col justify-between gap-4">
                  <p className="text-white font-medium text-sm md:text-xl">
                    {article.title}
                  </p>
                  <p className="text-white/70 text-xs md:text-lg">
                    {article.date}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Web Articles Grid */}
          <div className="hidden lg:grid grid-cols-3 gap-6 my-12">
            {blogs.map((article, index) => (
              <Link key={article.slug} to={`/blogs/${article.slug}`}>
                <div
                  key={index}
                  className="flex items-center gap-5 p-4 rounded-[40px] mb-4 hover:bg-[#A71E22]/50"
                >
                  <div>
                    <img
                      loading="lazy"
                      src={article.image}
                      alt=""
                      className="aspect-video rounded-4xl"
                    />
                    <div className="flex flex-col justify-between gap-4">
                      <p className="text-white font-medium text-sm md:text-xl mt-4">
                        {article.title}
                      </p>
                      <p className="text-white/70 text-xs md:text-lg">
                        {article.date}
                      </p>
                    </div>
                    <p className="flex gap-3 text-white mt-8">
                      Read More <ArrowRight />
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Blogs;
