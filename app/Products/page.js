import { products } from "@/lib/products";
import ProductCatalog from "@/Components/Products/ProductCatalog";

export const metadata = {
  title: "Shop — Fidalgo Patisserie",
  description:
    "Browse our full collection of handcrafted pralines, tarts, mousses, and cakes. Order online with Cash on Delivery.",
};

const ProductArchive = () => {
  return (
    <div className="bg-[#1A2D1F] min-h-screen text-white">
      {/* Page Hero */}
      <div className="relative border-b border-[#8d7356]/40 py-20 px-6 text-center">
        <p className="text-xs uppercase tracking-[0.4em] text-[#bba179] mb-4">
          ◊ Fidalgo Patisserie ◊
        </p>
        <h1 className="text-4xl md:text-6xl font-normal uppercase tracking-[0.25em] text-white mb-6">
          Our Shop
        </h1>
        <p className="text-sm text-white/50 max-w-lg mx-auto leading-loose">
          Every item is handcrafted daily using time-honoured recipes and the
          finest seasonal ingredients. Discover your next favourite indulgence.
        </p>
      </div>

      <ProductCatalog products={products} />

      {/* Bottom CTA */}
      <div className="text-center py-20 px-4 border-t border-[#8d7356]/30">
        <p className="text-xs uppercase tracking-[0.3em] text-[#bba179] mb-4">
          ◊ Bespoke Orders ◊
        </p>
        <h3 className="text-2xl md:text-3xl font-normal uppercase tracking-widest text-white mb-6">
          Need Something Custom?
        </h3>
        <p className="text-sm text-white/50 max-w-md mx-auto mb-8 leading-loose">
          We craft bespoke celebration cakes, wedding confections, and gift
          boxes. Contact us to discuss your vision.
        </p>
        <a
          href="mailto:fidalgo@example.com"
          id="contact-email-btn"
          className="inline-block text-[11px] uppercase tracking-[0.3em] border border-[#bba179] text-[#bba179] px-8 py-3 hover:bg-[#bba179] hover:text-[#1A2D1F] transition-all duration-300"
        >
          Get in Touch
        </a>
      </div>
    </div>
  );
};

export default ProductArchive;