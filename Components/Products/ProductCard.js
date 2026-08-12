"use client";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { useState } from "react";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div className="group relative flex flex-col border border-[#8D7356]/50 bg-[#1a2d1f] hover:bg-[#1f3424] transition-colors duration-300 overflow-hidden">
      {/* Category badge */}
      <div className="absolute top-3 left-3 z-10">
        <span className="text-[10px] uppercase tracking-[0.2em] text-[#bba179] border border-[#bba179]/50 px-2 py-0.5 bg-[#1A2D1F]/80 backdrop-blur-sm">
          {product.category}
        </span>
      </div>

      {/* Image */}
      <Link href={`/Products/${product.slug}`} className="block relative w-full aspect-square overflow-hidden bg-[#16261A]">
        <Image
          src={product.image}
          alt={product.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        />
      </Link>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1">
        <div className="flex justify-between items-start mb-2">
          <Link href={`/Products/${product.slug}`} className="hover:text-[#bba179] transition-colors">
            <h2 className="text-sm font-semibold text-white hover:text-[#bba179] uppercase tracking-[0.15em] leading-tight transition-colors">
              {product.title}
            </h2>
          </Link>
          <p className="text-sm text-[#bba179] font-light ml-3 shrink-0">
            ${product.price.toFixed(2)}
          </p>
        </div>
        <p className="text-xs text-white/50 leading-relaxed mb-5 flex-1">
          {product.description}
        </p>

        <button
          id={`add-to-cart-${product.id}`}
          onClick={handleAddToCart}
          className={`w-full py-2.5 text-[11px] uppercase tracking-[0.2em] font-semibold border transition-all duration-300 ${
            added
              ? "bg-[#bba179] text-[#1A2D1F] border-[#bba179]"
              : "bg-transparent text-[#bba179] border-[#bba179] hover:bg-[#bba179] hover:text-[#1A2D1F]"
          }`}
        >
          {added ? "✓ Added to Cart" : "Add to Cart"}
        </button>
      </div>
    </div>
  );
}
