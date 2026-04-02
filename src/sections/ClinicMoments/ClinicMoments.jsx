import { useState, useEffect } from "react";
import Img1 from "../../assets/ClinicMoments/Clinic1.webp";
import Img2 from "../../assets/ClinicMoments/Clinic2.webp";
import Img3 from "../../assets/ClinicMoments/Clinic7.webp";
import Img4 from "../../assets/ClinicMoments/Clinic4.webp";
import Img5 from "../../assets/ClinicMoments/Clinic5.webp";
import Img6 from "../../assets/ClinicMoments/Clinic6.webp";
import Img8 from "../../assets/ClinicMoments/Clinic8.webp";


const ClinicCommentsSection = () => {
  const images = [Img1, Img2, Img3, Img4, Img8, Img6] ;
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % images.length);
    }, 3500);
    return () => clearInterval(id);
  }, [images.length]);

  return (
    <section className="bg-[#FFFFFF] w-full pt-10 pb-5  md:py-10">
      <div className="mx-auto max-w-6xl px-4">
        
        {/* Header - Stays centered and clean */}
        <div className="text-center w-full mb-10">
          <span className="inline-block rounded-full bg-[#0100801A] px-4 py-1.5 text-[12px] md:text-[14px] lg:text-[16px] font-semibold text-[#010080] mb-4">
            Clinic Moments
          </span>
          <h2 className="text-2xl md:text-3xl font-semibold text-black ">
            A Glimpse Inside Divine Touch Healing Center
          </h2>
          <p className="mt-3 text-sm md:text-base text-[#000000] max-w-xl px-2 mx-auto">
            Captured moments from consultations, workshops, and events at Divine Touch Healing Center.
          </p>
        </div>

        {/* --- MOBILE VIEW (Same as your original) --- */}
        <div className="relative h-56 w-full overflow-hidden rounded-2xl shadow-lg md:hidden">
          {images.map((img, idx) => (
            <img
              key={idx}
              src={img}
              alt={`Moment ${idx}`}
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${
                activeIndex === idx ? "opacity-100" : "opacity-0"
              }`}
            />
          ))}
        </div>

        {/* --- DESKTOP/TABLET VIEW (Elegant Grid) --- */}
        {/* Grid-cols-2 on tablets, Grid-cols-3 on laptops. 
            aspect-square keeps them uniform and elegant.
        */}
        <div className="hidden md:grid grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((img, idx) => (
            <div 
              key={idx} 
              className={`group relative overflow-hidden rounded-2xl bg-white shadow-sm border border-gray-100 
                
              `}
            >
              <img 
                src={img} 
                alt={`Clinic gallery ${idx}`} 
                className="aspect-[4/3] w-full object-center transition-transform duration-700 group-hover:scale-105"
              />
              {/* Subtle overlay on hover */}
              <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default ClinicCommentsSection;