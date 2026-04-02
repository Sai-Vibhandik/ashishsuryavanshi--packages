// Add these imports at the top:
import { useState } from "react";
import PricePopup from "../Form/PricePopup";
import LeadFormModal from "../Form/LeadForm";

import {
  Clock,
  ArrowUpRight,
  FlaskConicalOff,
  Pill,
  ZapOff,
  Play,
} from "lucide-react";

import img1 from "../../assets/CleansingPackage/pkg1.webp";
import img2 from "../../assets/CleansingPackage/pkg2.webp";
import img3 from "../../assets/CleansingPackage/pkg3.webp";
import img4 from "../../assets/CleansingPackage/pkg4.webp";
import img5 from "../../assets/CleansingPackage/pkg5.webp";
import AshishImg from "../../assets/CleansingPackage/Ashish.webp";
import { PillOffIcon } from "hugeicons-react";

// import vid2 from "../../assets/packages_videos/02_MasterCleansing.mp4"
// import vid3 from "../../assets/packages_videos/03_FullbodyCleansing.mp4"
// import vid4 from "../../assets/packages_videos/04_CertifiedCleansing_Program.mp4"
// import vid5 from "../../assets/packages_videos/5_bridalGromming.mp4"
const CleansingSection = ({ exploreRef }) => {
  const [showPricePopup, setShowPricePopup] = useState(false);
  const [showLeadForm, setShowLeadForm] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState(null);
  const packages = [
    {
      index: "1.",
      id: "1",
      title: "Liver Detox Program",
      image: img1,
      // videoSrc: vid1,
      description:
        "Supports liver health, reduces internal overload, and improves energy and digestion through guided natural cleansing.",
    },
    {
      index: "2.",
      id: "2",
      title: "Master Cleansing Program",
      image: img2,
      // videoSrc: vid2,
      description:
        "A structured full body cleansing program that supports balance across major organs and promotes long term internal wellness.",
    },
    {
      index: "3.",
      id: "3",
      title: "Full Body Cleansing Therapy",
      image: img3,
      // videoSrc: vid3,
      description:
        "Targeted cleansing support for individuals experiencing recurring discomfort, low vitality, or internal imbalance beyond basic detox.",
    },
    {
      index: "4.",
      id: "4",
      title: "Certified Cleansing Therapist Program",
      image: img4,
      // videoSrc: vid4,
      description:
        "A structured certification program to learn cleansing therapies in depth and apply them confidently with guided practical understanding.",
    },
    {
      index: "5.",
      id: "5",
      title: "Bridal & Groom Cleansing Therapy",
      image: img5,
      // videoSrc: vid5,
      description:
        "A guided three month cleansing program to support skin clarity, digestion, and overall balance before important life events.",
    },
  ];

  const priceMap = {
    1: { price: 2599, originalPrice: 3500 },
    2: { price: 6999, originalPrice: 8500 },
    3: { price: 12500, originalPrice: 20000 },
    4: { price: 22500, originalPrice: 35000 },
    5: { price: 30000, originalPrice: 50000 },
  };

  const imageMap = {
  "1": img1,
  "2": img2,
  "3": img3,
  "4": img4,
  "5": img5,
};

  // Handle purchase click
  const handlePurchaseClick = (pkg) => {
    // Create complete package data with price
    const completePackage = {
      id: pkg.id,
      title: pkg.title,
      image: imageMap[pkg.id], // correct mapping
      price: priceMap[pkg.id].price,
      originalPrice: priceMap[pkg.id].originalPrice,
      description: pkg.description,
    };

    setSelectedPackage(completePackage);
    // setShowPricePopup(true);
    setShowLeadForm(true);
  };

  // Handle buy now from price popup
  // const handleBuyNow = () => {
  //   setShowPricePopup(false);
  //   setShowLeadForm(true);
  // };

  return (
    <section className="bg-white font-sans ">
      {/* Top Bar - Elegant and subtle */}
      <div className="relative h-12 w-full overflow-hidden bg-gradient-to-r from-[#0B0B7B] to-[#010080] sm:h-12 md:h-14 ">
        <div className="absolute inset-0 flex items-center">
          {/* Infinite Marquee Container */}
          <div className="flex infinite-marquee">
            {/* First set - visible */}
            <div className="flex infinite-marquee-content">
              {[...Array(5)].map((_, index) => (
                <div
                  key={`first-${index}`}
                  className="flex items-center gap-2 px-4 sm:gap-3 sm:px-6 md:gap-4 md:px-8 lg:px-10 flex-shrink-0"
                >
                  <Clock className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-[#FF4D4D] flex-shrink-0" />
                  <span className="text-sm font-normal sm:text-md md:text-base lg:text-lg  text-white/95  tracking-wide">
                    Limited Time Special Package Pricing
                  </span>
                </div>
              ))}
            </div>

            {/* Second set - duplicate for infinite effect */}
            <div className="flex infinite-marquee-content" aria-hidden="true">
              {[...Array(5)].map((_, index) => (
                <div
                  key={`second-${index}`}
                  className="flex items-center gap-2 px-4 sm:gap-3 sm:px-6 md:gap-4 md:px-8 lg:px-10 flex-shrink-0"
                >
                  <Clock className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-[#FF4D4D] flex-shrink-0" />
                  <span className="text-sm font-normal sm:text-md md:text-base lg:text-lg  text-white/95  tracking-wide">
                    Limited Time Special Package Pricing
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Hero Content */}
      <div className="mx-auto px-6 pt-12 pb-6 sm:px-6 lg:px-8 xl:px-12 2xl:px-16 sm:py-10 lg:py-16">
        <div className="mx-auto max-w-screen-2xl">
          {/* Heading and Image Side by Side for Desktop */}
          <div className="lg:flex lg:items-start lg:justify-around lg:gap-8 xl:gap-10 2xl:gap-12">
            {/* Text Content */}
            <div className="lg:flex-1">
              {/* Heading  */}
              <h1 className="text-3xl font-semibold leading-snug text-gray-900 sm:text-4xl md:text-[42px] md:leading-tight lg:text-4xl xl:text-[45px] 2xl:text-[50px] 2xl:leading-[1.1]">
                Stop Managing{" "}
                <span className="relative inline-block underline decoration-[#EE344E]">
                  Symptoms.
                </span>
                <br className="hidden sm:block" /> Start{" "}
                <span className="relative inline-block underline decoration-[#EE344E]">
                  Healing
                </span>{" "}
                <span className="relative inline-block underline decoration-[#EE344E]">
                  at the Root
                </span>{" "}
                with Structured <br className="sm:block" />
                <span className="text-[#EE344E]">Cleansing Packages.</span>
              </h1>

              {/* Description - Refined and elegant */}
              <div className="mt-6 lg:mt-8 xl:mt-10">
                <p className="text-base leading-snug text-[#353535] sm:text-lg md:text-xl md:leading-[1.7] lg:text-[20px] lg:leading-[1.6] xl:text-[22px] 2xl:text-[24px] 2xl:leading-[1.7] text-justify font">
                  A range of carefully designed cleansing programs to support
                  digestion, energy, skin health, hormonal balance, and long
                  term internal wellness.
                </p>
              </div>

              {/* CTA Button - Moved below description */}
              <div className="mt-8 xl:mt-10 2xl:mt-12 flex justify-center">
                <button
                  onClick={() =>
                    exploreRef.current?.scrollIntoView({ behavior: "smooth" })
                  }
                  className="group flex h-12 w-full sm:w-auto items-center justify-center gap-3 rounded-full bg-gradient-to-r from-[#010080] to-[#0B0B7B] px-8 text-[16px] font-semibold text-white transition-all duration-300 hover:shadow-lg hover:shadow-blue-900/20 sm:h-14 sm:px-10 md:text-lg lg:h-[54px] xl:h-[60px] xl:px-12 2xl:h-[70px] cursor-pointer active:scale-95 hover:scale-105 lg:text-[18px] xl:text-[20px]"
                >
                  Explore Packages
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#010080] transition-transform duration-300 group-hover:scale-110 group-hover:rotate-12 sm:h-9 sm:w-9">
                    <ArrowUpRight size={18} strokeWidth={2.5} />
                  </span>
                </button>
              </div>

              {/* Features Section - Moved below CTA, original features container */}
              <div className="mt-10 xl:mt-12 2xl:mt-14">
                <div className="grid grid-cols-3 gap-4 sm:gap-2 md:gap-3 lg:gap-5 xl:gap-6 bg-[#EE344E08] border border-[#0100801A] py-4 px-3 rounded-xl">
                  {[
                    {
                      icon: <FlaskConicalOff size={20} />,
                      label: "No Chemicals",
                    },
                    {
                      icon: <PillOffIcon size={20} />,
                      label: "No Medicines",
                    },
                    {
                      icon: <ZapOff size={20} />,
                      label: "No Crash Diets",
                    },
                  ].map((item, idx) => (
                    <div
                      key={idx}
                      className="flex flex-col items-center gap-2.5 text-center lg:gap-3"
                    >
                      {/* Icon container */}
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#0B0B7B] shadow-sm transition-all duration-300 hover:shadow-md hover:scale-105 sm:h-8 sm:w-8 md:h-10 md:w-10 lg:h-10 lg:w-10 xl:h-12 xl:w-12 gap-2">
                        {item.icon}
                      </div>

                      <p className="text-xs font-medium text-gray-800 sm:text-sm md:text-[15px] lg:text-base xl:text-sm">
                        {item.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Image Container - Only visible on lg screens and larger */}
            <div className="hidden lg:block lg:mt-0 lg:w-5/12 xl:w-2/5 2xl:w-2/5">
              <div className="relative">
                {/* Image for lg screens (1024px-1279px) */}
                <div className="lg:block xl:hidden">
                  <img
                    className="w-full h-auto max-h-[520px] object-contain rounded-2xl scale-x-[-1]"
                    src={AshishImg}
                    alt="Ashish - Cleansing Expert"
                  />
                </div>

                {/* Image for xl screens and larger (≥1280px) */}
                <div className="hidden xl:block">
                  <div className="relative w-full">
                    <img
                      className="w-full h-auto max-h-[640px] object-contain rounded-2xl scale-x-[-1]"
                      src={AshishImg}
                      alt="Ashish - Cleansing Expert"
                    />
                  </div>
                </div>

                {/* Decorative background elements */}
                <div className="absolute -z-10 -top-4 -right-4 w-full h-full bg-gradient-to-br from-blue-50/30 to-indigo-50/20 rounded-2xl"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Packages Grid Section */}
      <div className="bg-white pb-6 sm:py-2 lg:py-5 xl:py-8 px-6 sm:px-6 lg:px-8 xl:px-12 2xl:px-16 md:py-10">
        <div className="mx-auto max-w-screen-2xl">
          {/* Packages Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
            {packages.map((pkg, i) => {
              const isLastOdd =
                packages.length % 2 !== 0 && i === packages.length - 1;

              return (
                <div
                  key={i}
                  className={
                    isLastOdd ? "sm:col-span-2 flex justify-center" : ""
                  }
                >
                  <div className={isLastOdd ? "w-full sm:w-1/2" : "w-full"}>
                    <PackageCard
                      {...pkg}
                      onPurchaseClick={() => handlePurchaseClick(pkg)}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Price Popup */}
      {/* {showPricePopup && (
        <PricePopup
          onClose={() => setShowPricePopup(false)}
          onBuyNow={handleBuyNow}
          selectedPackage={selectedPackage}
        />
      )} */}

      {/* Lead Form Modal */}
      {showLeadForm && (
        <LeadFormModal
          onClose={() => setShowLeadForm(false)}
          selectedPackage={selectedPackage}
        />
      )}
    </section>
  );
};

/* ------------------------------------------------------------------ */
/* Package Card Component                                  */
/* ------------------------------------------------------------------ */
const PackageCard = ({ index, title, image, videoSrc, description, onPurchaseClick }) => {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <div className="group flex h-full flex-col rounded-2xl border border-gray-100 bg-[#0100800D] p-5 shadow-lg transition-all duration-300 hover:shadow-lg hover:border-blue-100 hover:-translate-y-0.5 cursor-pointer">
      
      {/* Title */}
      <div className="mb-5 sm:min-h-[5rem] flex items-center justify-center">
        <h3 className="text-center text-[#010080] font-semibold text-[26px]">
          <span>{index}</span> <span>{title}</span>
        </h3>
      </div>

      {/* Image / Video Container */}
      <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-gray-200 shadow-sm transition-all duration-300 group-hover:shadow-md group-hover:border-blue-200">
        
        {isPlaying ? (
          // ✅ Video plays inline when clicked
          <video
            src={videoSrc}
            className="h-full w-full object-cover"
            autoPlay
            controls
            onEnded={() => setIsPlaying(false)}
          />
        ) : (
          // Thumbnail with Play button overlay
          <>
            <img
              src={image}
              alt={title}
              className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
            />
            <div
              onClick={() => setIsPlaying(true)}
              className="absolute inset-0 flex items-center justify-center bg-gradient-to-t from-black/10 to-transparent group-hover:from-black/15 transition-all duration-300 cursor-pointer"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/90 backdrop-blur-sm shadow-md group-hover:bg-white group-hover:scale-105 transition-all duration-300 sm:h-11 sm:w-11 md:h-12 md:w-12">
                <Play size={18} className="text-gray-700 fill-gray-700" />
              </div>
            </div>
          </>
        )}
      </div>

      {/* Description */}
      <p className="mt-5 text-center text-[14px] leading-snug text-[#000000] sm:text-[15px] md:text-base lg:text-sm xl:text-base tracking-tight sm:min-h-[5rem]">
        {description}
      </p>

      {/* CTA */}
      <button
        type="button"
        onClick={onPurchaseClick}
        className="group mt-6 w-full rounded-full border border-[#0B0B7B] 
          py-2 text-[16px] font-semibold text-[#010080] cursor-pointer mx-auto
          transition-all duration-300
          hover:bg-gradient-to-r hover:from-[#010080] hover:to-[#0B0B7B]
          hover:text-white hover:shadow-md hover:scale-102
          active:scale-95
          sm:py-3 sm:text-base md:py-3.5 lg:py-3 xl:py-3.5"
      >
        Purchase Packages
      </button>
    </div>
  );
};

export default CleansingSection;
