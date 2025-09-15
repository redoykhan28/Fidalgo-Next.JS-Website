import styles from './Marquee.module.css';

const Marquee = () => {
  // The list of text items you provided
  const marqueeItems = [
    'peach pie', 'chocolate', 'trufflle', 'choco rol', 'delights', 
    'wedding cakes', 'peach pie', 'chocolate', 'trufflle', 'choco rol', 'delights',
    'wedding cakes', 'peach pie', 'chocolate', 'trufflle', 'choco rol', 'delights',
  ];

  return (
    // The main container with the background and borders
    <section className={`bg-[#1A2D1F] py-5 border-y border-[#8d7356] overflow-hidden ${styles.marqueeContainer}`}>
      
      {/* The track that will move. 'whitespace-nowrap' is essential */}
      <div className={`flex whitespace-nowrap ${styles.marqueeTrack}`}>

        {/* We render the content TWICE for a seamless, infinite loop */}
        {[...marqueeItems, ...marqueeItems].map((item, index) => (
          <div key={index} className="flex-shrink-0">
            <span className="font-script text-2xl text-[#8d7356] px-8 italic">
              {item}
            </span>
          </div>
        ))}
        
      </div>
    </section>
  );
};

export default Marquee;