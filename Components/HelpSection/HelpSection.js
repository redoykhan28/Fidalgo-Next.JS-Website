import Image from 'next/image';

// --- DATA: Keep your content clean and easy to manage ---
// The paths to your PNG icons are now stored here.
const servicesData = [
  {
    iconSrc: '/assets/images/h6-icon1.png', // Update this path if needed
    title: 'CELEBRATIONS',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna.',
  },
  {
    iconSrc: '/assets/images/h6-icon2.png', // Update this path if needed
    title: 'WEDDINGS',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna.',
  },
  {
    iconSrc: '/assets/images/h6-icon3.png', // Update this path if needed
    title: 'GIFTS',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna.',
  },
];


const HelpSection = () => {
  return (
    <section className="bg-[#1A2D1F] py-24 px-4">
      <div className="max-w-screen-xl mx-auto">
        
        {/* Main Title */}
        <h2 className="text-center text-2xl text-[#d7d7c2] uppercase tracking-[0.3em] font-normal mb-20">
          We Can Help You With
        </h2>
        
        {/* Grid for the three columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-8">
          
          {servicesData.map((service, index) => (
            <div key={index} className="flex flex-col items-start text-start">
              
              {/* Icon - Now using the Next.js Image component */}
              <div className="relative w-20 h-20 mb-8">
                <Image
                  src={service.iconSrc}
                  alt={`${service.title} icon`}
                  width={60}  // Specify width
                  height={60} // Specify height
                  // No 'fill' prop needed when width/height are specified
                />
              </div>

              {/* Subtitle */}
              <h3 className="text-sm text-[#d7d7c2] uppercase tracking-[0.2em] font-semibold mb-5">
                {service.title}
              </h3>

              {/* Description */}
              <p className="text-sm text-[#d7d7c2]/70 font-light leading-relaxed max-w-xs mb-8">
                {service.description}
              </p>

              {/* Read More Link */}
              <a href="#" className="text-xs text-[#d7d7c2] uppercase tracking-widest font-bold hover:text-white transition-colors">
                Read More
              </a>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default HelpSection;