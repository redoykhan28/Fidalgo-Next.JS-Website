import { products } from "@/lib/products";
import ProductCard from "@/Components/Products/ProductCard";

const Products = () => {
  return (
    <section className="bg-[#1A2D1F] text-white">
      {/* Section Header */}
      <div className="text-center pt-16 pb-12 px-4">
        <p className="text-xs uppercase tracking-[0.3em] text-[#bba179] mb-4">
          ◊ Our Selection ◊
        </p>
        <h2 className="text-3xl md:text-4xl font-normal uppercase tracking-[0.2em] text-white mb-5">
          Cake Menu
        </h2>
        <p className="text-sm text-white/50 max-w-md mx-auto leading-relaxed">
          Handcrafted with the finest ingredients. Each creation is a small
          masterpiece, made fresh daily in our kitchen.
        </p>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-[#8D7356]/30">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
};

export default Products;