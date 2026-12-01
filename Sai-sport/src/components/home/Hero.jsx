import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade } from "swiper/modules";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import gsap from "gsap";

import { heroSlides } from "../../data/heroSlides";

import "swiper/css";
import "swiper/css/effect-fade";

const AUTOPLAY_DELAY = 7000;

const Hero = () => {
  const swiperRef = useRef(null);
  const progressRefs = useRef([]);
  const slideTimelineRef = useRef(null);
  const zoomTweenRef = useRef(null);

  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : false
  );
  const [activeIndex, setActiveIndex] = useState(0);

  const prefersReducedMotionRef = useRef(prefersReducedMotion);
  useEffect(() => {
    prefersReducedMotionRef.current = prefersReducedMotion;
  }, [prefersReducedMotion]);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handleChange = (event) => {
      setPrefersReducedMotion(event.matches);
      if (event.matches) {
        swiperRef.current?.autoplay?.stop();
      }
    };

    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  const resetProgressBars = useCallback((nextIndex, instantFill = false) => {
    progressRefs.current.forEach((bar, idx) => {
      if (!bar) return;
      bar.style.transform =
        instantFill && idx === nextIndex ? "scaleX(1)" : "scaleX(0)";
    });
  }, []);

  const cleanupAnimations = useCallback(() => {
    if (slideTimelineRef.current) {
      slideTimelineRef.current.kill();
      slideTimelineRef.current = null;
    }
    if (zoomTweenRef.current) {
      zoomTweenRef.current.kill();
      zoomTweenRef.current = null;
    }
  }, []);

  const animateSlide = useCallback(
    (swiper) => {
      const activeSlide = swiper?.slides?.[swiper.activeIndex];
      if (!activeSlide) return;

      const bgImage = activeSlide.querySelector(".hero-bg-img");
      const categoryEl = activeSlide.querySelector(".hero-category-reveal");
      const chars = activeSlide.querySelectorAll(".hero-char");
      const descEl = activeSlide.querySelector(".hero-desc-reveal");
      const ctaEl = activeSlide.querySelector(".hero-cta-reveal");

      cleanupAnimations();

      const targets = [bgImage, categoryEl, ...chars, descEl, ctaEl].filter(
        Boolean
      );
      gsap.killTweensOf(targets);

      if (prefersReducedMotionRef.current) {
        if (bgImage) gsap.set(bgImage, { scale: 1 });
        gsap.set([categoryEl, ...chars, descEl, ctaEl].filter(Boolean), {
          y: 0,
          yPercent: 0,
          opacity: 1,
        });
        return;
      }

      if (bgImage) {
        zoomTweenRef.current = gsap.fromTo(
          bgImage,
          { scale: 1 },
          {
            scale: 1.06,
            duration: 7.5,
            ease: "none",
          }
        );
      }

      const tl = gsap.timeline();
      slideTimelineRef.current = tl;

      if (categoryEl) {
        tl.fromTo(
          categoryEl,
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.55, ease: "power3.out" },
          0
        );
      }

      if (chars.length > 0) {
        tl.fromTo(
          chars,
          { yPercent: 110, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.7,
            stagger: 0.045,
            ease: "power3.out",
          },
          0.12
        );
      }

      if (descEl) {
        tl.fromTo(
          descEl,
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.65, ease: "power3.out" },
          0.55
        );
      }

      if (ctaEl) {
        tl.fromTo(
          ctaEl,
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.65, ease: "power3.out" },
          0.7
        );
      }
    },
    [cleanupAnimations]
  );

  useEffect(() => {
    return () => {
      cleanupAnimations();
    };
  }, [cleanupAnimations]);

  const handleAutoplayTimeLeft = (swiper, _time, progress) => {
    if (prefersReducedMotionRef.current) return;
    const bar = progressRefs.current[swiper.realIndex];
    if (!bar) return;
    const elapsed = Math.min(1, Math.max(0, 1 - progress));
    bar.style.transform = `scaleX(${elapsed})`;
  };

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Sai Sports India Featured Campaigns"
      className="relative w-full overflow-hidden bg-[#111111] text-white"
    >
      <Swiper
        modules={[Autoplay, EffectFade]}
        effect="fade"
        fadeEffect={{ crossFade: true }}
        loop={true}
        speed={prefersReducedMotion ? 0 : 1000}
        autoplay={
          prefersReducedMotion
            ? false
            : {
                delay: AUTOPLAY_DELAY,
                disableOnInteraction: false,
                pauseOnMouseEnter: true,
              }
        }
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
          resetProgressBars(swiper.realIndex, prefersReducedMotion);
          animateSlide(swiper);
        }}
        onSlideChange={(swiper) => {
          setActiveIndex(swiper.realIndex);
          resetProgressBars(swiper.realIndex, prefersReducedMotion);
          animateSlide(swiper);
        }}
        onAutoplayTimeLeft={handleAutoplayTimeLeft}
        className="w-full"
      >
        {heroSlides.map((slide, index) => {
          const fullHeading = slide.headingLines.join(" ");

          return (
            <SwiperSlide key={slide.id}>
              <div className="relative w-full h-[85svh] min-h-[560px] lg:h-[90vh] lg:min-h-[640px] max-h-[960px]">
                {/* Full-Width Campaign Background Image */}
                <img
                  src={slide.image.src}
                  alt={slide.image.alt}
                  width={slide.image.width}
                  height={slide.image.height}
                  loading={index === 0 ? "eager" : "lazy"}
                  fetchPriority={index === 0 ? "high" : "auto"}
                  decoding={index === 0 ? "sync" : "async"}
                  style={{ objectPosition: slide.image.objectPosition }}
                  className="hero-bg-img absolute inset-0 w-full h-full object-cover will-change-transform"
                />

                {/* Subtle Left-to-Right Dark Gradient Overlay */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-linear-to-r from-[#08111D]/65 via-[#08111D]/28 to-transparent"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-36 bg-linear-to-t from-black/50 to-transparent"
                />

                {/* Hero Content Overlay */}
                <div className="relative z-10 h-full w-full px-[6%] pt-[85px] pb-24 md:pb-28 flex items-center">
                  <div className="max-w-[880px]">
                    {/* Category Label */}
                    <div className="overflow-hidden mb-5 md:mb-6">
                      <div className="hero-category-reveal flex items-center gap-3.5">
                        <span className="text-xs md:text-sm font-bold tracking-[0.22em] text-[#38834B] tabular-nums">
                          {slide.number}
                        </span>
                        <span
                          aria-hidden="true"
                          className="w-9 h-[2px] bg-[#38834B]"
                        />
                        <span className="text-[11px] md:text-xs font-semibold tracking-[0.26em] uppercase text-white/90">
                          {slide.category}
                        </span>
                      </div>
                    </div>

                    {/* Oversized Character-Animated Heading */}
                    <h1
                      aria-label={fullHeading}
                      className="font-heading font-extrabold uppercase text-white text-[40px] sm:text-[56px] md:text-[68px] lg:text-[78px] xl:text-[86px] leading-[0.98] tracking-[-0.025em]"
                    >
                      {slide.headingLines.map((line, lineIdx) => {
                        const words = line.split(" ");
                        return (
                          <span
                            key={lineIdx}
                            aria-hidden="true"
                            className="block"
                          >
                            {words.map((word, wordIdx) => (
                              <span
                                key={wordIdx}
                                className={`inline-block whitespace-nowrap ${
                                  wordIdx < words.length - 1
                                    ? "mr-[0.26em]"
                                    : ""
                                }`}
                              >
                                {Array.from(word).map((char, charIdx) => (
                                  <span
                                    key={charIdx}
                                    className="inline-block overflow-hidden align-bottom"
                                  >
                                    <span className="hero-char inline-block will-change-transform">
                                      {char}
                                    </span>
                                  </span>
                                ))}
                              </span>
                            ))}
                          </span>
                        );
                      })}
                    </h1>

                    {/* Campaign Description */}
                    <div className="overflow-hidden mt-5 md:mt-6">
                      <p className="hero-desc-reveal text-white/85 text-sm sm:text-base md:text-lg leading-relaxed max-w-[46ch]">
                        {slide.description}
                      </p>
                    </div>

                    {/* CTA Button */}
                    <div className="overflow-hidden mt-7 md:mt-9">
                      <Link
                        to={slide.link}
                        className="hero-cta-reveal group inline-flex items-center gap-4 bg-[#38834B] text-white px-7 py-4 text-xs sm:text-[13px] font-bold tracking-[0.18em] uppercase hover:bg-[#243B60] transition-colors duration-300"
                      >
                        <span>{slide.ctaText}</span>
                        <ArrowUpRight
                          size={18}
                          className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          );
        })}
      </Swiper>

      {/* Bottom Slider Navigation */}
      <div className="pointer-events-none absolute bottom-6 md:bottom-9 left-0 right-0 z-20 px-[6%] flex items-center justify-between gap-6">
        {/* Bottom-Left: Slide Numbers & Animated Progress Indicators */}
        <div
          className="pointer-events-auto flex items-center gap-3 sm:gap-5"
          role="tablist"
          aria-label="Campaign slides"
        >
          <span className="text-sm sm:text-base font-bold text-[#38834B] tabular-nums">
            {String(activeIndex + 1).padStart(2, "0")}
          </span>

          <div className="flex items-center gap-2 sm:gap-2.5">
            {heroSlides.map((slide, index) => {
              const isActive = activeIndex === index;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Go to slide ${slide.number}: ${slide.category}`}
                  onClick={() => swiperRef.current?.slideToLoop(index)}
                  className="py-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38834B]"
                >
                  <span className="relative block h-[2px] w-8 sm:w-14 md:w-16 bg-white/30 overflow-hidden">
                    <span
                      ref={(el) => {
                        progressRefs.current[index] = el;
                      }}
                      className={`absolute inset-0 bg-[#38834B] origin-left transition-opacity duration-200 ${
                        isActive ? "opacity-100" : "opacity-0"
                      }`}
                      style={{
                        transform:
                          isActive && prefersReducedMotion
                            ? "scaleX(1)"
                            : "scaleX(0)",
                      }}
                    />
                  </span>
                </button>
              );
            })}
          </div>

          <span className="text-xs sm:text-sm font-medium text-white/60 tabular-nums">
            {String(heroSlides.length).padStart(2, "0")}
          </span>
        </div>

        {/* Bottom-Right: Minimal Previous / Next Arrows */}
        <div className="pointer-events-auto flex items-center gap-2.5">
          <button
            type="button"
            aria-label="Previous slide"
            onClick={() => swiperRef.current?.slidePrev()}
            className="w-10 h-10 md:w-11 md:h-11 border border-white/35 bg-black/20 backdrop-blur-xs flex items-center justify-center text-white hover:bg-[#38834B] hover:border-[#38834B] transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38834B]"
          >
            <ArrowLeft size={18} />
          </button>

          <button
            type="button"
            aria-label="Next slide"
            onClick={() => swiperRef.current?.slideNext()}
            className="w-10 h-10 md:w-11 md:h-11 border border-white/35 bg-black/20 backdrop-blur-xs flex items-center justify-center text-white hover:bg-[#38834B] hover:border-[#38834B] transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38834B]"
          >
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
