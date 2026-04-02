import { useEffect, useRef } from "react";

import Top_1 from "../../assets/Workshops/WT_1.webp";
import Top_2 from "../../assets/Workshops/WT_2.webp";
import Top_3 from "../../assets/Workshops/WT_3.webp";
import Top_4 from "../../assets/Workshops/WT_4.webp";
import Top_5 from "../../assets/Workshops/WT_5.webp";
import Top_6 from "../../assets/Workshops/WT_6.webp";
import Top_7 from "../../assets/Workshops/WT_7.webp";

import Bottom_Img from "../../assets/Workshops/WorkShop_Bottom.webp";

const images = [Top_1, Top_2, Top_3, Top_4, Top_5, Top_6, Top_7];

const LearningWorkshops = () => {
  const sliderRef = useRef(null);
  const containerRef = useRef(null);
  const animationRef = useRef(null);

  useEffect(() => {
    const slider = sliderRef.current;
    const container = containerRef.current;
    if (!slider || !container) return;

    // Calculate total width of one set of images with updated sizes
    const calculateSingleSetWidth = () => {
      const imageCount = images.length;
      let imageWidth, gap;
      
      if (window.innerWidth < 768) {
        imageWidth = 144; // w-36 = 144px
        gap = 8; // mx-1 = 4px each side = 8px total
      } else if (window.innerWidth < 1024) {
        imageWidth = 192; // w-48 = 192px (increased from 160px)
        gap = 12; // md:mx-1.5 = 6px each side = 12px total
      } else if (window.innerWidth < 1280) {
        imageWidth = 256; // w-64 = 256px (increased from 208px)
        gap = 16; // lg:mx-2 = 8px each side = 16px total
      } else {
        imageWidth = 320; // w-80 = 320px for xl screens
        gap = 20; // Increased gap for xl
      }
      
      return imageCount * (imageWidth + gap);
    };

    let scrollPosition = 0;
    let singleSetWidth = calculateSingleSetWidth();
    
    // Update width on resize
    const handleResize = () => {
      singleSetWidth = calculateSingleSetWidth();
    };
    
    window.addEventListener('resize', handleResize);

    const animate = () => {
      if (slider) {
        // Adjust speed based on screen size
        const speed = window.innerWidth < 768 ? 1.0 : 
                     window.innerWidth < 1024 ? 1.2 : 
                     window.innerWidth < 1280 ? 1.4 : 1.6; // Faster for larger screens
        scrollPosition += speed;
        
        // Reset when we've scrolled through one set of images
        if (scrollPosition >= singleSetWidth) {
          scrollPosition = 0;
        }
        
        slider.style.transform = `translateX(-${scrollPosition}px)`;
      }
      animationRef.current = requestAnimationFrame(animate);
    };

    animationRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <section className="bg-gray-100 py-6 md:px-8 md:py-10 lg:px-12 lg:py-14">
      {/* Heading */}
      <h2 className="text-center text-[24px] px-2 md:text-xl lg:text-2xl xl:text-3xl font-semibold text-black mb-6 md:mb-6 lg:mb-8 xl:mb-10">
        Cleansing & Manual Therapy
        Learning Workshops
      </h2>

      {/* Auto slider wrapper */}
      <div 
        ref={containerRef}
        className="w-full overflow-hidden mb-3 md:mb-4 lg:mb-6 xl:mb-8 relative md:px-3 lg:px-4 xl:px-6"
      >
        <div 
          ref={sliderRef}
          className="flex"
          style={{ 
            width: 'max-content',
            willChange: 'transform'
          }}
        >
          {/* First set */}
          {images.map((img, index) => (
            <div
              key={`first-${index}`}
              className="flex-shrink-0 mx-1 md:mx-1.5 lg:mx-2 xl:mx-2.5
                        h-24 w-36 
                        md:h-36 md:w-48 
                        lg:h-48 lg:w-64 
                        xl:h-56 xl:w-80
                        rounded-lg md:rounded-xl lg:rounded-2xl overflow-hidden"
            >
              <img
                src={img}
                key={`first-${index}`}
                alt="Workshop"
                className="h-full w-full object-cover"
              />
            </div>
          ))}
          
          {/* Duplicate set for seamless looping */}
          {images.map((img, index) => (
            <div
              key={`second-${index}`}
              className="flex-shrink-0 mx-1 md:mx-1.5 lg:mx-2 xl:mx-2.5
                        h-24 w-36 
                        md:h-36 md:w-48 
                        lg:h-48 lg:w-64 
                        xl:h-56 xl:w-80
                        rounded-lg md:rounded-xl lg:rounded-2xl overflow-hidden"
            >
              <img
                src={img}
                alt="Workshop"
                className="h-full w-full object-cover"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Bottom collage image - Updated with max-width constraints */}
      <div className="w-full px-4 md:px-6 lg:px-8 xl:px-12 flex justify-center">
        <div className="relative w-full max-w-4xl lg:max-w-4xl xl:max-w-4xl 2xl:max-w-5xl">
          <img
            src={Bottom_Img}
            alt="Workshop collage"
            className="w-full h-auto object-cover rounded-xl md:rounded-2xl"
          />
        </div>
      </div>
    </section>
  );
};

export default LearningWorkshops;