import React from 'react';
import Image from 'next/image';

// Example Usage: <AddressSection imageUrl="/your-image.jpg" />
const AddressSection = ({ imageUrl = '/assets/images/h6-img3.jpg' }) => {
  return (
    // Increased the minimum height for a more impactful section.
    // On large screens, both columns will stretch to this height.
    <section className="flex flex-col lg:flex-row  bg-white min-h-[900px]">
      
      {/* ===== Left Column: Text Content ===== */}
      {/* Added more generous, responsive padding */}
      <div className="lg:w-1/2 bg-[#1A2D1F] border-r-2 border-solid  border-[#8d7356] text-white  flex items-center justify-center order-1 lg:order-none">
        {/* Increased vertical spacing between the three main sections */}
        <div className="w-full max-w-md  p-12 md:p-16 lg:p-20 space-y-16">
          
          {/* --- VISIT US --- */}
          <div>
            {/* Typography updated: smaller size, wider tracking, brighter color */}
            <h3 className="uppercase text-xl tracking-[0.3em] font-normal mb-5 text-white/95">
              Visit Us
            </h3>
            {/* Typography updated: larger base size, lighter weight, dimmer color for contrast */}
            <div className="font-light text-base space-y-2 tracking-wider text-white/70">
              <p>eight avenue 487, NY,</p>
              <p>T. +12 344 0567899</p>
              <p>M. fidalgo@example.com</p>
            </div>
          </div>
          
          {/* --- OPENING HOURS --- */}
          <div>
            <h3 className="uppercase text-xl tracking-[0.3em] font-normal mb-5 text-white/95">
              Opening Hours
            </h3>
            <div className="font-light text-base space-y-2 tracking-wider text-white/70">
              {/* Using a proper em-dash for better typography */}
              <p>Open: 09:00 am — 01:00 pm</p>
              <p>Weekend: 10:00 am — 02:00 am</p>
            </div>
          </div>
          
          {/* --- FOLLOW US --- */}
          <div>
            <h3 className="uppercase text-xl tracking-[0.3em] font-normal mb-5 text-white/95">
              Follow Us
            </h3>
            {/* Typography updated for social links */}
            <div className="flex items-center gap-4 font-medium text-sm tracking-[0.2em]">
              <a href="#" className="hover:text-white transition-colors">FB</a>
              <span className="text-[#8d7356]">◊</span>
              <a href="#" className="hover:text-white transition-colors">IN</a>
              <span className="text-[#8d7356]">◊</span>
              <a href="#" className="hover:text-white transition-colors">PIN</a>
            </div>
          </div>
          
        </div>
      </div>

      {/* ===== Right Column: Image ===== */}
      {/* The image now has a taller fixed height on mobile for better balance */}
      <div className="lg:w-1/2 relative h-[500px] lg:h-auto order-none lg:order-1">
        <Image
          src={imageUrl}
          alt="Interior of a stylish cafe with customers"
          fill
          style={{ objectFit: 'cover' }}
          quality={85} // Slightly higher quality for a hero-style image
        />
      </div>

    </section>
  );
};

export default AddressSection;