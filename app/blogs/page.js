import Image from "next/image";
import Link from "next/link";
import NewsletterForm from "@/Components/NewsletterForm";
import { posts } from "@/lib/blogs";

export const metadata = {
  title: "Blogs — Fidalgo Patisserie",
  description:
    "Discover recipes, stories, and the art of patisserie from the Fidalgo kitchen. Read about our craft, ingredients, and inspirations.",
};

const featuredPost = posts[0];
const otherPosts = posts.slice(1);

export default function BlogsPage() {
  return (
    <div className="bg-[#1A2D1F] min-h-screen text-white">
      {/* Page Header */}
      <div className="border-b border-[#8d7356]/40 py-20 px-6 text-center">
        <p className="text-xs uppercase tracking-[0.5em] text-[#bba179] mb-5">◊ From Our Kitchen ◊</p>
        <h1 className="text-5xl md:text-6xl font-normal uppercase tracking-[0.2em] text-white mb-6">
          Stories & Craft
        </h1>
        <p className="text-sm text-white/50 max-w-xl mx-auto leading-loose">
          Recipes, techniques, seasonal inspirations, and the stories that shape every creation we make.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        {/* Featured Post */}
        <div className="group grid grid-cols-1 lg:grid-cols-2 gap-0 border border-[#8d7356]/40 mb-16 overflow-hidden">
          <div className="relative h-72 lg:h-auto overflow-hidden">
            <Image
              src={featuredPost.image}
              alt={featuredPost.title}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              priority
            />
          </div>
          <div className="flex flex-col justify-center p-10 md:p-14 bg-[#16261A]">
            <div className="flex items-center gap-3 mb-5">
              <span className="text-[10px] uppercase tracking-[0.2em] text-[#bba179] border border-[#bba179]/50 px-3 py-1">
                {featuredPost.category}
              </span>
              <span className="text-[10px] text-white/30 uppercase tracking-wider">{featuredPost.readTime}</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-normal uppercase tracking-[0.15em] text-white mb-5 leading-snug">
              {featuredPost.title}
            </h2>
            <p className="text-sm text-white/55 leading-[2] mb-8">{featuredPost.excerpt}</p>
            <div className="flex items-center justify-between">
              <p className="text-[10px] uppercase tracking-wider text-white/30">{featuredPost.date}</p>
              <Link
                href={`/blogs/${featuredPost.slug}`}
                className="text-[11px] uppercase tracking-[0.25em] text-[#bba179] border-b border-[#bba179] pb-0.5 hover:text-white hover:border-white transition-colors"
              >
                Read Article
              </Link>
            </div>
          </div>
        </div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {otherPosts.map((post) => (
            <article key={post.id} className="group flex flex-col border border-[#8d7356]/30 overflow-hidden hover:border-[#8d7356] transition-colors duration-300">
              <div className="relative h-56 overflow-hidden">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="flex flex-col flex-1 p-6 bg-[#16261A]">
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-[9px] uppercase tracking-[0.2em] text-[#bba179] border border-[#bba179]/40 px-2 py-0.5">
                    {post.category}
                  </span>
                  <span className="text-[9px] text-white/30 uppercase tracking-wider">{post.readTime}</span>
                </div>
                <h3 className="text-base font-semibold uppercase tracking-[0.12em] text-white mb-3 leading-snug">
                  {post.title}
                </h3>
                <p className="text-xs text-white/50 leading-relaxed mb-6 flex-1 line-clamp-3">
                  {post.excerpt}
                </p>
                <div className="flex items-center justify-between mt-auto">
                  <p className="text-[9px] uppercase tracking-wider text-white/25">{post.date}</p>
                  <Link
                    href={`/blogs/${post.slug}`}
                    className="text-[10px] uppercase tracking-[0.2em] text-[#bba179] border-b border-[#bba179]/50 pb-0.5 hover:border-[#bba179] transition-colors"
                  >
                    Read More
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Newsletter */}
        <div className="mt-20 border border-[#8d7356]/40 p-10 md:p-16 text-center bg-[#16261A]">
          <p className="text-xs uppercase tracking-[0.4em] text-[#bba179] mb-4">◊ Stay Inspired ◊</p>
          <h2 className="text-2xl md:text-3xl font-normal uppercase tracking-[0.2em] mb-5">
            Subscribe to Our Journal
          </h2>
          <p className="text-sm text-white/50 max-w-md mx-auto mb-8 leading-loose">
            Receive seasonal recipes, exclusive offers, and stories from our kitchen delivered to your inbox.
          </p>
          <NewsletterForm />
        </div>
      </div>
    </div>
  );
}
