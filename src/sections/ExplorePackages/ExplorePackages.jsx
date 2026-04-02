import { useState, useRef, useEffect } from "react";
import {
  ArrowUpRight,
  Info,
  Zap,
  ActivityIcon,
  Scale,
  Wind,
  CheckSquare,
  DropletIcon,
  ShieldCheck,
  SparklesIcon,
  Users2,
  CheckCircle,
  PauseCircle,
  RefreshCcw,
  Layers,
  Battery,
  MoonIcon,
  ZapIcon,
  HeartIcon,
  RotateCcwIcon,
  BookOpen,
  CircleQuestionMark,
  BadgeCheck,
  Hand,
  ClipboardCheckIcon,
  AwardIcon,
  UserStar,
  UserCheck,
  MessageCircle,
  Briefcase,
  Users2Icon,
  TrendingUpDownIcon,
  Calendar,
  Clock,
} from "lucide-react";
import { useLocation } from "react-router-dom";
import { LiverIcon, DigestionIcon, TaskDone02Icon } from "hugeicons-react";
import PricePopup from "../Form/PricePopup";
import LeadFormModal from "../Form/LeadForm";
import { useNavigate } from "react-router-dom";
import pkg1 from "../../assets/CleansingPackage/pkg1.webp";
import pkg2 from "../../assets/CleansingPackage/pkg2.webp";
import pkg3 from "../../assets/CleansingPackage/pkg3.webp";
import pkg4 from "../../assets/CleansingPackage/pkg4.webp";
import pkg5 from "../../assets/CleansingPackage/pkg5.webp";

const packages = {
  1: { image: pkg1, price: 2599, originalPrice: 3500 },
  2: { image: pkg2, price: 6999, originalPrice: 8500 },
  3: { image: pkg3, price: 12500, originalPrice: 20000 },
  4: { image: pkg4, price: 22500, originalPrice: 35000 },
  5: { image: pkg5, price: 30000, originalPrice: 50000 },
};

const ExplorePackages = () => {
  const scrollContainerRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  // const [showPricePopup, setShowPricePopup] = useState(false);
  const [showLeadForm, setShowLeadForm] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();

  const scrollToPackage = (index) => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const children = container.children;
    if (!children.length) return;

    // Get the card element including its full width with margins
    const cardElement = children[index];
    const cardLeft = cardElement.offsetLeft; // Changed from calculation to direct offsetLeft

    container.scrollTo({
      left: cardLeft,
      behavior: "smooth",
    });
    setActiveIndex(index);
  };
const PACKAGE_MAP = {
  LDP: 0,
  MIC: 1,
  FBCT: 2,
  CCTP: 3,
  BGBCT: 4,
};
  const handleScroll = () => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const children = container.children;
    if (!children.length) return;

    // Get the current scroll position with a threshold
    const scrollLeft = container.scrollLeft;
    const threshold = 50; // pixels threshold for detecting card change

    // Find which card is currently most visible
    let maxVisibleArea = 0;
    let currentIndex = activeIndex; // Default to current

    for (let i = 0; i < children.length; i++) {
      const card = children[i];
      const cardLeft = card.offsetLeft;
      const cardRight = cardLeft + card.offsetWidth;

      // Calculate how much of this card is visible
      const visibleLeft = Math.max(cardLeft, scrollLeft);
      const visibleRight = Math.min(
        cardRight,
        scrollLeft + container.offsetWidth,
      );
      const visibleArea = Math.max(0, visibleRight - visibleLeft);

      if (visibleArea > maxVisibleArea) {
        maxVisibleArea = visibleArea;
        currentIndex = i;
      }
    }

    // Update only if changed
    if (currentIndex !== activeIndex) {
      setActiveIndex(currentIndex);
    }
  };

  const handlePurchaseClick = (pkg) => {
    setSelectedPackage(pkg);
    setShowLeadForm(true);
  };

  // const handleBuyNow = () => {
  //   setShowPricePopup(false);
  //   setShowLeadForm(true);
  // };

  const handleLeadFormClose = () => {
    setShowLeadForm(false);
    setSelectedPackage(null);
  };

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    let scrollTimeout;

    const scrollHandler = () => {
      // Clear previous timeout
      clearTimeout(scrollTimeout);

      // Check during scroll
      handleScroll();

      // Also check after scroll ends (for snap behavior)
      scrollTimeout = setTimeout(() => {
        handleScroll();
      }, 100); // Small delay to catch snap settling
    };

   

    container.addEventListener("scroll", scrollHandler, { passive: true });

    // Initialize on mount
    handleScroll();

    return () => {
      container.removeEventListener("scroll", scrollHandler);
      clearTimeout(scrollTimeout);
    };
  }, [activeIndex]); // Added activeIndex as dependency


   useEffect(() => {
  const params = new URLSearchParams(window.location.search);
  const pkgCode = params.get("pkg");

  if (pkgCode && PACKAGE_MAP[pkgCode] !== undefined) {
    const index = PACKAGE_MAP[pkgCode];

    // wait for DOM render
    setTimeout(() => {
      scrollToPackage(index);
    }, 500);
  }
}, []);

  // ================================ CARD 1: Liver Detox Program =======================================

  //==============================Card 1: Desktop View ================================================

  const LiverDetoxCardDesktop = () => (
    <div className="rounded-2xl bg-white p-8 shadow-sm w-full mx-auto flex-shrink-0 lg:min-h-[1090px] flex flex-col">
      {/* Top Section - Header */}
      <div className="text-center mb-8">
        <h3 className="text-3xl lg:text-4xl font-semibold text-[#EE344E] mb-2">
          1. Liver Detox Program
        </h3>
        <p className="text-lg text-[#1E1E1E]">
          The foundation for internal cleansing.
        </p>
      </div>

      {/* Main Content - 2 Column Layout */}
      <div className="grid lg:grid-cols-2 gap-8 flex-1">
        {/* Left Column */}
        <div className="space-y-6">
          {/* What We Cover */}
          <div>
            <div className="rounded-xl bg-[#010080] px-6 py-5 text-white min-h-[350px]">
              <h4 className="text-xl text-center font-semibold mb-4">
                What We Cover in this?
              </h4>
              <ul className="space-y-2 text-base pl-4 list-disc">
                <li className="leading-relaxed">
                  Cleansing of liver, gall bladder & digestive organs
                </li>
                <li className="leading-relaxed">
                  Helps reduce internal toxin load
                </li>
                <li className="leading-relaxed">
                  Supports digestion & metabolism
                </li>
                <li className="leading-relaxed">Duration: 16 hours</li>
              </ul>
            </div>
          </div>

          {/* Signs */}
          <div>
            <h4 className="text-xl text-center font-semibold mb-4">
              <span className="underline decoration-[#EE344E]">
                Common signs
              </span>{" "}
              your liver may be overloaded
            </h4>
            <div className="space-y-3">
              <div className="flex items-center gap-3 rounded-lg border border-[#01008029] px-4 py-3 text-base text-[#000000] bg-[#0100800D]">
                <Info size={18} className="text-[#010080] flex-shrink-0" />
                Constant acidity or bloating
              </div>
              <div className="flex items-center gap-3 rounded-lg border border-[#01008029] px-4 py-3 text-base text-[#000000] bg-[#0100800D]">
                <ActivityIcon
                  size={18}
                  className="text-[#010080] flex-shrink-0"
                />
                Fatty liver indicators
              </div>
              <div className="flex items-center gap-3 rounded-lg border border-[#01008029] px-4 py-3 text-base text-[#000000] bg-[#0100800D]">
                <Zap size={18} className="text-[#010080] flex-shrink-0" />
                Low energy despite rest
              </div>
              <div className="flex items-center gap-3 rounded-lg border border-[#01008029] px-4 py-3 text-base text-[#000000] bg-[#0100800D]">
                <Scale size={18} className="text-[#010080] flex-shrink-0" />
                Difficulty managing weight
              </div>
              <div className="flex items-center gap-3 rounded-lg border border-[#01008029] px-4 py-3 text-base text-[#000000] bg-[#0100800D]">
                <Wind size={18} className="text-[#010080] flex-shrink-0" />
                Feeling heavy internally
              </div>
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Solution */}
          <div className="rounded-xl bg-[#EE344E1A] px-6 py-5 ">
            <p className="text-xl font-semibold text-center mb-5">
              This program supports the liver's{" "}
              <span className="underline decoration-[#EE344E]">
                natural detox role
              </span>{" "}
              so the body can
            </p>
            <div className="space-y-3">
              <div className="flex items-center gap-4 px-3 py-2 text-base">
                <CheckSquare size={18} className="text-[#000000]" />
                Process toxins more efficiently
              </div>
              <div className="flex items-center gap-4 px-3 py-2 text-base">
                <CheckSquare size={18} className="text-[#000000]" />
                Improve digestion
              </div>
              <div className="flex items-center gap-4 px-3 py-2 text-base">
                <CheckSquare size={18} className="text-[#000000]" />
                Support energy production
              </div>
              <div className="flex items-center gap-4 px-3 py-2 text-base">
                <CheckSquare size={18} className="text-[#000000]" />
                Reduce internal heaviness
              </div>
            </div>
          </div>

          {/* Benefits & Audience Side by Side */}
          <div>
            {/* Benefits */}
            <div className="mb-5">
              <h4 className="text-xl text-center font-semibold mb-4">
                Key Benefits
              </h4>
              <div className="grid grid-cols-2 gap-3">
                <div className="flex flex-col items-center justify-center gap-2 rounded-xl bg-[#010080] px-3 py-4 text-center">
                  <LiverIcon
                    className="h-7 w-7 text-[#EE344E]"
                    strokeWidth={1.5}
                  />
                  <p className="text-sm text-[#FFFFFF]">
                    Supports liver function
                  </p>
                </div>
                <div className="flex flex-col items-center justify-center gap-2 rounded-xl bg-[#010080] px-3 py-4 text-center">
                  <DropletIcon
                    className="h-7 w-7 text-[#EE344E]"
                    strokeWidth={1.5}
                  />
                  <p className="text-sm text-[#FFFFFF]">
                    Encourages digestive balance
                  </p>
                </div>
                <div className="flex flex-col items-center justify-center gap-2 rounded-xl bg-[#010080] px-3 py-4 text-center">
                  <ShieldCheck
                    className="h-7 w-7 text-[#EE344E]"
                    strokeWidth={1.5}
                  />
                  <p className="text-sm text-[#FFFFFF]">
                    Helps reduce toxic buildup
                  </p>
                </div>
                <div className="flex flex-col items-center justify-center gap-2 rounded-xl bg-[#010080] px-3 py-4 text-center">
                  <SparklesIcon
                    className="h-7 w-7 text-[#EE344E]"
                    strokeWidth={1.5}
                  />
                  <p className="text-sm text-[#FFFFFF]">
                    Improves day-to-day energy
                  </p>
                </div>
              </div>
            </div>

            {/* Audience */}
            <div>
              <h4 className="text-xl font-semibold mb-4">
                Who Should Do This?
              </h4>
              <div className="space-y-3">
                <div className="flex items-start gap-5 text-sm lg:text-[16px]">
                  <Users2 size={16} className="mt-0.5 text-[#0B0B7B]" />
                  People with fatty liver concerns
                </div>
                <div className="flex items-start gap-5 text-sm lg:text-[16px]">
                  <Info size={16} className="mt-0.5 text-[#0B0B7B]" />
                  Frequent acidity or gas
                </div>
                <div className="flex items-start gap-5 text-sm lg:text-[16px]">
                  <ActivityIcon size={16} className="mt-0.5 text-[#0B0B7B]" />
                  Low stamina or sluggish digestion
                </div>
                <div className="flex items-start gap-5 text-sm lg:text-[16px]">
                  <SparklesIcon size={16} className="mt-0.5 text-[#0B0B7B]" />
                  First time detox starters
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Price & CTA Section - Bottom */}
      <div className="mt-auto pt-8 border-t border-gray-200">
        <div className="space-y-4 max-w-2xl mx-auto">
          <button className="w-full flex items-center justify-center gap-3 rounded-full border border-[#010080] px-8 py-3 text-2xl font-semibold">
            <span className="text-[#0B0B7B]">₹2,599</span>
            <span className="text-[#01008080] text-xl line-through">
              ₹3,500
            </span>
          </button>

          <button
            onClick={() =>
              handlePurchaseClick({
                id: 1,
                title: "Liver Detox Program",
                price: 2599,
                originalPrice: 3500,
                image: pkg1,
              })
            }
            className="group flex w-full items-center justify-center gap-3 rounded-full 
                    bg-[#010080] py-4 text-xl font-semibold text-white cursor-pointer
                      transition-all duration-300
                      hover:shadow-lg hover:shadow-blue-900/20 hover:scale-[1.02]
                      active:scale-95"
          >
            Purchase Packages
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#010080] transition-transform group-hover:rotate-45">
              <ArrowUpRight size={18} />
            </span>
          </button>
        </div>
      </div>
    </div>
  );

  //=================================Card 1: Mobile View ========================================================

  const LiverDetoxCardMobile = () => (
    <div className="rounded-2xl bg-white p-6 shadow-sm">
      <h3 className="text-center text-[28px] font-semibold text-[#EE344E]">
        1. Liver Detox Program
      </h3>
      <p className="mt-1 text-center text-[14px] font-medium text-[#1E1E1E]">
        The foundation for internal cleansing.
      </p>

      <h4 className="mt-4 text-[20px] text-center font-semibold">
        What We Cover in this?
      </h4>
      <div className="mt-2 rounded-xl bg-[#010080] px-4 py-3 text-white">
        <ul className="space-y-1 text-[14px] px-4 list-disc">
          <li>Cleansing of liver, gall bladder & digestive organs</li>
          <li>Helps reduce internal toxin load</li>
          <li>Supports digestion & metabolism</li>
          <li>Duration: 16 hours</li>
        </ul>
      </div>

      <h4 className="mt-5 text-[20px] text-center font-semibold">
        <span className="underline decoration-[#EE344E]">Common signs</span>{" "}
        your liver may be overloaded
      </h4>
      <div className="mt-2 space-y-2">
        <div className="flex items-center gap-2 rounded-lg border border-[#01008029] px-3 py-2 text-[16px] text-[#000000] bg-[#0100800D]">
          <Info size={14} className="text-[#010080]" />
          Constant acidity or bloating
        </div>
        <div className="flex items-center gap-2 rounded-lg border border-[#01008029] px-3 py-2 text-[16px] text-[#000000] bg-[#0100800D]">
          <ActivityIcon size={14} className="text-[#010080]" />
          Fatty liver indicators
        </div>
        <div className="flex items-center gap-2 rounded-lg border border-[#01008029] px-3 py-2 text-[16px] text-[#000000] bg-[#0100800D]">
          <Zap size={14} className="text-[#010080]" />
          Low energy despite rest
        </div>
        <div className="flex items-center gap-2 rounded-lg border border-[#01008029] px-3 py-2 text-[16px] text-[#000000] bg-[#0100800D]">
          <Scale size={14} className="text-[#010080]" />
          Difficulty managing weight
        </div>
        <div className="flex items-center gap-2 rounded-lg border border-[#01008029] px-3 py-2 text-[16px] text-[#000000] bg-[#0100800D]">
          <Wind size={14} className="text-[#010080]" />
          Feeling heavy internally
        </div>
      </div>

      <p className="text-[20px] mt-5  text-center font-semibold px-2 mb-4">
        This program supports the liver's{" "}
        <span className="underline decoration-[#EE344E]">
          natural detox role
        </span>{" "}
        so the body can
      </p>
      <div className="mt-4 rounded-xl bg-[#EE344E1A] px-3 py-2">
        <div className="mt-2 ">
          <div className="flex items-center gap-4 px-3 py-2 text-[15px]">
            <CheckSquare size={14} className="text-[#000000]" />
            Process toxins more efficiently
          </div>
          <div className="flex items-center gap-4 px-3 py-2 text-[15px]">
            <CheckSquare size={14} className="text-[#000000]" />
            Improve digestion
          </div>
          <div className="flex items-center gap-4 px-3 py-2 text-[15px]">
            <CheckSquare size={14} className="text-[#000000]" />
            Support energy production
          </div>
          <div className="flex items-center gap-4 px-3 py-2 text-[15px]">
            <CheckSquare size={14} className="text-[#000000]" />
            Reduce internal heaviness
          </div>
        </div>
      </div>

      <h4 className="mt-4 text-center text-[20px] font-semibold">
        Key Benefits
      </h4>
      <div className="mt-3 grid grid-cols-2 gap-3">
        <div className="flex flex-col items-center justify-center gap-2 rounded-xl bg-[#010080] px-3 py-6 text-center">
          <LiverIcon className="h-8 w-8 text-[#EE344E]" strokeWidth={1.5} />
          <p className="text-[14px] text-[#FFFFFF]">Supports liver function</p>
        </div>
        <div className="flex flex-col items-center justify-center gap-2 rounded-xl bg-[#010080] px-3 py-6 text-center">
          <DropletIcon className="h-8 w-8 text-[#EE344E]" strokeWidth={1.5} />
          <p className="text-[14px] text-[#FFFFFF]">
            Encourages digestive balance
          </p>
        </div>
        <div className="flex flex-col items-center justify-center gap-2 rounded-xl bg-[#010080] px-3 py-6 text-center">
          <ShieldCheck className="h-8 w-8 text-[#EE344E]" strokeWidth={1.5} />
          <p className="text-[14px] text-[#FFFFFF]">
            Helps reduce toxic buildup
          </p>
        </div>
        <div className="flex flex-col items-center justify-center gap-2 rounded-xl bg-[#010080] px-3 py-6 text-center">
          <SparklesIcon className="h-8 w-8 text-[#EE344E]" strokeWidth={1.5} />
          <p className="text-[14px] text-[#FFFFFF]">
            Improves day-to-day energy
          </p>
        </div>
      </div>

      <h4 className="mt-8 mb-6 text-center text-[20px] font-semibold">
        Who Should Do This?
      </h4>
      <div className="mt-2 space-y-2">
        <div className="flex items-start gap-2 text-[15px]">
          <Users2 size={16} className="mt-0.5 text-[#0B0B7B]" />
          People with fatty liver concerns
        </div>
        <div className="flex items-start gap-2 text-[15px]">
          <Info size={16} className="mt-0.5 text-[#0B0B7B]" />
          Frequent acidity or gas
        </div>
        <div className="flex items-start gap-2 text-[15px]">
          <ActivityIcon size={16} className="mt-0.5 text-[#0B0B7B]" />
          Low stamina or sluggish digestion
        </div>
        <div className="flex items-start gap-2 text-[15px]">
          <SparklesIcon size={16} className="mt-0.5 text-[#0B0B7B]" />
          First time detox starters
        </div>
      </div>

      <div className="mt-6 space-y-4">
        <button className="w-full flex items-center justify-center gap-2 rounded-full border border-[#010080] px-6 py-2 text-[20px] font-semibold">
          <span className="text-[#0B0B7B]">₹2,599</span>
          <span className="text-[#01008080] text-[16px] line-through">
            ₹3,500
          </span>
        </button>
        <button
          onClick={() =>
            handlePurchaseClick({
              id: 1,
              title: "Liver Detox Program",
              price: 2599,
              originalPrice: 3500,
              image: pkg1,
            })
          }
          className="group flex w-full items-center justify-center gap-2 rounded-full 
  bg-[#010080] py-3 text-[16px] font-semibold text-white cursor-pointer
  transition-all duration-300
  hover:scale-105 hover:shadow-lg hover:shadow-blue-900/20
  active:scale-95"
        >
          Purchase Packages
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-[#010080] transition-transform group-hover:rotate-45">
            <ArrowUpRight size={14} />
          </span>
        </button>
      </div>
    </div>
  );

  // ================================= CARD 2: Master Cleansing Program ======================================

  // =========================== CARD 2 : Desktop View ==============================================
  const MasterCleansingCardDesktop = () => (
    <div className="rounded-2xl bg-white p-8 shadow-sm w-full mx-auto flex-shrink-0 lg:min-h-[1090px] flex flex-col">
      {/* Top Section - Header */}
      <div className="text-center mb-8">
        <h3 className="text-3xl lg:text-4xl font-semibold text-[#EE344E] mb-2">
          2. Master Cleansing Program
        </h3>
        <p className="text-lg text-[#1E1E1E]">
          For deeper internal cleansing and lasting balance.
        </p>
      </div>

      {/* Main Content - 2 Column Layout */}
      <div className="grid lg:grid-cols-2 gap-8 flex-1">
        {/* Left Column */}
        <div className="space-y-6">
          {/* What We Cover */}
          <div>
            <div className="rounded-xl bg-[#010080] px-6 py-5 text-white min-h-[350px]">
              <h4 className="text-xl text-center font-semibold mb-4">
                What We Cover in this?
              </h4>
              <div className="flex gap-3 items-center mb-3">
                <CheckCircle size={20} className="text-[#EE344E]" />
                <p className="text-lg font-semibold text-[#EE344E]">
                  Program 1 included, along with:
                </p>
              </div>
              <ul className="space-y-2 text-base pl-4 list-disc">
                <li className="leading-relaxed">Kidney cleansing support</li>
                <li className="leading-relaxed">Acidity and toxin cleansing</li>
                <li className="leading-relaxed">Repeated liver detox cycles</li>
                <li className="leading-relaxed">Duration: 20 days</li>
              </ul>
            </div>
          </div>

          {/* Signs */}
          <div>
            <h4 className="text-xl text-center font-semibold mb-4">
              When{" "}
              <span className="underline decoration-[#010080]">
                basic detox is not enough
              </span>
              , signs may include
            </h4>
            <div className="space-y-3">
              <div className="flex items-center gap-3 rounded-lg border px-4 py-3 text-base text-[#000000] bg-[#0100800D]">
                <Info size={18} className="text-[#010080] flex-shrink-0" />
                Recurring digestive discomfort
              </div>
              <div className="flex items-center gap-3 rounded-lg border px-4 py-3 text-base text-[#000000] bg-[#0100800D]">
                <DropletIcon
                  size={18}
                  className="text-[#010080] flex-shrink-0"
                />
                Poor nutrient absorption
              </div>
              <div className="flex items-center gap-3 rounded-lg border px-4 py-3 text-base text-[#000000] bg-[#0100800D]">
                <SparklesIcon
                  size={18}
                  className="text-[#010080] flex-shrink-0"
                />
                Skin dullness or breakouts
              </div>
              <div className="flex items-center gap-3 rounded-lg border px-4 py-3 text-base text-[#000000] bg-[#0100800D]">
                <ActivityIcon
                  size={18}
                  className="text-[#010080] flex-shrink-0"
                />
                Mood fluctuations
              </div>
              <div className="flex items-center gap-3 rounded-lg border px-4 py-3 text-base text-[#000000] bg-[#0100800D]">
                <PauseCircle
                  size={18}
                  className="text-[#010080] flex-shrink-0"
                />
                Feeling internally 'blocked'
              </div>
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Solution */}
          <div className="rounded-xl bg-[#EE344E1A] px-6 py-5 ">
            <div className="flex items-center justify-center gap-2 mb-4">
              <SparklesIcon
                size={24}
                className="bg-[#0100801A] rounded-full text-[#0B0B7B] p-1"
              />
              <p className="text-xl font-semibold text-[#0B0B7B]">
                Our Solution
              </p>
            </div>
            <p className="text-center text-base leading-relaxed">
              This program focuses on{" "}
              <span className="font-semibold">deeper cleansing</span> support to
              help reset digestion, absorption, and{" "}
              <span className="font-semibold">internal circulation</span>.
            </p>
          </div>

          {/* Benefits & Audience Side by Side */}
          <div>
            {/* Benefits */}
            <div className="mb-5">
              <h4 className="text-xl text-center font-semibold mb-4">
                Key Benefits
              </h4>
              <div className="grid grid-cols-2 gap-3">
                <div className="flex flex-col items-center justify-center gap-2 rounded-xl bg-[#010080] px-3 py-4 text-center">
                  <DigestionIcon
                    className="h-7 w-7 text-[#EE344E]"
                    strokeWidth={1.5}
                  />
                  <p className="text-sm text-[#FFFFFF]">
                    Improves gut efficiency
                  </p>
                </div>
                <div className="flex flex-col items-center justify-center gap-2 rounded-xl bg-[#010080] px-3 py-4 text-center">
                  <DropletIcon
                    className="h-7 w-7 text-[#EE344E]"
                    strokeWidth={1.5}
                  />
                  <p className="text-sm text-[#FFFFFF]">
                    Supports skin clarity
                  </p>
                </div>
                <div className="flex flex-col items-center justify-center gap-2 rounded-xl bg-[#010080] px-3 py-4 text-center">
                  <RefreshCcw
                    className="h-7 w-7 text-[#EE344E]"
                    strokeWidth={1.5}
                  />
                  <p className="text-sm text-[#FFFFFF]">
                    Enhances internal circulation
                  </p>
                </div>
                <div className="flex flex-col items-center justify-center gap-2 rounded-xl bg-[#010080] px-3 py-4 text-center">
                  <ActivityIcon
                    className="h-7 w-7 text-[#EE344E]"
                    strokeWidth={1.5}
                  />
                  <p className="text-sm text-[#FFFFFF]">
                    Encourages emotional balance
                  </p>
                </div>
              </div>
            </div>

            {/* Audience */}
            <div>
              <h4 className="text-xl font-semibold mb-4">
                Who Should Do This?
              </h4>
              <div className="space-y-3">
                <div className="flex items-start gap-5 text-sm lg:text-[16px]">
                  <RefreshCcw size={16} className="mt-0.5 text-[#0B0B7B]" />
                  Those who have tried detox before
                </div>
                <div className="flex items-start gap-5 text-sm lg:text-[16px]">
                  <Info size={16} className="mt-0.5 text-[#0B0B7B]" />
                  Ongoing digestive imbalance
                </div>
                <div className="flex items-start gap-5 text-sm lg:text-[16px]">
                  <ActivityIcon size={16} className="mt-0.5 text-[#0B0B7B]" />
                  Skin or mood-related concerns
                </div>
                <div className="flex items-start gap-5 text-sm lg:text-[16px]">
                  <Layers size={16} className="mt-0.5 text-[#0B0B7B]" />
                  People seeking deeper internal reset
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Price & CTA Section - Bottom */}
      <div className="mt-auto pt-8 border-t border-gray-200">
        <div className="space-y-4 max-w-2xl mx-auto">
          <button className="w-full flex items-center justify-center gap-3 rounded-full border border-[#010080] px-8 py-3 text-2xl font-semibold">
            <span className="text-[#0B0B7B]">₹6,999</span>
            <span className="text-[#01008080] text-xl line-through">
              ₹8,500
            </span>
          </button>

          <button
            onClick={() =>
              handlePurchaseClick({
                id: 2,
                title: "Master Cleansing Program",
                price: 6999,
                originalPrice: 8500,
                image: pkg2,
              })
            }
            className="group flex w-full items-center justify-center gap-3 rounded-full 
  bg-[#010080] py-4 text-xl font-semibold text-white cursor-pointer
  transition-all duration-300
  hover:scale-105 hover:shadow-lg hover:shadow-blue-900/20
  active:scale-95"
          >
            Purchase Packages
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#010080] transition-transform group-hover:rotate-45">
              <ArrowUpRight size={18} />
            </span>
          </button>
        </div>
      </div>
    </div>
  );

  //============================================ Card 2: Mobile View ==============================

  const MasterCleansingCardMobile = () => (
    <div className="rounded-2xl bg-white p-6 shadow-sm">
      <h3 className="text-center text-[28px] font-semibold text-[#EE344E]">
        2. Master Cleansing Program
      </h3>
      <p className="mt-1 text-center text-[14px] font-medium text-[#1E1E1E]">
        For deeper internal cleansing and lasting balance.
      </p>

      <h4 className="mt-4 text-[20px] text-center font-semibold">
        What We Cover in this?
      </h4>
      <div className="mt-2 rounded-xl bg-[#010080] px-4 py-3 text-white">
        <div className="flex gap-2 items-center mb-2">
          <CheckCircle size={16} className="text-[#EE344E]" />
          <p className="text-[16px] font-semibold text-[#EE344E]">
            Program 1 included, along with:
          </p>
        </div>
        <ul className="space-y-1 text-[14px] px-4 list-disc">
          <li>Kidney cleansing support</li>
          <li>Acidity and toxin cleansing</li>
          <li>Repeated liver detox cycles</li>
          <li>Duration: 20 days</li>
        </ul>
      </div>

      <h4 className="mt-5 text-[20px] text-center font-semibold">
        When <span className="underline decoration-[#010080]">basic detox</span>{" "}
        is <span className="underline decoration-[#010080]">not enough,</span>{" "}
        signs may include
      </h4>
      <div className="mt-4 space-y-2">
        <div className="flex items-center gap-2 rounded-lg border border-[#01008029] px-3 py-2 text-[14px] text-[#000000] bg-[#0100800D]">
          <Info size={18} className="text-[#010080]" />
          Recurring digestive discomfort
        </div>
        <div className="flex items-center gap-2 rounded-lg border border-[#01008029] px-3 py-2 text-[14px] text-[#000000] bg-[#0100800D]">
          <DropletIcon size={18} className="text-[#010080]" />
          Poor nutrient absorption
        </div>
        <div className="flex items-center gap-2 rounded-lg border border-[#01008029] px-3 py-2 text-[14px] text-[#000000] bg-[#0100800D]">
          <SparklesIcon size={18} className="text-[#010080]" />
          Skin dullness or breakouts
        </div>
        <div className="flex items-center gap-2 rounded-lg border border-[#01008029] px-3 py-2 text-[14px] text-[#000000] bg-[#0100800D]">
          <ActivityIcon size={18} className="text-[#010080]" />
          Mood fluctuations
        </div>
        <div className="flex items-center gap-2 rounded-lg border border-[#01008029] px-3 py-2 text-[14px] text-[#000000] bg-[#0100800D]">
          <PauseCircle size={18} className="text-[#010080]" />
          Feeling internally 'blocked'
        </div>
      </div>

      <div className="mt-4 rounded-xl bg-[#EE344E1A] px-3 py-3">
        <div className="flex items-center justify-center gap-1 mb-2">
          <SparklesIcon
            size={20}
            className="bg-[#0100801A] rounded-full text-[#0B0B7B]"
          />
          <p className="text-[20px] font-semibold text-[#0B0B7B]">
            Our Solution
          </p>
        </div>
        <p className="text-center text-[15px] mt-2">
          This program focuses on{" "}
          <span className="font-semibold">deeper cleansing</span> support to
          help reset digestion, absorption, and{" "}
          <span className="font-semibold">internal circulation.</span>
        </p>
      </div>

      <h4 className="mt-4 text-center text-[20px] font-semibold">
        Key Benefits
      </h4>
      <div className="mt-3 grid grid-cols-2 gap-3">
        <div className="flex flex-col items-center justify-center gap-2 rounded-xl bg-[#010080] px-3 py-6 text-center">
          <DigestionIcon className="h-8 w-8 text-[#EE344E]" strokeWidth={1.5} />
          <p className="text-[14px] text-[#FFFFFF]">Improves gut efficiency</p>
        </div>
        <div className="flex flex-col items-center justify-center gap-2 rounded-xl bg-[#010080] px-3 py-6 text-center">
          <DropletIcon className="h-8 w-8 text-[#EE344E]" strokeWidth={1.5} />
          <p className="text-[14px] text-[#FFFFFF]">Supports skin clarity</p>
        </div>
        <div className="flex flex-col items-center justify-center gap-2 rounded-xl bg-[#010080] px-3 py-6 text-center">
          <RefreshCcw className="h-8 w-8 text-[#EE344E]" strokeWidth={1.5} />
          <p className="text-[14px] text-[#FFFFFF]">
            Enhances internal circulation
          </p>
        </div>
        <div className="flex flex-col items-center justify-center gap-2 rounded-xl bg-[#010080] px-3 py-6 text-center">
          <ActivityIcon className="h-8 w-8 text-[#EE344E]" strokeWidth={1.5} />
          <p className="text-[14px] text-[#FFFFFF]">
            Encourages emotional balance
          </p>
        </div>
      </div>

      <h4 className="mt-6 mb-6 text-center text-[20px] font-semibold">
        Who Should Do This?
      </h4>
      <div className="mt-2 space-y-2">
        <div className="flex items-start gap-2 text-[16px]">
          <RefreshCcw size={16} className="mt-0.5 text-[#0B0B7B]" />
          Those who have tried detox before
        </div>
        <div className="flex items-start gap-2 text-[16px]">
          <Info size={16} className="mt-0.5 text-[#0B0B7B]" />
          Ongoing digestive imbalance
        </div>
        <div className="flex items-start gap-2 text-[16px]">
          <ActivityIcon size={16} className="mt-0.5 text-[#0B0B7B]" />
          Skin or mood-related concerns
        </div>
        <div className="flex items-start gap-2 text-[16px]">
          <Layers size={16} className="mt-0.5 text-[#0B0B7B]" />
          People seeking deeper internal reset
        </div>
      </div>

      <div className="mt-6 space-y-4">
        <button className="w-full flex items-center justify-center gap-2 rounded-full border border-[#010080] px-6 py-2 text-[20px] font-semibold">
          <span className="text-[#0B0B7B]">₹6,999</span>
          <span className="text-[#01008080] text-[16px] line-through">
            ₹8,500
          </span>
        </button>
        <button
          onClick={() =>
            handlePurchaseClick({
              id: 2,
              title: "Master Cleansing Program",
              price: 6999,
              originalPrice: 8500,
              image: pkg2,
            })
          }
          className="group flex w-full items-center justify-center gap-2 rounded-full 
  bg-[#010080] py-3 text-[16px] font-semibold text-white cursor-pointer
  transition-all duration-300
  hover:scale-105 hover:shadow-lg hover:shadow-blue-900/20
  active:scale-95"
        >
          Purchase Packages
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-[#010080] transition-transform group-hover:rotate-45">
            <ArrowUpRight size={14} />
          </span>
        </button>
      </div>
    </div>
  );

  // =============================== CARD 3: Full Body Cleansing Program =====================================

  // =============================== Card 3: Desktop View =============================================

  const FullBodyCardDesktop = () => (
    <div className="rounded-2xl bg-white p-8 shadow-sm w-full mx-auto flex-shrink-0 lg:min-h-[1090px] flex flex-col">
      {/* Top Section - Header */}
      <div className="text-center mb-8">
        <h3 className="text-3xl lg:text-4xl font-semibold text-[#EE344E] mb-2">
          3. Full Body Cleansing Program
        </h3>
        <p className="text-lg text-[#1E1E1E]">
          Complete internal support for whole body balance.
        </p>
      </div>

      {/* Main Content - 2 Column Layout */}
      <div className="grid lg:grid-cols-2 gap-8 flex-1">
        {/* Left Column */}
        <div className="space-y-6">
          {/* What We Cover */}
          <div>
            <div className="rounded-xl bg-[#010080] px-6 py-5 text-white min-h-[350px]">
              <h4 className="text-xl text-center font-semibold mb-4">
                What We Cover in this?
              </h4>
              <div className="flex gap-3 items-center mb-3">
                <CheckCircle size={20} className="text-[#EE344E]" />
                <p className="text-lg font-semibold text-[#EE344E]">
                  Program 1 and 2 included, along with:
                </p>
              </div>
              <ul className="space-y-2 text-base pl-4 list-disc">
                <li className="leading-relaxed">
                  Deep cleansing for chronic concerns like thyroid, sugar, BP,
                  PCOD, joints, cholesterol
                </li>
                <li className="leading-relaxed">
                  Supports system level balance
                </li>
                <li className="leading-relaxed">Duration: 45 days</li>
              </ul>
            </div>
          </div>

          {/* Signs */}
          <div>
            <h4 className="text-xl text-center font-semibold mb-4">
              Multiple health issues at once often indicate{" "}
              <span className="underline decoration-[#010080]">
                system imbalance
              </span>
            </h4>
            <div className="space-y-3">
              <div className="flex items-center gap-3 rounded-lg border px-4 py-3 text-base text-[#000000] bg-[#0100800D]">
                <Battery size={18} className="text-[#010080] flex-shrink-0" />
                Digestive issues with fatigue
              </div>
              <div className="flex items-center gap-3 rounded-lg border px-4 py-3 text-base text-[#000000] bg-[#0100800D]">
                <ActivityIcon
                  size={18}
                  className="text-[#010080] flex-shrink-0"
                />
                Hormonal symptoms
              </div>
              <div className="flex items-center gap-3 rounded-lg border px-4 py-3 text-base text-[#000000] bg-[#0100800D]">
                <MoonIcon size={18} className="text-[#010080] flex-shrink-0" />
                Skin, mood, & sleep issues
              </div>
              <div className="flex items-center gap-3 rounded-lg border px-4 py-3 text-base text-[#000000] bg-[#0100800D]">
                <ZapIcon size={18} className="text-[#010080] flex-shrink-0" />
                Feeling drained without reason
              </div>
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Solution */}
          <div className="rounded-xl bg-[#EE344E1A] px-6 py-5 ">
            <div className="flex items-center justify-center gap-2 mb-4">
              <SparklesIcon
                size={24}
                className="bg-[#0100801A] rounded-full text-[#0B0B7B] p-1"
              />
              <p className="text-xl font-semibold text-[#0B0B7B]">
                Our Solution
              </p>
            </div>
            <p className="text-center text-base leading-relaxed">
              This program supports multiple cleansing organs together, helping
              restore overall{" "}
              <span className="font-semibold">internal coordination</span>.
            </p>
          </div>

          {/* Benefits & Audience Side by Side */}
          <div>
            {/* Benefits */}
            <div className="mb-5">
              <h4 className="text-xl text-center font-semibold mb-4">
                Key Benefits
              </h4>
              <div className="grid grid-cols-2 gap-3">
                <div className="flex flex-col items-center justify-center gap-2 rounded-xl bg-[#010080] px-3 py-4 text-center">
                  <HeartIcon
                    className="h-7 w-7 text-[#EE344E]"
                    strokeWidth={1.5}
                  />
                  <p className="text-sm text-[#FFFFFF]">
                    Supports whole body balance
                  </p>
                </div>
                <div className="flex flex-col items-center justify-center gap-2 rounded-xl bg-[#010080] px-3 py-4 text-center">
                  <DropletIcon
                    className="h-7 w-7 text-[#EE344E]"
                    strokeWidth={1.5}
                  />
                  <p className="text-sm text-[#FFFFFF]">
                    Helps regulate metabolism
                  </p>
                </div>
                <div className="flex flex-col items-center justify-center gap-2 rounded-xl bg-[#010080] px-3 py-4 text-center">
                  <ShieldCheck
                    className="h-7 w-7 text-[#EE344E]"
                    strokeWidth={1.5}
                  />
                  <p className="text-sm text-[#FFFFFF]">
                    Hormonal balance support
                  </p>
                </div>
                <div className="flex flex-col items-center justify-center gap-2 rounded-xl bg-[#010080] px-3 py-4 text-center">
                  <SparklesIcon
                    className="h-7 w-7 text-[#EE344E]"
                    strokeWidth={1.5}
                  />
                  <p className="text-sm text-[#FFFFFF]">
                    Improves overall vitality
                  </p>
                </div>
              </div>
            </div>

            {/* Audience */}
            <div>
              <h4 className="text-xl font-semibold mb-4">
                Who Should Do This?
              </h4>
              <div className="space-y-3">
                <div className="flex items-start gap-5 text-sm lg:text-[16px]">
                  <Layers size={16} className="mt-0.5 text-[#0B0B7B]" />
                  Multiple recurring health issues
                </div>
                <div className="flex items-start gap-5 text-sm lg:text-[16px]">
                  <Battery size={16} className="mt-0.5 text-[#0B0B7B]" />
                  Chronic tiredness
                </div>
                <div className="flex items-start gap-5 text-sm lg:text-[16px]">
                  <ActivityIcon size={16} className="mt-0.5 text-[#0B0B7B]" />
                  Hormonal or metabolic imbalance
                </div>
                <div className="flex items-start gap-5 text-sm lg:text-[16px]">
                  <RotateCcwIcon size={16} className="mt-0.5 text-[#0B0B7B]" />
                  Desire for a full internal reset
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Price & CTA Section - Bottom */}
      <div className="mt-auto pt-8 border-t border-gray-200">
        <div className="space-y-4 max-w-2xl mx-auto">
          <button className="w-full flex items-center justify-center gap-3 rounded-full border border-[#010080] px-8 py-3 text-2xl font-semibold">
            <span className="text-[#0B0B7B]">₹12,500</span>
            <span className="text-[#01008080] text-xl line-through">
              ₹20,000
            </span>
          </button>

          <button
            onClick={() =>
              handlePurchaseClick({
                id: 3,
                title: "Full Body Cleansing Program",
                price: 12500,
                originalPrice: 20000,
                image: pkg3,
              })
            }
            className="group flex w-full items-center justify-center gap-3 rounded-full 
  bg-[#010080] py-4 text-xl font-semibold text-white cursor-pointer
  transition-all duration-300
  hover:scale-105 hover:shadow-lg hover:shadow-blue-900/20
  active:scale-95"
          >
            Purchase Packages
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#010080] transition-transform group-hover:rotate-45">
              <ArrowUpRight size={18} />
            </span>
          </button>
        </div>
      </div>
    </div>
  );

  //====================================== Card 3: Mobile View ==============================================

  const FullBodyCardMobile = () => (
    <div className="rounded-2xl bg-white p-6 shadow-sm">
      <h3 className="text-center text-[28px] font-semibold text-[#EE344E]">
        3. Full Body Cleansing Program
      </h3>
      <p className="mt-1 text-center text-[14px] font-medium text-[#1E1E1E]">
        Complete internal support for whole body balance.
      </p>

      <h4 className="mt-4 text-[20px] text-center font-semibold">
        What We Cover in this?
      </h4>
      <div className="mt-2 rounded-xl bg-[#010080] px-4 py-3 text-white">
        <div className="flex gap-2 items-start mb-2">
          <CheckCircle size={18} className="text-[#EE344E] mt-1" />
          <p className="text-[16px] font-semibold text-[#EE344E]">
            Program 1 and 2 included, along with:
          </p>
        </div>
        <ul className="space-y-1 text-[14px] px-4 list-disc">
          <li>
            Deep cleansing for chronic concerns like thyroid, sugar, BP, PCOD,
            joints, cholesterol
          </li>
          <li>Supports system level balance</li>
          <li>Duration: 45 days</li>
        </ul>
      </div>

      <h4 className="mt-5 text-[20px] text-center font-semibold">
        Multiple health issues at once often indicate{" "}
        <span className="underline decoration-[#010080]">system imbalance</span>
      </h4>
      <div className="mt-4 space-y-2">
        <div className="flex items-center gap-2 rounded-lg border border-[#01008029] px-3 py-2 text-[14px] text-[#000000] bg-[#0100800D]">
          <Battery size={14} className="text-[#010080]" />
          Digestive issues with fatigue
        </div>
        <div className="flex items-center gap-2 rounded-lg border border-[#01008029] px-3 py-2 text-[14px] text-[#000000] bg-[#0100800D]">
          <ActivityIcon size={14} className="text-[#010080]" />
          Hormonal symptoms
        </div>
        <div className="flex items-center gap-2 rounded-lg border border-[#01008029] px-3 py-2 text-[14px] text-[#000000] bg-[#0100800D]">
          <MoonIcon size={14} className="text-[#010080]" />
          Skin, mood, & sleep issues
        </div>
        <div className="flex items-center gap-2 rounded-lg border border-[#01008029] px-3 py-2 text-[14px] text-[#000000] bg-[#0100800D]">
          <ZapIcon size={14} className="text-[#010080]" />
          Feeling drained without reason
        </div>
      </div>

      <div className="mt-4 rounded-xl bg-[#EE344E1A] px-3 py-3">
        <div className="flex items-center justify-center gap-1 mb-2">
          <SparklesIcon
            size={20}
            className="bg-[#0100801A] rounded-full text-[#0B0B7B]"
          />
          <p className="text-[20px] font-semibold text-[#0B0B7B]">
            Our Solution
          </p>
        </div>
        <p className="text-center text-[15px] mt-2">
          This program supports multiple cleansing organs together, helping
          restore overall{" "}
          <span className="font-semibold"> internal coordination.</span>
        </p>
      </div>

      <h4 className="mt-4 text-center text-[20px] font-semibold">
        Key Benefits
      </h4>
      <div className="mt-3 grid grid-cols-2 gap-3">
        <div className="flex flex-col items-center justify-center gap-2 rounded-xl bg-[#010080] px-3 py-6 text-center">
          <HeartIcon className="h-8 w-8 text-[#EE344E]" strokeWidth={1.5} />
          <p className="text-[14px] text-[#FFFFFF]">
            Supports whole body balance
          </p>
        </div>
        <div className="flex flex-col items-center justify-center gap-2 rounded-xl bg-[#010080] px-3 py-6 text-center">
          <DropletIcon className="h-8 w-8 text-[#EE344E]" strokeWidth={1.5} />
          <p className="text-[14px] text-[#FFFFFF]">
            Helps regulate metabolism
          </p>
        </div>
        <div className="flex flex-col items-center justify-center gap-2 rounded-xl bg-[#010080] px-3 py-6 text-center">
          <ShieldCheck className="h-8 w-8 text-[#EE344E]" strokeWidth={1.5} />
          <p className="text-[14px] text-[#FFFFFF]">Hormonal balance support</p>
        </div>
        <div className="flex flex-col items-center justify-center gap-2 rounded-xl bg-[#010080] px-3 py-6 text-center">
          <SparklesIcon className="h-8 w-8 text-[#EE344E]" strokeWidth={1.5} />
          <p className="text-[14px] text-[#FFFFFF]">
            Improves overall vitality
          </p>
        </div>
      </div>

      <h4 className="mt-6 mb-6 text-center text-[20px] font-semibold">
        Who Should Do This?
      </h4>
      <div className="mt-2 space-y-2">
        <div className="flex items-start gap-2 text-[16px]">
          <Layers size={16} className="mt-0.5 text-[#0B0B7B]" />
          Multiple recurring health issues
        </div>
        <div className="flex items-start gap-2 text-[16px]">
          <Battery size={16} className="mt-0.5 text-[#0B0B7B]" />
          Chronic tiredness
        </div>
        <div className="flex items-start gap-2 text-[16px]">
          <ActivityIcon size={16} className="mt-0.5 text-[#0B0B7B]" />
          Hormonal or metabolic imbalance
        </div>
        <div className="flex items-start gap-2 text-[16px]">
          <RotateCcwIcon size={16} className="mt-0.5 text-[#0B0B7B]" />
          Desire for a full internal reset
        </div>
      </div>

      <div className="mt-6 space-y-4">
        <button className="w-full flex items-center justify-center gap-2 rounded-full border border-[#010080] px-6 py-2 text-[20px] font-semibold">
          <span className="text-[#0B0B7B]">₹12,500</span>
          <span className="text-[#01008080] text-[16px] line-through">
            ₹20,000
          </span>
        </button>
        <button
          onClick={() =>
            handlePurchaseClick({
              id: 3,
              title: "Full Body Cleansing Program",
              price: 12500,
              originalPrice: 20000,
              image: pkg3,
            })
          }
          className="group flex w-full items-center justify-center gap-2 rounded-full 
  bg-[#010080] py-3 text-[16px] font-semibold text-white cursor-pointer
  transition-all duration-300
  hover:scale-105 hover:shadow-lg hover:shadow-blue-900/20
  active:scale-95"
        >
          Purchase Packages
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-[#010080] transition-transform group-hover:rotate-45">
            <ArrowUpRight size={14} />
          </span>
        </button>
      </div>
    </div>
  );

  // ========================== CARD 4: Certified Cleansing Therapist Program ==================================

  //=========================== Card 4: Desktop View =====================================

  const TherapistCardDesktop = () => (
    <div className="rounded-2xl bg-white p-8 shadow-sm w-full mx-auto flex-shrink-0 lg:min-h-[1090px] flex flex-col">
      {/* Top Section - Header */}
      <div className="text-center mb-8">
        <h3 className="text-3xl lg:text-4xl font-semibold text-[#EE344E] mb-2">
          4. Certified Cleansing Therapist Program
        </h3>
        <p className="text-lg text-[#1E1E1E]">
          Anyone can learn and start a career in cleansing therapy.
        </p>
      </div>

      {/* Main Content - 2 Column Layout */}
      <div className="grid lg:grid-cols-2 gap-8 flex-1">
        {/* Left Column */}
        <div className="space-y-6">
          {/* What We Cover */}
          <div>
            <div className="rounded-xl bg-[#010080] px-6 py-5 text-white min-h-[350px]">
              <h4 className="text-xl text-center font-semibold mb-4">
                What We Cover in this?
              </h4>
              <div className="flex gap-3 items-center mb-3">
                <CheckCircle size={20} className="text-[#EE344E]" />
                <p className="text-lg font-semibold text-[#EE344E]">
                  Program 1 ,2 and 3 included, along with:
                </p>
              </div>
              <ul className="space-y-2 text-base pl-4 list-disc">
                <li className="leading-relaxed">
                  Intestine, thyroid, lungs, heart and gynac cleansing
                </li>
                <li className="leading-relaxed">
                  Kidney stone, joint, skin, fertility support
                </li>
                <li className="leading-relaxed">
                  Weight management assistance Certification & Diploma Guidance
                </li>
                <li className="leading-relaxed">
                  Certification & Diploma Guidance
                </li>
                <li className="leading-relaxed">
                  Duration: 2 Months Learning with lifelong support
                </li>
              </ul>
            </div>
          </div>

          {/* Signs */}
          <div>
            <h4 className="text-xl text-center font-semibold mb-4">
              Challenges faced by{" "}
              <span className="underline decoration-[#010080]">
                healers & wellness practitioners
              </span>
            </h4>
            <div className="space-y-3">
              <div className="flex items-center gap-3 rounded-lg border border-[#01008029] px-4 py-3 text-base text-[#000000] bg-[#0100800D]">
                <BookOpen size={18} className="text-[#010080] flex-shrink-0" />
                Lack structured knowledge
              </div>
              <div className="flex items-center gap-3 rounded-lg border border-[#01008029] px-4 py-3 text-base text-[#000000] bg-[#0100800D]">
                <CircleQuestionMark
                  size={18}
                  className="text-[#010080] flex-shrink-0"
                />
                Feel unsure about protocols
              </div>
              <div className="flex items-center gap-3 rounded-lg border border-[#01008029] px-4 py-3 text-base text-[#000000] bg-[#0100800D]">
                <BadgeCheck
                  size={18}
                  className="text-[#010080] flex-shrink-0"
                />
                Want credibility and clarity
              </div>
              <div className="flex items-center gap-3 rounded-lg border border-[#01008029] px-4 py-3 text-base text-[#000000] bg-[#0100800D]">
                <Hand size={18} className="text-[#010080] flex-shrink-0" />
                Feeling drained without reason
              </div>
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Solution */}
          <div className="rounded-xl bg-[#EE344E1A] px-6 py-5 ">
            <div className="flex items-center justify-center gap-2 mb-4">
              <SparklesIcon
                size={24}
                className="bg-[#0100801A] rounded-full text-[#0B0B7B] p-1"
              />
              <p className="text-xl font-semibold text-[#0B0B7B]">
                Our Solution
              </p>
            </div>
            <p className="text-center text-base leading-relaxed">
              This program provides{" "}
              <span className="font-semibold">
                structured understanding, practical frameworks, and
                certification
              </span>{" "}
              to confidently support others through cleansing.
            </p>
          </div>

          {/* Benefits & Audience Side by Side */}
          <div>
            {/* Benefits */}
            <div className="mb-5">
              <h4 className="text-xl text-center font-semibold mb-4">
                Key Benefits
              </h4>
              <div className="grid grid-cols-2 gap-3">
                <div className="flex flex-col items-center justify-center gap-2 rounded-xl bg-[#010080] px-3 py-4 text-center">
                  <TaskDone02Icon
                    className="h-8 w-8 text-[#EE344E]"
                    strokeWidth={1.5}
                  />
                  <p className="text-sm text-[#FFFFFF]">
                    Clear cleansing protocols
                  </p>
                </div>
                <div className="flex flex-col items-center justify-center gap-2 rounded-xl bg-[#010080] px-3 py-4 text-center">
                  <Hand className="h-8 w-8 text-[#EE344E]" strokeWidth={1.5} />
                  <p className="text-sm text-[#FFFFFF]">Practical guidance</p>
                </div>
                <div className="flex flex-col items-center justify-center gap-2 rounded-xl bg-[#010080] px-3 py-4 text-center">
                  <AwardIcon
                    className="h-8 w-8 text-[#EE344E]"
                    strokeWidth={1.5}
                  />
                  <p className="text-sm text-[#FFFFFF]">
                    Professional certification
                  </p>
                </div>
                <div className="flex flex-col items-center justify-center gap-2 rounded-xl bg-[#010080] px-3 py-4 text-center">
                  <UserStar
                    className="h-8 w-8 text-[#EE344E]"
                    strokeWidth={1.5}
                  />
                  <p className="text-sm text-[#FFFFFF]">
                    Lifetime expert support
                  </p>
                </div>
              </div>
            </div>

            {/* Audience */}
            <div>
              <h4 className="text-xl font-semibold mb-4">
                Who Should Do This?
              </h4>
              <div className="space-y-3">
                <div className="flex items-start gap-5 text-sm lg:text-[16px]">
                  <Users2Icon size={16} className="mt-0.5 text-[#0B0B7B]" />
                  Healers and therapists
                </div>
                <div className="flex items-start gap-5 text-sm lg:text-[16px]">
                  <Briefcase size={16} className="mt-0.5 text-[#0B0B7B]" />
                  Wellness professionals
                </div>
                <div className="flex items-start gap-5 text-sm lg:text-[16px]">
                  <MessageCircle size={16} className="mt-0.5 text-[#0B0B7B]" />
                  Health coaches
                </div>
                <div className="flex items-start gap-5 text-sm lg:text-[16px]">
                  <UserCheck size={16} className="mt-0.5 text-[#0B0B7B]" />
                  Homemakers, youth, & jobseekers
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Price & CTA Section - Bottom */}
      <div className="mt-auto pt-8 border-t border-gray-200">
        <div className="space-y-4 max-w-2xl mx-auto">
          <button className="w-full flex items-center justify-center gap-3 rounded-full border border-[#010080] px-8 py-3 text-2xl font-semibold">
            <span className="text-[#0B0B7B]">₹22,500</span>
            <span className="text-[#01008080] text-xl line-through">
              ₹35,000
            </span>
          </button>

          <button
            onClick={() =>
              handlePurchaseClick({
                id: 4,
                title: "Certified Cleansing Therapist Program",
                price: 22500,
                originalPrice: 35000,
                image: pkg4,
              })
            }
            className="group flex w-full items-center justify-center gap-3 rounded-full 
  bg-[#010080] py-4 text-xl font-semibold text-white cursor-pointer
  transition-all duration-300
  hover:scale-105 hover:shadow-lg hover:shadow-blue-900/20
  active:scale-95"
          >
            Purchase Packages
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#010080] transition-transform group-hover:rotate-45">
              <ArrowUpRight size={18} />
            </span>
          </button>
        </div>
      </div>
    </div>
  );

  //=======================================Card 4: Mobile View =========================================

  const TherapistCardMobile = () => (
    <div className="rounded-2xl bg-white p-6 shadow-sm">
      <h3 className="text-center text-[28px] font-semibold text-[#EE344E]">
        4. Certified Cleansing Therapist Program
      </h3>
      <p className="mt-1 text-center text-[14px] font-medium text-[#1E1E1E]">
        Anyone can learn and start a career in cleansing therapy.
      </p>

      <h4 className="mt-4 text-[20px] text-center font-semibold">
        What We Cover in this?
      </h4>
      <div className="mt-2 rounded-xl bg-[#010080] px-4 py-3 text-white">
        <div className="flex gap-2 items-start mb-2">
          <CheckCircle size={20} className="text-[#EE344E] mt-1" />
          <p className="text-[16px] font-semibold text-[#EE344E]">
            Program 1 ,2 and 3 included, along with:
          </p>
        </div>
        <ul className="space-y-1 text-[14px] px-4 list-disc">
          <li>Intestine, thyroid, lungs, heart and gynac cleansing</li>
          <li>Kidney stone, joint, skin, fertility support</li>
          <li>Weight management assistance Certification & Diploma Guidance</li>
          <li>Certification & Diploma Guidance</li>
          <li>Duration: 2 Months Learning with lifelong support</li>
        </ul>
      </div>

      <h4 className="mt-5 text-[20px] text-center font-semibold">
        Challenges faced by{" "}
        <span className="underline decoration-[#010080]">
          healers & wellness practitioners
        </span>
      </h4>
      <div className="mt-4 space-y-2">
        <div className="flex items-center gap-2 rounded-lg border border-[#01008029] px-3 py-2 text-[14px] text-[#000000] bg-[#0100800D]">
          <BookOpen size={16} className="text-[#010080]" />
          Lack structured knowledge
        </div>
        <div className="flex items-center gap-2 rounded-lg border border-[#01008029] px-3 py-2 text-[14px] text-[#000000] bg-[#0100800D]">
          <CircleQuestionMark size={16} className="text-[#010080]" />
          Feel unsure about protocols
        </div>
        <div className="flex items-center gap-2 rounded-lg border border-[#01008029] px-3 py-2 text-[14px] text-[#000000] bg-[#0100800D]">
          <BadgeCheck size={16} className="text-[#010080]" />
          Want credibility and clarity
        </div>
        <div className="flex items-center gap-2 rounded-lg border border-[#01008029] px-3 py-2 text-[14px] text-[#000000] bg-[#0100800D]">
          <Hand size={16} className="text-[#010080]" />
          Feeling drained without reason
        </div>
      </div>

      <div className="mt-4 rounded-xl bg-[#EE344E1A] px-3 py-3">
        <div className="flex items-center justify-center gap-1 mb-2">
          <SparklesIcon
            size={20}
            className="bg-[#0100801A] rounded-full text-[#0B0B7B]"
          />
          <p className="text-[20px] font-semibold text-[#0B0B7B]">
            Our Solution
          </p>
        </div>
        <p className="text-center text-[15px] mt-2">
          This program provides{" "}
          <span className="font-semibold">
            structured understanding, practical frameworks,
          </span>{" "}
          and
          <span className="font-semibold"> certification</span> to confidently
          support others through cleansing.
        </p>
      </div>

      <h4 className="mt-4 text-center text-[20px] font-semibold">
        Key Benefits
      </h4>
      <div className="mt-3 grid grid-cols-2 gap-3">
        <div className="flex flex-col items-center justify-center gap-2 rounded-xl bg-[#010080] px-3 py-6 text-center">
          <TaskDone02Icon
            className="h-8 w-8 text-[#EE344E]"
            strokeWidth={1.5}
          />
          <p className="text-[14px] text-[#FFFFFF]">
            Clear cleansing protocols
          </p>
        </div>
        <div className="flex flex-col items-center justify-center gap-2 rounded-xl bg-[#010080] px-3 py-6 text-center">
          <Hand className="h-8 w-8 text-[#EE344E]" strokeWidth={1.5} />
          <p className="text-[14px] text-[#FFFFFF]">Practical guidance</p>
        </div>
        <div className="flex flex-col items-center justify-center gap-2 rounded-xl bg-[#010080] px-3 py-6 text-center">
          <AwardIcon className="h-8 w-8 text-[#EE344E]" strokeWidth={1.5} />
          <p className="text-[14px] text-[#FFFFFF]">
            Professional certification
          </p>
        </div>
        <div className="flex flex-col items-center justify-center gap-2 rounded-xl bg-[#010080] px-3 py-6 text-center">
          <UserStar className="h-8 w-8 text-[#EE344E]" strokeWidth={1.5} />
          <p className="text-[14px] text-[#FFFFFF]">Lifetime expert support</p>
        </div>
      </div>

      <h4 className="mt-6 text-center text-[20px] font-semibold">
        Who Should Do This?
      </h4>
      <div className="mt-2 space-y-2">
        <div className="flex items-start gap-2 text-[16px]">
          <Users2Icon size={16} className="mt-0.5 text-[#0B0B7B]" />
          Healers and therapists
        </div>
        <div className="flex items-start gap-2 text-[16px]">
          <Briefcase size={16} className="mt-0.5 text-[#0B0B7B]" />
          Wellness professionals
        </div>
        <div className="flex items-start gap-2 text-[16px]">
          <MessageCircle size={14} className="mt-0.5 text-[#0B0B7B]" />
          Health coaches
        </div>
        <div className="flex items-start gap-2 text-[16px]">
          <UserCheck size={16} className="mt-0.5 text-[#0B0B7B]" />
          Homemakers, youth, & jobseekers
        </div>
      </div>

      <div className="mt-6 space-y-4">
        <button className="w-full flex items-center justify-center gap-2 rounded-full border border-[#010080] px-6 py-2 text-[20px] font-semibold">
          <span className="text-[#0B0B7B]">₹22,500</span>
          <span className="text-[#01008080] text-[16px] line-through">
            ₹35,000
          </span>
        </button>
        <button
          onClick={() =>
            handlePurchaseClick({
              id: 4,
              title: "Certified Cleansing Therapist Program",
              price: 22500,
              originalPrice: 35000,
              image: pkg4,
            })
          }
          className="group flex w-full items-center justify-center gap-2 rounded-full 
  bg-[#010080] py-3 text-[16px] font-semibold text-white cursor-pointer
  transition-all duration-300
  hover:scale-105 hover:shadow-lg hover:shadow-blue-900/20
  active:scale-95"
        >
          Purchase Packages
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-[#010080] transition-transform group-hover:rotate-45">
            <ArrowUpRight size={14} />
          </span>
        </button>
      </div>
    </div>
  );

  // ================================= CARD 5: Bridal & Groom Cleansing Therapy ======================================

  //========================= Card 5: Desktop View ========================================

  const BridalCardDesktop = () => (
    <div className="rounded-2xl bg-white p-8 shadow-sm w-full mx-auto flex-shrink-0 lg:min-h-[1090px] flex flex-col">
      {/* Top Section - Header */}
      <div className="text-center mb-8">
        <h3 className="text-3xl lg:text-4xl font-semibold text-[#EE344E] mb-2">
          5. Bridal & Groom Cleansing Therapy
        </h3>
        <p className="text-lg text-[#1E1E1E]">
          Support your body shape naturally before your big day.
        </p>
      </div>

      {/* Main Content - 2 Column Layout */}
      <div className="grid lg:grid-cols-2 gap-8 flex-1">
        {/* Left Column */}
        <div className="space-y-6">
          {/* What We Cover */}
          <div>
            <div className="rounded-xl bg-[#010080] px-6 py-5 text-white min-h-[350px]">
              <h4 className="text-xl text-center font-semibold mb-4">
                What We Cover in this?
              </h4>
              <div className="flex gap-3 items-center mb-3">
                <CheckCircle size={20} className="text-[#EE344E]" />
                <p className="text-lg font-semibold text-[#EE344E]">
                  Customized Goal Based Pegram Design with Ashish Sir
                </p>
              </div>
              <ul className="space-y-2 text-base pl-4 list-disc">
                <li className="leading-relaxed">Heal from the inside out</li>
                <li className="leading-relaxed">
                  Based on health & beauty goals
                </li>
                <li className="leading-relaxed">
                  Focused on real internal transformation
                </li>
                <li className="leading-relaxed">Duration: 3 Months</li>
              </ul>
            </div>
          </div>

          {/* Signs */}
          <div>
            <h4 className="text-xl text-center font-semibold mb-4">
              Before important life events, common concerns include
            </h4>
            <div className="space-y-3">
              <div className="flex items-center gap-3 rounded-lg border px-4 py-3 text-base text-[#000000] bg-[#0100800D]">
                <Info size={18} className="text-[#010080] flex-shrink-0" />
                Skin dullness or breakouts
              </div>
              <div className="flex items-center gap-3 rounded-lg border px-4 py-3 text-base text-[#000000] bg-[#0100800D]">
                <ActivityIcon
                  size={18}
                  className="text-[#010080] flex-shrink-0"
                />
                Digestive imbalance
              </div>
              <div className="flex items-center gap-3 rounded-lg border px-4 py-3 text-base text-[#000000] bg-[#0100800D]">
                <TrendingUpDownIcon
                  size={18}
                  className="text-[#010080] flex-shrink-0"
                />
                Hormonal fluctuations
              </div>
              <div className="flex items-center gap-3 rounded-lg border px-4 py-3 text-base text-[#000000] bg-[#0100800D]">
                <ZapIcon size={18} className="text-[#010080] flex-shrink-0" />
                Low energy and stress buildup
              </div>
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Solution */}
          <div className="rounded-xl bg-[#EE344E1A] px-6 py-5 ">
            <div className="flex items-center justify-center gap-2 mb-4">
              <SparklesIcon
                size={24}
                className="bg-[#0100801A] rounded-full text-[#0B0B7B] p-1"
              />
              <p className="text-xl font-semibold text-[#0B0B7B]">
                Our Solution
              </p>
            </div>
            <p className="text-center text-base leading-relaxed">
              This 3-month program supports internal cleansing alongside skin
              and digestive health to enhance{" "}
              <span className="font-semibold">natural glow and balance</span>.
            </p>
          </div>

          {/* Benefits & Audience Side by Side */}
          <div>
            {/* Benefits */}
            <div className="mb-5">
              <h4 className="text-xl text-center font-semibold mb-4">
                Key Benefits
              </h4>
              <div className="grid grid-cols-2 gap-3">
                <div className="flex flex-col items-center justify-center gap-2 rounded-xl bg-[#010080] px-3 py-4 text-center">
                  <ClipboardCheckIcon
                    className="h-7 w-7 text-[#EE344E]"
                    strokeWidth={1.5}
                  />
                  <p className="text-sm text-[#FFFFFF]">Improves digestion</p>
                </div>
                <div className="flex flex-col items-center justify-center gap-2 rounded-xl bg-[#010080] px-3 py-4 text-center">
                  <DropletIcon
                    className="h-7 w-7 text-[#EE344E]"
                    strokeWidth={1.5}
                  />
                  <p className="text-sm text-[#FFFFFF]">
                    Supports skin clarity
                  </p>
                </div>
                <div className="flex flex-col items-center justify-center gap-2 rounded-xl bg-[#010080] px-3 py-4 text-center">
                  <ShieldCheck
                    className="h-7 w-7 text-[#EE344E]"
                    strokeWidth={1.5}
                  />
                  <p className="text-sm text-[#FFFFFF]">
                    Encourages hormonal stability
                  </p>
                </div>
                <div className="flex flex-col items-center justify-center gap-2 rounded-xl bg-[#010080] px-3 py-4 text-center">
                  <SparklesIcon
                    className="h-7 w-7 text-[#EE344E]"
                    strokeWidth={1.5}
                  />
                  <p className="text-sm text-[#FFFFFF]">
                    Enhances overall vitality
                  </p>
                </div>
              </div>
            </div>

            {/* Audience */}
            <div>
              <h4 className="text-xl font-semibold mb-4">
                Who Should Do This?
              </h4>
              <div className="space-y-3">
                <div className="flex items-start gap-5 text-sm lg:text-[16px]">
                  <Users2Icon size={16} className="mt-0.5 text-[#0B0B7B]" />
                  Brides and grooms
                </div>
                <div className="flex items-start gap-5 text-sm lg:text-[16px]">
                  <Calendar size={16} className="mt-0.5 text-[#0B0B7B]" />
                  Pre-event preparation
                </div>
                <div className="flex items-start gap-5 text-sm lg:text-[16px]">
                  <SparklesIcon size={16} className="mt-0.5 text-[#0B0B7B]" />
                  Those wanting visible glow
                </div>
                <div className="flex items-start gap-5 text-sm lg:text-[16px]">
                  <Clock size={16} className="mt-0.5 text-[#0B0B7B]" />
                  Structured three month cleansing
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Price & CTA Section - Bottom */}
      <div className="mt-auto pt-8 border-t border-gray-200">
        <div className="space-y-4 max-w-2xl mx-auto">
          <button className="w-full flex items-center justify-center gap-3 rounded-full border border-[#010080] px-8 py-3 text-2xl font-semibold">
            <span className="text-[#0B0B7B]">₹30,000</span>
            <span className="text-[#01008080] text-xl line-through">
              ₹50,000
            </span>
          </button>

          <button
            onClick={() =>
              handlePurchaseClick({
                id: 5,
                title: "Bridal & Groom Cleansing Therapy",
                price: 30000,
                originalPrice: 50000,
                image: pkg5,
              })
            }
            className="group flex w-full items-center justify-center gap-3 rounded-full 
            bg-[#010080] py-4 text-xl font-semibold text-white cursor-pointer
              transition-all duration-300
              hover:scale-105 hover:shadow-lg hover:shadow-blue-900/20
              active:scale-95"
          >
            Purchase Packages
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#010080] transition-transform group-hover:rotate-45">
              <ArrowUpRight size={18} />
            </span>
          </button>
        </div>
      </div>
    </div>
  );

  //==================================== Card 5: Mobile View ================================================

  const BridalCardMobile = () => (
    <div className="rounded-2xl bg-white p-6 shadow-sm">
      <h3 className="text-center text-[28px] font-semibold text-[#EE344E]">
        5. Bridal & Groom Cleansing Therapy
      </h3>
      <p className="mt-1 text-center text-[14px] font-medium text-[#1E1E1E]">
        Support your body shape naturally before your big day.
      </p>

      <h4 className="mt-4 text-[20px] text-center font-semibold">
        What We Cover in this?
      </h4>
      <div className="mt-2 rounded-xl bg-[#010080] px-4 py-3 text-white">
        <div className="flex gap-2 items-starts mb-2">
          <CheckCircle size={20} className="text-[#EE344E] mt-1" />
          <p className="text-[16px] font-semibold text-[#EE344E]">
            Customized Goal Based Pegram Design with Ashish Sir
          </p>
        </div>
        <ul className="space-y-1 text-[14px] px-4 list-disc">
          <li>Heal from the inside out</li>
          <li>Based on health & beauty goals</li>
          <li>Focused on real internal transformation</li>
          <li>Duration: 3 Months</li>
        </ul>
      </div>

      <h4 className="mt-5 text-[20px] text-center font-semibold">
        Before important life events, common concerns include
      </h4>
      <div className="mt-2 space-y-2">
        <div className="flex items-center gap-2 rounded-lg border border-[#01008029] px-3 py-2 text-[15px] text-[#000000] bg-[#0100800D]">
          <Info size={16} className="text-[#010080]" />
          Skin dullness or breakouts
        </div>
        <div className="flex items-center gap-2 rounded-lg border border-[#01008029] px-3 py-2 text-[15px] text-[#000000] bg-[#0100800D]">
          <ActivityIcon size={16} className="text-[#010080]" />
          Digestive imbalance
        </div>
        <div className="flex items-center gap-2 rounded-lg border border-[#01008029] px-3 py-2 text-[15px] text-[#000000] bg-[#0100800D]">
          <TrendingUpDownIcon size={16} className="text-[#010080]" />
          Hormonal fluctuations
        </div>
        <div className="flex items-center gap-2 rounded-lg border border-[#01008029] px-3 py-2 text-[15px] text-[#000000] bg-[#0100800D]">
          <ZapIcon size={16} className="text-[#010080]" />
          Low energy and stress buildup
        </div>
      </div>

      <div className="mt-4 rounded-xl bg-[#EE344E1A] px-3 py-3">
        <div className="flex items-center justify-center gap-1 mb-2">
          <SparklesIcon
            size={20}
            className="bg-[#0100801A] rounded-full text-[#0B0B7B]"
          />
          <p className="text-[20px] font-semibold text-[#0B0B7B]">
            Our Solution
          </p>
        </div>
        <p className="text-center text-[15px] mt-2">
          This 3-month program supports internal cleansing alongside skin and
          digestive health to enhance{" "}
          <span className="font-semibold">natural glow</span> and{" "}
          <span className="font-semibold">balance.</span>
        </p>
      </div>

      <h4 className="mt-4 text-center text-[20px] font-semibold">
        Key Benefits
      </h4>
      <div className="mt-3 grid grid-cols-2 gap-3">
        <div className="flex flex-col items-center justify-center gap-2 rounded-xl bg-[#010080] px-3 py-6 text-center">
          <DigestionIcon className="h-8 w-8 text-[#EE344E]" strokeWidth={1.5} />
          <p className="text-[14px] text-[#FFFFFF]">Improves digestion</p>
        </div>
        <div className="flex flex-col items-center justify-center gap-2 rounded-xl bg-[#010080] px-3 py-6 text-center">
          <DropletIcon className="h-8 w-8 text-[#EE344E]" strokeWidth={1.5} />
          <p className="text-[14px] text-[#FFFFFF]">Supports skin clarity</p>
        </div>
        <div className="flex flex-col items-center justify-center gap-2 rounded-xl bg-[#010080] px-3 py-6 text-center">
          <ShieldCheck className="h-8 w-8 text-[#EE344E]" strokeWidth={1.5} />
          <p className="text-[14px] text-[#FFFFFF]">
            Encourages hormonal stability
          </p>
        </div>
        <div className="flex flex-col items-center justify-center gap-2 rounded-xl bg-[#010080] px-3 py-6 text-center">
          <SparklesIcon className="h-8 w-8 text-[#EE344E]" strokeWidth={1.5} />
          <p className="text-[14px] text-[#FFFFFF]">
            Enhances overall vitality
          </p>
        </div>
      </div>

      <h4 className="mt-6 mb-6 text-center text-[20px] font-semibold">
        Who Should Do This?
      </h4>
      <div className="mt-2 space-y-2">
        <div className="flex items-start gap-2 text-[16px]">
          <Users2Icon size={16} className="mt-0.5 text-[#0B0B7B]" />
          Brides and grooms
        </div>
        <div className="flex items-start gap-2 text-[16px]">
          <Calendar size={16} className="mt-0.5 text-[#0B0B7B]" />
          Pre-event preparation
        </div>
        <div className="flex items-start gap-2 text-[16px]">
          <SparklesIcon size={16} className="mt-0.5 text-[#0B0B7B]" />
          Those wanting visible glow
        </div>
        <div className="flex items-start gap-2 text-[16px]">
          <Clock size={16} className="mt-0.5 text-[#0B0B7B]" />
          Structured three month cleansing
        </div>
      </div>

      <div className="mt-6 space-y-4">
        <button className="w-full flex items-center justify-center gap-2 rounded-full border border-[#010080] px-6 py-2 text-[20px] font-semibold">
          <span className="text-[#0B0B7B]">₹30,000</span>
          <span className="text-[#01008080] text-[16px] line-through">
            ₹50,000
          </span>
        </button>
        <button
          onClick={() =>
            handlePurchaseClick({
              id: 5,
              title: " Bridal & Groom Cleansing Therapy",
              price: 30000,
              originalPrice: 50000,
              image: pkg5,
            })
          }
          className="group flex w-full items-center justify-center gap-2 rounded-full 
  bg-[#010080] py-3 text-[16px] font-semibold text-white cursor-pointer
  transition-all duration-300
  hover:scale-105 hover:shadow-lg hover:shadow-blue-900/20
  active:scale-95"
        >
          Purchase Packages
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-[#010080] transition-transform group-hover:rotate-45">
            <ArrowUpRight size={14} />
          </span>
        </button>
      </div>
    </div>
  );

  //============================================ Main Return ====================================================

  return (
    <section className="bg-[#F7F7FB] w-full py-6 md:py-8 lg:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ">
        {/* Section Pill */}
        <div className="flex justify-center mb-6">
          <span className="rounded-full bg-[#E9E7F2] px-6 py-2 text-sm md:text-lg lg:text-2xl font-medium text-[#0B0B7B]">
            Explore Packages
          </span>
        </div>

        {/* Mobile View - Vertical Stacking */}
        <div className="lg:hidden space-y-8">
          <LiverDetoxCardMobile />
          <MasterCleansingCardMobile />
          <FullBodyCardMobile />
          <TherapistCardMobile />
          <BridalCardMobile />
        </div>

        {/* Desktop/Tablet View - Horizontal Scroll Container */}
        <div className="hidden lg:block">
          <div className="relative">
            {/* Horizontal Scroll Container - ONLY ONE REF HERE */}
            <div
              ref={scrollContainerRef}
              className="flex gap-8 overflow-x-auto scrollbar-hide py-4 snap-x snap-mandatory"
              style={{
                scrollbarWidth: "none",
                msOverflowStyle: "none",
              }}
            >
              {/* Cards directly as children - NO nested container */}
              <div className="w-full flex-shrink-0 snap-center">
                <LiverDetoxCardDesktop />
              </div>
              <div className="w-full flex-shrink-0 snap-center">
                <MasterCleansingCardDesktop />
              </div>
              <div className="w-full flex-shrink-0 snap-center">
                <FullBodyCardDesktop />
              </div>
              <div className="w-full flex-shrink-0 snap-center">
                <TherapistCardDesktop />
              </div>
              <div className="w-full flex-shrink-0 snap-center">
                <BridalCardDesktop />
              </div>
            </div>

            {/* Custom scrollbar indicator */}
            <div className="mt-8">
              <div className="flex justify-center items-center gap-2">
                {[0, 1, 2, 3, 4].map((index) => (
                  <button
                    key={index}
                    onClick={() => scrollToPackage(index)}
                    className={`w-3 h-3 rounded-full transition-all duration-300 ${
                      index === activeIndex
                        ? "bg-[#010080] scale-125"
                        : "bg-gray-300 hover:bg-gray-400"
                    }`}
                    aria-label={`Go to package ${index + 1}`}
                  />
                ))}
              </div>
              <div className="text-center mt-3 text-gray-600 font-medium">
                Package {activeIndex + 1} of 5
              </div>
            </div>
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
          onClose={handleLeadFormClose}
          selectedPackage={selectedPackage}
        />
      )}
    </section>
  );
};

export default ExplorePackages;
