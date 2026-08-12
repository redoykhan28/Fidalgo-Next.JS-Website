import Image from 'next/image';

export default function HeroSection() {
  return (
    <section className="relative w-[98%] mx-auto h-[70vh] flex overflow-hidden bg-[#1b2b1f]">
      {/* Left Image */}
      <div className="relative w-1/2 h-full">
        <Image
          src="/assets/images/h6-img1.jpg" // Replace with your image path
          alt="Left Image"
          fill
          className="object-cover"
        />
      </div>

      {/* Right Image */}
      <div className="relative w-1/2 h-full">
        <Image
          src="/assets/images/h6-img2.jpg" // Replace with your image path
          alt="Right Image"
          fill
          className="object-cover"
        />
      </div>

      {/* Overlay Text */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center text-white">
          <div className="text-sm mb-2 border border-white rounded-full px-3 py-0.5 inline-block tracking-wide">
            1957
          </div>
          <h1 className="text-5xl md:text-7xl tracking-wide">
            A SWEET LUXURY
          </h1>
        </div>
      </div>
    </section>
  );
}
