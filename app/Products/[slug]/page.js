import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { products, getProductBySlug } from "@/lib/products";
import ProductCard from "@/Components/Products/ProductCard";
import AddToCartButton from "@/Components/Products/AddToCartButton";
import ProductGallery from "@/Components/Products/ProductGallery";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Product Not Found" };
  return {
    title: `${product.title} — Fidalgo Patisserie`,
    description: product.description,
  };
}

export default async function SingleProduct({ params }) {
  const { slug } = await params;
  const data = getProductBySlug(slug);
  if (!data) notFound();

  const related = products.filter((p) => p.id !== data.id).slice(0, 4);
  const images = data.gallery || [data.image];

  return (
    <div className="bg-[#1A2D1F] min-h-screen text-white">
      {/* Breadcrumb */}
      <div className="border-b border-[#8d7356]/30 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-white/30">
          <Link href="/" className="hover:text-[#bba179] transition-colors">Home</Link>
          <span>◊</span>
          <Link href="/Products" className="hover:text-[#bba179] transition-colors">Shop</Link>
          <span>◊</span>
          <span className="text-[#bba179]">{data.title}</span>
        </div>
      </div>

      {/* Product Detail */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
        {/* Gallery */}
        <ProductGallery images={images} title={data.title} category={data.category} />

        {/* Info */}
        <div className="flex flex-col justify-center">
          <p className="text-[10px] uppercase tracking-[0.4em] text-[#bba179] mb-4">◊ Fidalgo Patisserie ◊</p>
          <h1 className="text-3xl md:text-4xl font-normal uppercase tracking-[0.2em] text-white mb-4 leading-snug">
            {data.title}
          </h1>

          {/* Stars */}
          <div className="flex items-center gap-2 mb-6">
            {[...Array(5)].map((_, i) => (
              <svg key={i} className="w-4 h-4 text-[#bba179]" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.947a1 1 0 00.95.69h4.154c.969 0 1.371 1.24.588 1.81l-3.364 2.444a1 1 0 00-.364 1.118l1.287 3.946c.3.921-.755 1.688-1.54 1.118l-3.365-2.444a1 1 0 00-1.175 0L5.35 14.936c-.784.57-1.838-.197-1.539-1.118l1.287-3.946a1 1 0 00-.364-1.118L1.37 9.374c-.784-.57-.38-1.81.588-1.81h4.154a1 1 0 00.95-.69l1.286-3.947z" />
              </svg>
            ))}
            <span className="text-xs text-white/30 ml-1">(12 reviews)</span>
          </div>

          <p className="text-3xl text-[#bba179] font-light mb-8">${data.price.toFixed(2)}</p>

          <p className="text-sm text-white/60 leading-[2] mb-10">{data.description}</p>

          {/* Delivery info */}
          <div className="border border-[#8d7356]/30 p-4 mb-8 bg-[#16261A] flex items-center gap-3">
            <svg className="w-5 h-5 text-[#bba179] shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 00-10.026 0 1.106 1.106 0 00-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12" />
            </svg>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-white">Cash on Delivery</p>
              <p className="text-[10px] text-white/40 mt-0.5">Pay when your order arrives at your door</p>
            </div>
          </div>

          {/* Add to Cart */}
          <AddToCartButton product={data} />

          <Link href="/Products" className="text-[10px] uppercase tracking-[0.3em] text-white/30 hover:text-[#bba179] transition-colors mt-6 inline-block">
            ← Back to Shop
          </Link>
        </div>
      </div>

      {/* Related Products */}
      <section className="border-t border-[#8d7356]/30 py-16">
        <div className="text-center mb-12 px-4">
          <p className="text-xs uppercase tracking-[0.4em] text-[#bba179] mb-4">◊ You May Also Like ◊</p>
          <h2 className="text-2xl md:text-3xl font-normal uppercase tracking-[0.2em]">Related Items</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {related.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}