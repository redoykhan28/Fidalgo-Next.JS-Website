import Image from 'next/image';

// --- DATA: Simply update this array with your 8 image paths ---
// I've used placeholder names. Make sure these match the files in your /public/assets/images/ directory.
const galleryImages = [
  '/assets/images/h6-gallery-img1-768x767.jpg',
  '/assets/images/h6-gallery-img2-768x767.jpg',
  '/assets/images/h6-gallery-img3-768x767.jpg',
  '/assets/images/h6-gallery-img4-768x767.jpg',
  '/assets/images/h6-gallery-img5-768x767.jpg',
  '/assets/images/h6-gallery-img6-768x767.jpg',
  '/assets/images/h6-gallery-img7-768x767.jpg',
  '/assets/images/h6-gallery-img8-768x767.jpg',
];

const ImageGallery = () => {
  return (
    // The section container has the dark green background.
    // The padding acts as the outer border for the grid.
    <section className="bg-[#1A2D1F] p-6">
      
      {/* 
        This is a responsive grid:
        - On mobile (default): 2 columns
        - On medium screens and up (md:): 4 columns
        - The `gap-2` creates the green border effect between images.
      */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 ">
        
        {galleryImages.map((src, index) => (
          // Each grid item is a group to enable the hover effect on its child image.
          <div key={index} className="group relative aspect-square overflow-hidden">
            
            <Image
              src={src}
              alt={`Gallery image ${index + 1}`}
              fill
              style={{ objectFit: 'cover' }}
              // Performance optimization: tells the browser how large the image will be.
              sizes="(max-width: 768px) 50vw, (min-width: 769px) 25vw"
              // Adds a smooth, contained zoom effect on hover.
              className="transition-transform duration-500 ease-in-out group-hover:scale-110"
            />
            
          </div>
        ))}

      </div>
    </section>
  );
};

export default ImageGallery;