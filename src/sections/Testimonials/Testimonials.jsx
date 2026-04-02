import { useEffect, useState } from "react";
import { Star, Quote } from "lucide-react";

const Testimonials = ({ storyRef }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  // For mobile: separate carousels as original
  const [row1, setRow1] = useState(0);
  const [row2, setRow2] = useState(3);

  // Handle responsive behavior
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);

    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Testimonial data
  const testimonials = [
    {
      id: 1,
      videoId: "xa_KUdtQhPk",
      stars: 5,
      content:
        "Participants sharing their real experiences of how much weight they lost within a single day of natural detoxing and cleansing.",
      quotePosition: "left",
    },
    {
      id: 2,
      videoId: "dOJTRxTQ50U",
      stars: 5,
      content:
        "I haven't seen this kind of a program anywhere before. It truly felt like a once in a lifetime experience for me.",
      quotePosition: "left",
    },
    {
      id: 3,
      videoId: "5mH-s5-GHbE",
      stars: 5,
      content:
        "Feeling light, rejuvenated, and happy with a deep sense of freshness, balance, and renewed energy throughout the body.",
      quotePosition: "left",
    },
    {
      id: 4,
      videoId: "yxgwLZfwFUE",
      stars: 5,
      content:
        "I lost 4+ kg and felt a positive change in my body. I will definitely recommend this experience to everyone who wants to feel lighter & healthier.",
      quotePosition: "left",
    },
    {
      id: 5,
      videoId: "LZn0uTi4_ys",
      stars: 5,
      content:
        "The program was scientific and useful. Without any side effects, I lost 7+ kgs. It was highly effective and natural.",
      quotePosition: "right",
    },
    {
      id: 6,
      videoId: "T3J1xHOObIw",
      stars: 5,
      content:
        "I came down to 79 kgs from 83kgs. I found it wonderful and feel a lot of satisfaction. I will personally help in arranging another camp.",
      quotePosition: "right",
    },
    {
      id: 7,
      videoId: "EL3evbgi28c",
      stars: 5,
      content:
        "This was my 1st parasite cleansing session. I found a lot of difference. My knees didn't bend earlier, the stiffness is released now and I'm very happy.",
      quotePosition: "right",
    },
    {
      id: 8,
      videoId: "XQTLnbpdGXs",
      stars: 5,
      content:
        "I feel very light and free in my body. Lost 3 kilograms and experienced a wonderful sense of ease and movement.",
      quotePosition: "right",
    },
  ];

  // Mobile effects
  useEffect(() => {
    if (!isMobile || isPaused) return;

    const id = setInterval(() => {
      setRow1((prev) => (prev + 1) % 4);
    }, 3500);
    return () => clearInterval(id);
  }, [isMobile, isPaused]);

  useEffect(() => {
    if (!isMobile || isPaused) return;

    const id = setInterval(() => {
      setRow2((prev) => (prev - 1 + 4) % 4);
    }, 4000);
    return () => clearInterval(id);
  }, [isMobile, isPaused]);

  // Tablet/Desktop carousel settings
  const cardsPerView = 2;
  const totalSlides = Math.ceil(testimonials.length / cardsPerView);

  // Tablet/Desktop auto-slide
  useEffect(() => {
    if (isMobile || isPaused) return;

    const id = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % totalSlides);
    }, 3500);
    return () => clearInterval(id);
  }, [isMobile, totalSlides, isPaused]);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % totalSlides);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const renderStars = (count) => {
    return Array.from({ length: count }).map((_, i) => (
      <Star key={i} size={23} fill="currentColor" />
    ));
  };

  useEffect(() => {
    const initPlayers = () => {
      if (!window.YT || !window.YT.Player) return;

      testimonials.forEach((t) => {
        const playerId = `yt-player-${t.id}`;
        const el = document.getElementById(playerId);

        if (!el || el.dataset.ytInitialized) return;

        new window.YT.Player(playerId, {
          events: {
            onStateChange: (event) => {
              if (event.data === window.YT.PlayerState.PLAYING) {
                setIsPaused(true);
              }

              if (
                event.data === window.YT.PlayerState.PAUSED ||
                event.data === window.YT.PlayerState.ENDED
              ) {
                setIsPaused(false);
              }
            },
          },
        });

        el.dataset.ytInitialized = "true";
      });
    };

    const loadScript = () => {
      if (window.YT && window.YT.Player) {
        initPlayers();
        return;
      }

      const existingScript = document.querySelector(
        'script[src="https://www.youtube.com/iframe_api"]',
      );

      if (!existingScript) {
        const script = document.createElement("script");
        script.src = "https://www.youtube.com/iframe_api";
        document.body.appendChild(script);
      }

      window.onYouTubeIframeAPIReady = initPlayers;
    };

    loadScript();

    const observer = new MutationObserver(initPlayers);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => observer.disconnect();
  }, []);

  // Render a testimonial card
  const renderCard = (testimonial) => (
    <div
      className="relative rounded-2xl bg-[#0100801A] p-4"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={() => setIsPaused(true)}
    >
      <iframe
        id={`yt-player-${testimonial.id}`}
        className="h-48 w-full rounded-xl"
        src={`https://www.youtube.com/embed/${testimonial.videoId}?enablejsapi=1&origin=${window.location.origin}`}
        title={`Testimonial ${testimonial.id}`}
      />
      <div className="mt-3 flex justify-center gap-1 text-yellow-400">
        {renderStars(testimonial.stars)}
      </div>
      <p className="mt-3 text-justify font-medium text-[16px] text-[#000000] min-h-28">
        {testimonial.content}
      </p>
    </div>
  );

  // Mobile View
  if (isMobile) {
    return (
      <section ref={storyRef} className="w-full bg-[#F7F7FB] py-4">
        <div className="mx-auto w-full px-3">
          <div className="flex justify-center">
            <span className="rounded-full bg-[#0100801A] px-5 py-1 text-[14px] font-medium text-[#010080]">
              Testimonials
            </span>
          </div>

          <h2 className="mt-4 text-center text-[18px] font-medium leading-snug">
            Hear Attendees of Our Past Liver Detox and Cleansing Camps
          </h2>

          {/* Row 1 */}
          <div className="mt-6 overflow-hidden">
            <div
              className="flex w-[400%] transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${row1 * 25}%)` }}
            >
              {testimonials.slice(0, 4).map((testimonial) => (
                <div key={testimonial.id} className="w-1/4 px-2">
                  {renderCard(testimonial)}
                </div>
              ))}
            </div>
          </div>

          {/* Row 2 */}
          <div className="mt-10 overflow-hidden">
            <div
              className="flex w-[400%] transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${row2 * 25}%)` }}
            >
              {testimonials.slice(4, 8).map((testimonial) => (
                <div key={testimonial.id} className="w-1/4 px-2">
                  {renderCard(testimonial)}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  // Tablet & Desktop View
  return (
    <section
      ref={storyRef}
      className="w-full bg-[#F7F7FB] py-8 md:py-10 lg:py-12"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex justify-center">
          <span className="rounded-full bg-[#0100801A] px-5 py-1.5 text-[14px] md:text-[16px] lg:text-[20px] font-medium text-[#010080]">
            Testimonials
          </span>
        </div>

        <h2 className="mt-4 text-center text-[18px] md:text-[20px] lg:text-[22px] font-medium leading-snug">
          Hear Attendees of Our Past Liver Detox and Cleansing Camps
        </h2>

        <div className="relative mt-8 md:mt-10">
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {Array.from({ length: totalSlides }).map((_, slideIndex) => {
                const startIdx = slideIndex * cardsPerView;
                const endIdx = startIdx + cardsPerView;
                const slideTestimonials = testimonials.slice(startIdx, endIdx);

                return (
                  <div
                    key={slideIndex}
                    className="flex w-full min-w-full gap-4 px-2"
                  >
                    {slideTestimonials.map((testimonial) => (
                      <div key={testimonial.id} className="w-1/2">
                        <div
                          className="relative h-full rounded-2xl bg-[#0100801A] shadow-sm"
                          onMouseEnter={() => setIsPaused(true)}
                          onMouseLeave={() => setIsPaused(false)}
                          onTouchStart={() => setIsPaused(true)}
                          onTouchEnd={() => setIsPaused(false)}
                        >
                          <div className="pt-4 px-4 md:pt-3 md:px-3 py-6">
                            <div className="mt-3">
                              <iframe
                                id={`yt-player-${testimonial.id}`}
                                className="h-48 md:h-60 w-[90%] mx-auto rounded-xl"
                                src={`https://www.youtube.com/embed/${testimonial.videoId}?enablejsapi=1&origin=${window.location.origin}`}
                                title={`Testimonial ${testimonial.id}`}
                              />
                            </div>
                            <div className="mt-3 flex justify-center gap-1 text-yellow-400">
                              {renderStars(testimonial.stars)}
                            </div>
                            <p className="mt-3 font-medium text-[15px] md:text-[16px] text-[#000000] text-justify">
                              {testimonial.content}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Dots Indicator */}
          <div className="mt-6 flex justify-center gap-2">
            {Array.from({ length: totalSlides }).map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`h-2 rounded-full transition-all ${
                  index === currentIndex
                    ? "w-6 bg-[#010080]"
                    : "w-2 bg-gray-300"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
