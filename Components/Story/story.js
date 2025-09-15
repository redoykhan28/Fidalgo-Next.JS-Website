import Image from 'next/image';
import styles from './Story.module.css';

// --- STATIC DATA (Unchanged) ---
const storyData = [
  {
    imageSrc: '/assets/images/h6-blog-list-img1.jpg',
    date: 'NOVEMBER 2, 2023',
    category: 'CAKE',
    title: 'CREAM CAKES',
  },
  {
    imageSrc: '/assets/images/h6-blog-list-img2.jpg',
    date: 'NOVEMBER 2, 2023',
    category: 'CAKE',
    title: 'OUR CHOCO STORY',
  },
  {
    imageSrc: '/assets/images/h6-blog-list-img3.jpg',
    date: 'NOVEMBER 2, 2023',
    category: 'CAKE',
    title: 'BAKING AND CAKING',
  },
];

const Story = () => {
  return (
    <section className="bg-[#1A2D1F] text-white">
      <div className="max-w-full px-12 mx-auto grid grid-cols-1 lg:grid-cols-3 border-b-1 border-[#8d7356]">
        
        {storyData.map((story, index) => (
          // 1. Add the `group` class here. This makes the entire column a hover-trigger for its children.
          <div key={index} className={`${styles.gridColumn} py-24 px-16 group`}>
            
            {/* 2. Add `overflow-hidden` to this container to clip the zooming image. */}
            <div className="relative w-full aspect-[4/5] mb-8 overflow-hidden">
              <Image
                src={story.imageSrc}
                alt={story.title}
                fill
                style={{ objectFit: 'cover' }}
                sizes="(max-width: 1024px) 100vw, 33vw"
                // 3. Add transition and transform classes to the Image itself.
                // It will now scale up when the parent `group` is hovered.
                className="transition-transform duration-500 ease-in-out group-hover:scale-110"
              />
            </div>

            <div className="text-center lg:text-left">
              <p className="text-xs text-white/60 font-medium uppercase tracking-widest mb-3">
                <span>{story.date}</span>
                <span className="text-[#bda57f] mx-2">◊</span>
                <span>{story.category}</span>
              </p>
              <h3 className="text-xl text-white/90 font-normal uppercase tracking-[0.2em]">
                {story.title}
              </h3>
            </div>
          </div>
        ))}

      </div>
    </section>
  );
};

export default Story;