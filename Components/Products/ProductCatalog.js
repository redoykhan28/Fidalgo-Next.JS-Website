"use client";
import { useState } from "react";
import ProductCard from "./ProductCard";

export default function ProductCatalog({ products }) {
  const categories = [...new Set(products.map((p) => p.category))];
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProducts =
    activeCategory === "All"
      ? products
      : products.filter((p) => p.category === activeCategory);

  return (
    <>
      {/* Category Filter */}
      <div className="flex flex-wrap justify-center gap-3 px-6 py-8 border-b border-[#8d7356]/30">
        <button
          onClick={() => setActiveCategory("All")}
          className={`text-[11px] uppercase tracking-[0.2em] px-4 py-1.5 transition-colors ${
            activeCategory === "All"
              ? "text-[#bba179] border border-[#bba179] bg-[#bba179]/10"
              : "text-white/50 border border-white/20 hover:border-[#bba179] hover:text-[#bba179]"
          }`}
        >
          All Items
        </button>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`text-[11px] uppercase tracking-[0.2em] px-4 py-1.5 transition-colors ${
              activeCategory === cat
                ? "text-[#bba179] border border-[#bba179] bg-[#bba179]/10"
                : "text-white/50 border border-white/20 hover:border-[#bba179] hover:text-[#bba179]"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
        {filteredProducts.length === 0 && (
          <div className="col-span-full py-20 text-center text-white/50">
            No products found in this category.
          </div>
        )}
      </div>
    </>
  );
}
