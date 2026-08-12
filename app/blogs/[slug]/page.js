import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPostBySlug, posts } from "@/lib/blogs";
import NewsletterForm from "@/Components/NewsletterForm";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return { title: "Post Not Found" };
  return {
    title: `${post.title} — Fidalgo Patisserie`,
    description: post.excerpt,
  };
}

export default async function SingleBlogPage({ params }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const relatedPosts = posts.filter((p) => p.id !== post.id).slice(0, 3);

  return (
    <div className="bg-[#1A2D1F] min-h-screen text-white">
      {/* Article Hero */}
      <div className="relative border-b border-[#8d7356]/40">
        <div className="absolute inset-0 z-0">
          <Image
            src={post.image}
            alt={post.title}
            fill
            className="object-cover opacity-20"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1A2D1F]/50 to-[#1A2D1F]" />
        </div>
        
        <div className="relative z-10 max-w-4xl mx-auto px-6 py-24 text-center">
          <div className="flex items-center justify-center gap-3 mb-6">
            <span className="text-[10px] uppercase tracking-[0.2em] text-[#bba179] border border-[#bba179]/50 px-3 py-1">
              {post.category}
            </span>
            <span className="text-[10px] text-white/50 uppercase tracking-wider">{post.readTime}</span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-normal uppercase tracking-[0.15em] text-white mb-6 leading-snug">
            {post.title}
          </h1>
          <p className="text-sm text-[#bba179] uppercase tracking-[0.2em]">{post.date}</p>
        </div>
      </div>

      {/* Article Content */}
      <div className="max-w-3xl mx-auto px-6 py-16">
        <div 
          className="prose prose-invert prose-p:text-white/70 prose-p:leading-loose prose-p:text-sm md:prose-p:text-base prose-headings:text-[#bba179] prose-headings:uppercase prose-headings:font-normal prose-headings:tracking-widest max-w-none"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />

        {/* Share / Back */}
        <div className="flex flex-col sm:flex-row items-center justify-between mt-16 pt-8 border-t border-[#8d7356]/30">
          <Link
            href="/blogs"
            className="text-[11px] uppercase tracking-[0.3em] text-[#bba179] hover:text-white transition-colors border-b border-[#bba179] pb-0.5 hover:border-white mb-4 sm:mb-0"
          >
            ← Back to Journal
          </Link>
          <div className="flex items-center gap-4">
            <span className="text-[10px] uppercase tracking-[0.2em] text-white/40">Share:</span>
            <button className="text-white/60 hover:text-[#bba179] transition-colors">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" />
              </svg>
            </button>
            <button className="text-white/60 hover:text-[#bba179] transition-colors">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Related Posts */}
      <div className="border-t border-[#8d7356]/30 bg-[#16261A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
          <div className="text-center mb-12">
            <p className="text-xs uppercase tracking-[0.4em] text-[#bba179] mb-4">◊ Continue Reading ◊</p>
            <h2 className="text-2xl md:text-3xl font-normal uppercase tracking-[0.2em]">More from the Journal</h2>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {relatedPosts.map((related) => (
              <article key={related.id} className="group flex flex-col border border-[#8d7356]/30 overflow-hidden hover:border-[#8d7356] transition-colors duration-300 bg-[#1A2D1F]">
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={related.image}
                    alt={related.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <div className="flex flex-col flex-1 p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-[9px] uppercase tracking-[0.2em] text-[#bba179] border border-[#bba179]/40 px-2 py-0.5">
                      {related.category}
                    </span>
                  </div>
                  <h3 className="text-base font-semibold uppercase tracking-[0.12em] text-white mb-3 leading-snug">
                    {related.title}
                  </h3>
                  <div className="mt-auto pt-4">
                    <Link
                      href={`/blogs/${related.slug}`}
                      className="text-[10px] uppercase tracking-[0.2em] text-[#bba179] border-b border-[#bba179]/50 pb-0.5 hover:border-[#bba179] transition-colors"
                    >
                      Read More
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      {/* Newsletter */}
      <div className="border-t border-[#8d7356]/40 p-10 md:p-16 text-center bg-[#1A2D1F]">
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
  );
}
