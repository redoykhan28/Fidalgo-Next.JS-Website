"use client";
import { useCart } from "@/context/CartContext";
import { useState } from "react";

export default function AddToCartButton({ product }) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <button
      id={`detail-add-to-cart-${product.id}`}
      onClick={handleAdd}
      className={`w-full py-4 text-[11px] uppercase tracking-[0.3em] font-bold border transition-all duration-300 cursor-pointer ${
        added
          ? "bg-[#bba179] text-[#1A2D1F] border-[#bba179]"
          : "bg-transparent text-[#bba179] border-[#bba179] hover:bg-[#bba179] hover:text-[#1A2D1F]"
      }`}
    >
      {added ? "✓ Added to Cart" : "Add to Cart"}
    </button>
  );
}
