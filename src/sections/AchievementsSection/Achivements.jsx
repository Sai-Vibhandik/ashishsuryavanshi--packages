import { useEffect, useState, useCallback, useRef } from "react";

// Achievement images
import Achieve1 from "../../assets/Achievements/Achieve_1.webp";
import Achieve2 from "../../assets/Achievements/Achieve_2.webp";
import Achieve3 from "../../assets/Achievements/Achieve_3.webp";
import Achieve4 from "../../assets/Achievements/Achieve_4.webp";
import Achieve5 from "../../assets/Achievements/Achieve_5.webp";

// Document images
import Doc1 from "../../assets/Achievements/Doc1.webp"
import Doc2 from "../../assets/Achievements/Doc2.webp"
import Doc3 from "../../assets/Achievements/Doc3.webp"
import Doc4 from "../../assets/Achievements/Doc4.webp"

// Candid images
import Candid1 from "../../assets/Achievements/Candid1.webp"
import Candid2 from "../../assets/Achievements/Candid2.webp"
import Candid3 from "../../assets/Achievements/Candid3.webp"

// Partner logos
import Logo1 from "../../assets/Achievements/Logo_1.webp";
import Logo2 from "../../assets/Achievements/Logo_2.webp";
import Logo3 from "../../assets/Achievements/Logo_3.webp";
import Logo4 from "../../assets/Achievements/Logo_4.webp";
import Logo5 from "../../assets/Achievements/Logo_5.webp";
import Logo6 from "../../assets/Achievements/Logo_6.webp";
import Logo7 from "../../assets/Achievements/Logo_7.webp";
import Logo8 from "../../assets/Achievements/Logo_8.webp";
import Logo9 from "../../assets/Achievements/Logo_9.webp";
import Logo10 from "../../assets/Achievements/Logo_10.webp";
import Logo11 from "../../assets/Achievements/Logo_11.webp";
import Logo12 from "../../assets/Achievements/Logo_12.webp";
import Logo13 from "../../assets/Achievements/Logo_13.webp";
import Logo14 from "../../assets/Achievements/Logo_14.webp";


/* ------------------------------------------------------------------ */
/* Data */
/* ------------------------------------------------------------------ */

const AchieveImages = [Achieve1, Achieve2, Achieve3, Achieve4, Achieve5]
const candidImages = [Candid1, Candid2, Candid3];
const documentImages = [Doc1, Doc2, Doc3, Doc4];
const partnerLogos = [Logo1, Logo2, Logo3, Logo4, Logo13 , Logo6 , Logo14 , Logo8 , Logo9 , Logo12 ,];

/* ------------------------------------------------------------------ */
/* Helpers */
/* ------------------------------------------------------------------ */

const chunkArray = (arr, size) => {
  const result = [];
  for (let i = 0; i < arr.length; i += size) {
    result.push(arr.slice(i, i + size));
  }
  return result;
};

const normalizeGroups = (groups, size) => {
  if (!groups.length) return [];
  const fallback = groups[0];
  return groups.map((group) =>
    group.length === size
      ? group
      : [...group, ...fallback.slice(0, size - group.length)]
  );
};

const logoGroups = normalizeGroups(chunkArray(partnerLogos, 3), 3);

/* ------------------------------------------------------------------ */
/* Desktop Slider Component - For documents on tablet/desktop */
/* ------------------------------------------------------------------ */

const DesktopSlider = ({ items, renderItem, interval = 3000 }) => {
  const total = items.length;
  const [index, setIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef(0);

  const next = useCallback(() => {
    setIsTransitioning(true);
    setIndex((p) => p + 1);
  }, []);

  const prev = useCallback(() => {
    setIsTransitioning(true);
    setIndex((p) => (p === 0 ? total : p - 1));
  }, [total]);

  useEffect(() => {
    if (isPaused) return;
    const id = setInterval(next, interval);
    return () => clearInterval(id);
  }, [interval, isPaused, next]);

  useEffect(() => {
    if (index !== total) return;
    const t = setTimeout(() => {
      setIsTransitioning(false);
      setIndex(0);
    }, 500);
    return () => clearTimeout(t);
  }, [index, total]);

  const handleTouchStart = (e) => {
    setIsPaused(true);
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    if (dx < -50) next();
    else if (dx > 50) prev();
    setIsPaused(false);
  };

  return (
    <div
      className="relative w-full overflow-hidden rounded-2xl"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div
        className={`flex ${
          isTransitioning ? "transition-transform duration-500 ease-in-out" : ""
        }`}
        style={{ transform: `translateX(-${index * 100}%)` }}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {[...items, items[0]].map((item, i) => (
          <div key={i} className="w-full flex-shrink-0">
            {renderItem(item, i % total)}
          </div>
        ))}
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Mobile Slider - For mobile only */
/* ------------------------------------------------------------------ */

const MobileSlider = ({ items, renderItem, interval = 3000 }) => {
  const total = items.length;
  const [index, setIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef(0);

  const next = useCallback(() => {
    setIsTransitioning(true);
    setIndex((p) => p + 1);
  }, []);

  const prev = useCallback(() => {
    setIsTransitioning(true);
    setIndex((p) => (p === 0 ? total : p - 1));
  }, [total]);

  useEffect(() => {
    if (isPaused) return;
    const id = setInterval(next, interval);
    return () => clearInterval(id);
  }, [interval, isPaused, next]);

  useEffect(() => {
    if (index !== total) return;
    const t = setTimeout(() => {
      setIsTransitioning(false);
      setIndex(0);
    }, 500);
    return () => clearTimeout(t);
  }, [index, total]);

  const handleTouchStart = (e) => {
    setIsPaused(true);
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    if (dx < -50) next();
    else if (dx > 50) prev();
    setIsPaused(false);
  };

  return (
    <div
      className="relative w-full overflow-hidden rounded-2xl"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div
        className={`flex ${
          isTransitioning ? "transition-transform duration-500 ease-in-out" : ""
        }`}
        style={{ transform: `translateX(-${index * 100}%)` }}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {[...items, items[0]].map((item, i) => (
          <div key={i} className="w-full flex-shrink-0">
            {renderItem(item, i % total)}
          </div>
        ))}
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Logo Slider - Mobile Only */
/* ------------------------------------------------------------------ */

const MobileLogoSlider = ({ items, renderItem, interval = 4000 }) => {
  const total = items.length;
  const [index, setIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(true);
  const touchStartX = useRef(0);

  const next = useCallback(() => {
    setIsTransitioning(true);
    setIndex((p) => p + 1);
  }, []);

  useEffect(() => {
    const id = setInterval(next, interval);
    return () => clearInterval(id);
  }, [interval, next]);

  useEffect(() => {
    if (index !== total) return;
    const t = setTimeout(() => {
      setIsTransitioning(false);
      setIndex(0);
    }, 500);
    return () => clearTimeout(t);
  }, [index, total]);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    if (dx < -50) next();
    else if (dx > 50) {
      setIsTransitioning(true);
      setIndex((p) => (p === 0 ? total : p - 1));
    }
  };

  return (
    <div
      className="relative w-full overflow-hidden"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div
        className={`flex ${
          isTransitioning ? "transition-transform duration-500 ease-in-out" : ""
        }`}
        style={{ transform: `translateX(-${index * 100}%)` }}
      >
        {[...items, items[0]].map((item, i) => (
          <div key={i} className="w-full flex-shrink-0">
            {renderItem(item, i % total)}
          </div>
        ))}
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Achievement Section */
/* ------------------------------------------------------------------ */

const AchievementSection = () => {
  return (
    <section className="w-full bg-white overflow-x-hidden">
      {/* ================= ACHIEVEMENTS ================= */}
      <div className="mx-auto lg:max-w-[80%] px-4 pt-8 sm:px-6 md:py-10 lg:px-8 lg:py-12">
        {/* Heading for all screens */}
        <div className="md:mb-6 text-center">
          <h2 className="text-3xl font-semibold text-gray-900 md:text-4xl lg:text-5xl">
            Achievements 
          </h2>
        </div>

        {/* MOBILE: Use AchieveImages for slider - Fixed sizing */}
        <div className="md:hidden">
          <MobileSlider
            items={AchieveImages}
            interval={3000}
            renderItem={(img, i) => (
              <div className="aspect-[4/3] w-full max-w-[90vw] mx-auto overflow-hidden rounded-2xl">
                <img
                  src={img}
                  alt={`Achievement ${i + 1}`}
                  className="h-full w-full object-contain scale-90"
                  loading="lazy"
                />
              </div>
            )}
          />
        </div>

        {/* TABLET & DESKTOP: Split layout with proper sizing */}
        <div className="hidden md:block">
          <div className="flex flex-col justify-center items-center lg:flex-col gap-6 lg:gap-8 xl:gap-10">

            {/* Right Column - Documents Slider */}
            <div className="lg:w-2/5">
              <div className="max-w-2xl lg:max-w-full">
                <DesktopSlider
                  items={documentImages}
                  interval={4000}
                  renderItem={(img, i) => (
                    <div className="aspect-[16/9] w-full overflow-hidden rounded-2xl bg-gradient-to-b from-gray-50 to-white p-3 md:p-4 shadow-sm">
                      <img
                        src={img}
                        alt={`Document ${i + 1}`}
                        className="h-full w-full object-contain"
                        loading="lazy"
                      />
                    </div>
                  )}
                />
              </div>
            </div>
            
            {/* Left Column - Candid Images */}
            <div className="lg:w-4/5 flex">
              <div className="grid grid-cols-3 gap-3 md:gap-4 lg:gap-5">
                {candidImages.map((img, i) => (
                  <div 
                    key={i} 
                    className="group overflow-hidden rounded-xl bg-gradient-to-b from-gray-50 to-white p-2 md:p-3 shadow-sm transition-all duration-300 hover:shadow-md"
                  >
                    <div className="aspect-square overflow-hidden rounded-lg">
                      <img
                        src={img}
                        alt={`Candid ${i + 1}`}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.05]"
                        loading="lazy"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            
          </div>
        </div>
      </div>

      {/* ================= PARTNERS ================= */}
      <div className="mx-auto lg:max-w-[80%] px-4 pb-8 sm:px-6 md:pb-10 lg:px-8 lg:pb-12">
        <div className="mb-6 md:mb-8 border-t border-gray-100" />

        <div className="mb-6 md:mb-8 text-center">
          <h3 className="text-[24px] font-semibold text-[#000000] sm:text-xl md:text-2xl">
            Our Corporate & Health Camp Partners
          </h3>
        </div>

        {/* Mobile logo slider - Fixed sizing with padding */}
        <div className="mx-auto w-full  md:hidden">
          <MobileLogoSlider
            items={logoGroups}
            interval={4000}
            renderItem={(group) => (
              <div className="flex items-center justify-between">
                {group.map((logo, idx) => (
                  <div key={idx} className="bg-white">
                    <img
                      src={logo}
                      alt="Partner logo"
                      className=" h-[105px] w-[100px] object-contain"
                      loading="lazy"
                    />
                  </div>
                ))}
              </div>
            )}
          />
        </div>

        {/* Desktop logos */}
        <div className="hidden md:grid md:grid-cols-5 gap-4 md:gap-6 lg:gap-8 max-w-[80%] mx-auto">
          {partnerLogos.map((logo, idx) => (
            <div 
              key={idx} 
              className="flex items-center justify-center md:p-4 bg-gray-50 rounded-lg transition-all duration-300 hover:bg-white hover:shadow-md"
            >
              <img
                src={logo}
                alt="Partner logo"
                className="h-auto w-full max-w-[80px] md:max-w-[100px] object-contain transition-all duration-300 hover:opacity-100 hover:scale-105"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AchievementSection;