import { blogs } from "@/lib/blogs";
import React from "react";
import { Link } from "react-router-dom";

const Blogs: React.FC = () => {
  // Get the featured blog (first one)
  const featuredBlog = blogs[0];

  // Get the rest of the blogs for the grid
  const otherBlogs = blogs.slice(1);

  // Extract first paragraph from content for preview
  const getPreviewText = (content: string) => {
    const tempDiv = document.createElement("div");
    tempDiv.innerHTML = content;
    const firstParagraph = tempDiv.querySelector("p");
    return firstParagraph?.textContent || "";
  };

  return (
    <>
      {/* Mobile & Tablets */}
      <div className="lg:hidden bg-gradient-to-b from-[#CE3631] to-[#E64237E5] p-6 md:px-20 montserrat-regular">
        <h2 className="text-2xl md:text-3xl text-white font-semibold text-center uppercase mt-6">
          our blogs
        </h2>

        {/* Featured Blog */}
        <Link to={`/blogs/${featuredBlog.slug}`}>
          <div className="bg-white sm:w-[70%] sm:mx-auto mt-12 flex flex-col justify-center items-center gap-4 p-6 md:p-10 rounded-[40px] md:rounded-[70px] hover:shadow-xl transition-shadow">
            <img
              loading="lazy"
              src={featuredBlog.image}
              alt={featuredBlog.title}
              className="w-full rounded-lg"
            />
            <p className="font-semibold self-start md:text-xl">
              {featuredBlog.title}
            </p>
            <p className="self-start text-sm md:text-lg text-zinc-500">
              {featuredBlog.date}
            </p>
          </div>
        </Link>

        <hr className="text-white my-12" />

        {/* All Articles */}
        <div className="sm:px-12">
          <h2 className="text-2xl text-white font-semibold text-center uppercase mb-6">
            Read All Articles
          </h2>
          {otherBlogs.map((blog) => (
            <Link key={blog.slug} to={`/blogs/${blog.slug}`} className="block">
              <div className="flex items-center gap-5 p-4 rounded-lg mb-4 hover:bg-white/10 transition-colors">
                <img
                  loading="lazy"
                  src={blog.image}
                  alt={blog.title}
                  className="w-32 md:w-42 rounded-lg"
                />
                <div className="flex flex-col justify-between gap-4">
                  <p className="text-white font-medium text-sm md:text-lg">
                    {blog.title}
                  </p>
                  <p className="text-white/70 text-xs md:text-lg">
                    {blog.date}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Web */}
      <div className="hidden relative lg:flex flex-col gap-12 bg-gradient-to-b from-[#CE3631] to-[#E64237E5] p-20 montserrat-regular">
        {/* Pattern in extreme back layer */}
        <div className="absolute inset-0 w-full h-full object-cover bg-[url('/gray-pattern.png')] bg-[length:1300px_750px] bg-repeat bg-bottom opacity-30 z-10" />

        {/* Content in front layer */}
        <div className="relative z-10">
          <h2 className="text-xl md:text-2xl font-semibold text-center mb-10 text-white">
            Our Blogs
          </h2>
        </div>

        <div className="flex gap-4 w-full relative z-10">
          {/* Featured Blog */}
          <Link
            to={`/blogs/${featuredBlog.slug}`}
            className="bg-white p-12 flex flex-col items-start justify-evenly gap-6 rounded-xl w-[60%] hover:shadow-2xl transition-shadow"
          >
            <div className="flex flex-col gap-2">
              <h2 className="text-3xl font-semibold">{featuredBlog.title}</h2>
              <p className="text-xs text-zinc-500">{featuredBlog.date}</p>
            </div>
            <p className="text-lg line-clamp-3">
              {getPreviewText(featuredBlog.content)}
            </p>
            <button
              onClick={(e) => {
                e.preventDefault();
                window.location.href = `/blogs/${featuredBlog.slug}`;
              }}
              className="bg-[#17262A] px-4 py-3 cursor-pointer text-white w-fit rounded-xl hover:bg-[#17262A]/90 transition-colors"
            >
              Read More
            </button>
          </Link>

          {/* Other Blogs Grid */}
          <div className="bg-white rounded-xl grid grid-cols-2 gap-8 items-start justify-center w-[40%] p-8">
            {otherBlogs.slice(0, 4).map((blog) => (
              <Link
                key={blog.slug}
                to={`/blogs/${blog.slug}`}
                className="flex flex-col gap-2 hover:scale-105 transition-transform"
              >
                <img
                  src={blog.image}
                  alt={blog.title}
                  className="w-full rounded-lg"
                />
                <p className="font-semibold text-sm">{blog.title}</p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default Blogs;
