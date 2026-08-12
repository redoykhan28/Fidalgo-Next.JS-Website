import Image from "next/image";
import Link from "next/link";
import { products } from "@/lib/products";
import ProductCard from "@/Components/Products/ProductCard";

export const metadata = {
  title: "Full Menu — Fidalgo Patisserie",
  description:
    "Explore the full Fidalgo menu — pralines, tarts, mousses, cakes, and more. Handcrafted daily in our kitchen.",
};

const menuCategories = [
  {
    name: "Pralines & Chocolates",
    description: "Handcrafted chocolates with single-origin cacao and house-blended ganaches.",
    image: "/assets/images/h6-gallery-img1-768x767.jpg",
  },
  {
    name: "Tarts & Pastries",
    description: "Buttery pastry shells filled with seasonal fruits, creams, and layered flavours.",
    image: "/assets/images/h6-gallery-img7-768x767.jpg",
  },
  {
    name: "Cream Desserts & Mousses",
    description: "Light, airy mousses and silky creams that melt effortlessly on the palate.",
    image: "/assets/images/h6-gallery-img8-768x767.jpg",
  },
  {
    name: "Celebration Cakes",
    description: "Bespoke cakes for every occasion, crafted to your exact specifications.",
    image: "/assets/images/h6-gallery-img4-768x767.jpg",
  },
];

const MenuPage = () => {
  return (
    <div className="bg-[#1A2D1F] min-h-screen text-white">
      {/* Hero */}
      <div className="border-b border-[#8d7356]/40 py-20 px-6 text-center">
        <p className="text-xs uppercase tracking-[0.5em] text-[#bba179] mb-5">◊ Fidalgo 1957 ◊</p>
        <h1 className="text-5xl md:text-7xl font-normal uppercase tracking-[0.2em] text-white mb-6">
          The Menu
        </h1>
        <p className="text-sm text-white/50 max-w-xl mx-auto leading-loose">
          A curated selection of our finest handcrafted creations, available for delivery to your door.
        </p>
      </div>

      {/* Category Showcase */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-b border-[#8d7356]/30">
        {menuCategories.map((cat, i) => (
          <div key={i} className="group relative h-64 overflow-hidden border-r border-[#8d7356]/20 last:border-r-0">
            <Image
              src={cat.image}
              alt={cat.name}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-[#1A2D1F]/60 group-hover:bg-[#1A2D1F]/40 transition-colors duration-500" />
            <div className="absolute inset-0 flex flex-col justify-end p-6">
              <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-white mb-1">{cat.name}</h3>
              <p className="text-xs text-white/50 leading-relaxed line-clamp-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                {cat.description}
              </p>
            </div>
          </div>
        ))}
      </section>

      {/* All Items */}
      <section className="py-16">
        <div className="text-center mb-12 px-4">
          <p className="text-xs uppercase tracking-[0.4em] text-[#bba179] mb-4">◊ Order Today ◊</p>
          <h2 className="text-3xl md:text-4xl font-normal uppercase tracking-[0.2em]">All Items</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Seasonal Banner */}
      <section className="relative h-[50vh] overflow-hidden">
        <Image
          src="/assets/images/h6-img3.jpg"
          alt="Seasonal Specials"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-[#1A2D1F]/65" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
          <p className="text-xs uppercase tracking-[0.5em] text-[#bba179] mb-5">◊ Limited Availability ◊</p>
          <h2 className="text-3xl md:text-5xl font-normal uppercase tracking-[0.2em] mb-8">
            Seasonal Specials
          </h2>
          <p className="text-sm text-white/60 max-w-lg mb-10 leading-loose">
            Each season we introduce limited-edition creations inspired by the harvest. Ask us what&apos;s available now.
          </p>
          <a
            href="mailto:fidalgo@example.com"
            id="seasonal-enquire-btn"
            className="text-[11px] uppercase tracking-[0.3em] border border-[#bba179] text-[#bba179] px-10 py-3 hover:bg-[#bba179] hover:text-[#1A2D1F] transition-all duration-300 inline-block"
          >
            Enquire Now
          </a>
        </div>
      </section>
    </div>
  );
};

export default MenuPage;
