import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { PRODUCT_CATEGORIES } from "../../data/productCategories";
import { selectInScope, useGsapContext } from "../../hooks/useGsapContext";

gsap.registerPlugin(ScrollTrigger);

/**
 * Horizontal scrollable product category selector with GSAP entrance and sliding active indicator.
 */
const ProductCategories = ({
  eyebrow = "DISCOVER OUR RANGE",
  heading = "Explore Our Collections",
  subtitle = "Purpose-built apparel for every industry and occasion.",
  categories = PRODUCT_CATEGORIES,
  selectedCategory,
  onSelectCategory,
}) => {
  const [internalCategory, setInternalCategory] = useState("all");
  const activeCategory =
    selectedCategory !== undefined ? selectedCategory : internalCategory;

  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);
  const [underlineStyle, setUnderlineStyle] = useState({
    left: 0,
    width: 0,
    ready: false,
  });

  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const buttonRefs = useRef({});

  const updateScrollButtons = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(maxScroll - el.scrollLeft > 4);
  }, []);

  const updateUnderline = useCallback(() => {
    const activeBtn = buttonRefs.current[activeCategory];
    if (!activeBtn) return;

    setUnderlineStyle({
      left: activeBtn.offsetLeft,
      width: activeBtn.offsetWidth,
      ready: true,
    });
  }, [activeCategory]);

  useLayoutEffect(() => {
    updateUnderline();
  }, [updateUnderline, categories]);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    updateScrollButtons();

    const handleResize = () => {
      updateScrollButtons();
      updateUnderline();
    };

    const resizeObserver =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(handleResize)
        : null;

    resizeObserver?.observe(el);
    window.addEventListener("resize", handleResize);

    return () => {
      resizeObserver?.disconnect();
      window.removeEventListener("resize", handleResize);
    };
  }, [updateScrollButtons, updateUnderline]);

  useEffect(() => {
    const trackEl = trackRef.current;
    const activeBtn = buttonRefs.current[activeCategory];
    if (!trackEl || !activeBtn) return;

    const btnLeft = activeBtn.offsetLeft;
    const btnRight = btnLeft + activeBtn.offsetWidth;
    const viewLeft = trackEl.scrollLeft;
    const viewRight = viewLeft + trackEl.clientWidth;

    if (btnLeft < viewLeft || btnRight > viewRight) {
      const targetScroll =
        btnLeft - trackEl.clientWidth / 2 + activeBtn.offsetWidth / 2;
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      trackEl.scrollTo({
        left: Math.max(0, targetScroll),
        behavior: prefersReducedMotion ? "auto" : "smooth",
      });
    }
  }, [activeCategory]);

  useGsapContext(
    sectionRef,
    (scopeEl) => {
      const headerItems = selectInScope(scopeEl, ".categories-header-reveal");
      const categoryItems = selectInScope(scopeEl, ".category-item-reveal");
      const underlineEl = selectInScope(scopeEl, ".category-underline-reveal");

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: scopeEl,
          start: "top 95%",
          once: true,
        },
      });

      if (headerItems.length) {
        tl.from(headerItems, {
          y: 16,
          opacity: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform,opacity",
        });
      }

      if (categoryItems.length) {
        tl.from(
          categoryItems,
          {
            x: -16,
            opacity: 0,
            duration: 0.55,
            stagger: 0.045,
            ease: "power3.out",
            clearProps: "transform,opacity",
          },
          0.14
        );
      }

      if (underlineEl.length) {
        tl.from(
          underlineEl,
          {
            opacity: 0,
            duration: 0.4,
            ease: "power2.out",
            clearProps: "opacity",
          },
          0.22
        );
      }
    },
    {
      onReducedMotion: (scopeEl) => {
        const items = selectInScope(
          scopeEl,
          ".categories-header-reveal, .category-item-reveal, .category-underline-reveal"
        );
        if (items.length) {
          gsap.set(items, { clearProps: "all" });
        }
      },
    }
  );

  const handleCategoryClick = (categoryId) => {
    if (selectedCategory === undefined) {
      setInternalCategory(categoryId);
    }
    onSelectCategory?.(categoryId);
  };

  const scrollTrackBy = (direction) => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.max(220, Math.round(el.clientWidth * 0.55));
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    el.scrollBy({
      left: direction * step,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  const handleCategoryKeyDown = (event, idx) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      const next = categories[(idx + 1) % categories.length];
      buttonRefs.current[next.id]?.focus();
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      const prev =
        categories[(idx - 1 + categories.length) % categories.length];
      buttonRefs.current[prev.id]?.focus();
    }
  };

  return (
    <section
      ref={sectionRef}
      aria-label={heading}
      className="w-full bg-white border-b border-[#102638]/[0.08]"
    >
      <div className="site-container py-7 sm:py-8">
        {/* Section Header + Minimal Scroll Arrows */}
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="categories-header-reveal text-[11px] font-semibold uppercase tracking-[0.22em] text-[#38834B]">
              {eyebrow}
            </p>
            <h2 className="categories-header-reveal mt-1 font-heading text-[22px] sm:text-[26px] lg:text-[28px] font-bold leading-[1.2] tracking-[-0.02em] text-[#243B60]">
              {heading}
            </h2>
            <p className="categories-header-reveal mt-1 text-[13.5px] sm:text-[14.5px] text-[#60656B]">
              {subtitle}
            </p>
          </div>

          {/* Minimal Left / Right Scroll Arrows */}
          <div className="categories-header-reveal flex items-center gap-2 shrink-0 pb-0.5">
            <button
              type="button"
              onClick={() => scrollTrackBy(-1)}
              disabled={!canScrollLeft}
              aria-label="Scroll categories left"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[#102638]/15 text-[#243B60] transition-colors duration-200 hover:border-[#38834B] hover:text-[#38834B] disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:border-[#102638]/15 disabled:hover:text-[#243B60] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38834B]"
            >
              <ChevronLeft size={16} strokeWidth={1.75} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollTrackBy(1)}
              disabled={!canScrollRight}
              aria-label="Scroll categories right"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[#102638]/15 text-[#243B60] transition-colors duration-200 hover:border-[#38834B] hover:text-[#38834B] disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:border-[#102638]/15 disabled:hover:text-[#243B60] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38834B]"
            >
              <ChevronRight size={16} strokeWidth={1.75} aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Horizontal Scrollable Category Navigation */}
        <nav aria-label="Product categories" className="mt-5 sm:mt-6">
          <div
            ref={trackRef}
            onScroll={updateScrollButtons}
            className="overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
          >
            <div className="relative inline-flex min-w-full items-start justify-between gap-5 sm:gap-6 lg:gap-7 pb-2.5">
              {categories.map((category, idx) => {
                const IconComponent = category.icon;
                const isActive = activeCategory === category.id;

                return (
                  <button
                    key={category.id}
                    ref={(el) => {
                      if (el) buttonRefs.current[category.id] = el;
                    }}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => handleCategoryClick(category.id)}
                    onKeyDown={(event) => handleCategoryKeyDown(event, idx)}
                    className="category-item-reveal group shrink-0 flex flex-col items-center gap-2 min-w-[82px] sm:min-w-[90px] pt-1 pb-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38834B] focus-visible:ring-offset-2 rounded-[4px]"
                  >
                    <span
                      className={`flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-full transition-all duration-200 ease-out group-hover:-translate-y-1 motion-reduce:transition-none motion-reduce:transform-none ${
                        isActive
                          ? "bg-[#38834B] text-white"
                          : "bg-[#F3F4F6] text-[#243B60] group-hover:bg-[#EBF2EC] group-hover:text-[#38834B]"
                      }`}
                    >
                      <IconComponent
                        size={20}
                        strokeWidth={1.6}
                        aria-hidden="true"
                      />
                    </span>

                    <span
                      className={`text-[12.5px] sm:text-[13px] whitespace-nowrap text-center leading-tight transition-colors duration-200 ${
                        isActive
                          ? "font-semibold text-[#38834B]"
                          : "font-medium text-[#60656B] group-hover:text-[#243B60]"
                      }`}
                    >
                      {category.label}
                    </span>
                  </button>
                );
              })}

              {/* Animated Active Underline */}
              <span
                aria-hidden="true"
                style={{
                  transform: `translate3d(${underlineStyle.left}px, 0, 0)`,
                  width: `${underlineStyle.width}px`,
                }}
                className={`category-underline-reveal pointer-events-none absolute bottom-0 left-0 h-[2px] bg-[#38834B] transition-[transform,width,opacity] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
                  underlineStyle.ready ? "opacity-100" : "opacity-0"
                }`}
              />
            </div>
          </div>
        </nav>
      </div>
    </section>
  );
};

export default ProductCategories;
