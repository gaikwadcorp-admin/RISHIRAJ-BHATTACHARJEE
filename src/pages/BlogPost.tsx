import Footer from "../components/Footer";
import Header from "@/components/Header";
import { useParams } from "react-router-dom";
import { blogs } from "@/lib/blogs";

const BlogPost = () => {
  const { slug } = useParams();
  const blog = blogs.find((b) => b.slug === slug);

  if (!blog) {
    return (
      <div className="bg-gradient-to-r from-[#24343B] to-[#17262A] text-white p-6 min-h-screen">
        <Header />
        <div className="max-w-4xl mx-auto px-4 py-20 text-center">
          <h1 className="text-2xl">Blog not found</h1>
          <a
            href="/blogs"
            className="text-[#CE3631] underline mt-4 inline-block"
          >
            ← Back to Blogs
          </a>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <>
      <div className="relative bg-gradient-to-r from-[#24343B] to-[#17262A] text-white p-6 montserrat-regular min-h-screen">
        <div className="absolute inset-0 bg-[url('/gray-pattern.png')] bg-[length:1300px_750px] bg-center bg-repeat opacity-20 pointer-events-none"></div>

        <div className="relative z-10">
          <Header />

          {/* Hero Section */}
          <div className="max-w-7xl mx-auto mt-12 lg:mt-18">
            <div className="lg:flex lg:gap-12 lg:items-center">
              <img
                loading="lazy"
                src={blog.image}
                alt={blog.title}
                className="w-full lg:w-1/2 rounded-2xl shadow-2xl"
              />

              <div className="mt-8 lg:mt-0 lg:w-1/2 flex flex-col gap-5">
                <h1 className="font-semibold text-2xl md:text-4xl lg:text-5xl leading-tight">
                  {blog.title}
                </h1>
                <p className="text-sm md:text-base text-zinc-400">
                  {blog.date}
                </p>

                {/* Keywords */}
                {blog.keywords && blog.keywords.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-4">
                    {blog.keywords.map((keyword, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-[#CE3631]/30 text-[#CE3631] text-xs rounded-full border border-[#CE3631]/50"
                      >
                        {keyword}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Blog Content */}
          <div className="max-w-7xl mx-auto mt-16 lg:mt-24">
            <div
              className="blog-content prose prose-invert prose-lg max-w-none"
              dangerouslySetInnerHTML={{ __html: blog.content }}
              style={{
                fontSize: "1.125rem",
                lineHeight: "1.75rem",
              }}
            />
          </div>

          {/* Related Blogs Section */}
          <div className="max-w-7xl mx-auto mt-20 lg:mt-32 px-4 md:px-8 pb-20">
            <h2 className="text-2xl md:text-3xl font-semibold text-center mb-12">
              Related Articles
            </h2>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {blogs
                .filter((b) => b.slug !== slug)
                .slice(0, 3)
                .map((relatedBlog) => (
                  <a
                    key={relatedBlog.slug}
                    href={`/blogs/${relatedBlog.slug}`}
                    className="group"
                  >
                    <div className="bg-white/5 rounded-2xl overflow-hidden hover:bg-white/10 transition-all duration-300 border border-white/10">
                      <img
                        src={relatedBlog.image}
                        alt={relatedBlog.title}
                        className="w-full aspect-video object-cover"
                      />
                      <div className="p-6">
                        <h3 className="font-semibold text-lg mb-3 group-hover:text-[#CE3631] transition-colors">
                          {relatedBlog.title}
                        </h3>
                        <p className="text-sm text-zinc-400">
                          {relatedBlog.date}
                        </p>
                      </div>
                    </div>
                  </a>
                ))}
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default BlogPost;
