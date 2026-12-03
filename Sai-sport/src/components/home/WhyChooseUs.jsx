import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Minus, Plus } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const WHY_CHOOSE_ITEMS = [
  {
    id: "01",
    title: "Premium Fabric Selection",
    description:
      "Carefully selected fabrics designed to deliver lasting comfort, durability, and superior performance.",
    image: "/images/fabric.webp",
    alt: "Premium textile fabric rolls and fabric textures",
    imagePosition: "object-center",
  },
  {
    id: "02",
    title: "State-of-the-Art Equipment",
    description:
      "Modern manufacturing equipment and precision-driven production processes for consistent apparel quality.",
    image: "/images/manufacturing-equipment.webp",
    alt: "Advanced industrial sewing and garment manufacturing machinery",
    imagePosition: "object-[center_48%]",
  },
  {
    id: "03",
    title: "Customization & Branding",
    description:
      "Personalized apparel solutions through embroidery, screen printing, and sublimation to reflect every organization's unique identity.",
    image: "/images/customization.webp",
    alt: "Industrial embroidery machine working on a garment",
    imagePosition: "object-center",
  },
  {
    id: "04",
    title: "Quality Craftsmanship",
    description:
      "Attention to every stitch, from fabric selection to finishing, to create reliable and professionally crafted apparel.",
    image: "/images/quality.webp",
    alt: "Garment quality inspection and finishing process",
    imagePosition: "object-top",
  },
];

const WhyChooseUs = () => {
  const sectionRef = useRef(null);
  const imageFrameRef = useRef(null);
  const imageLayerRefs = useRef([]);
  const imageElRefs = useRef([]);
  const panelRefs = useRef([]);
  const hasMountedRef = useRef(false);
  const switchTimelineRef = useRef(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [prevIndex, setPrevIndex] = useState(0);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : false
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handleChange = (event) => {
      setPrefersReducedMotion(event.matches);
    };

    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  // Scroll-triggered entrance animations
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const select = gsap.utils.selector(sectionRef);
        const eyebrow = select(".why-eyebrow-reveal");
        const headingLines = select(".why-heading-reveal");
        const desc = select(".why-desc-reveal");
        const accordionRows = select(".why-accordion-item");
        const frame = imageFrameRef.current;
        const initialImg = imageElRefs.current[0];

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 82%",
            once: true,
          },
        });

        tl.from(
          eyebrow,
          {
            y: 14,
            opacity: 0,
            duration: 0.55,
            ease: "power3.out",
          },
          0
        );

        tl.from(
          headingLines,
          {
            yPercent: 105,
            duration: 0.8,
            ease: "power3.out",
          },
          0.08
        );

        if (frame) {
          tl.fromTo(
            frame,
            { clipPath: "inset(0% 100% 0% 0%)" },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              duration: 0.9,
              ease: "power3.inOut",
            },
            0.14
          );
        }

        if (initialImg) {
          tl.fromTo(
            initialImg,
            { scale: 1.05 },
            {
              scale: 1,
              duration: 0.95,
              ease: "power3.inOut",
            },
            0.14
          );
        }

        tl.from(
          desc,
          {
            y: 16,
            opacity: 0,
            duration: 0.65,
            ease: "power3.out",
          },
          0.2
        );

        tl.from(
          accordionRows,
          {
            y: 20,
            opacity: 0,
            duration: 0.65,
            stagger: 0.09,
            ease: "power3.out",
          },
          0.26
        );
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  // Smooth masked image switch & accordion height/opacity transitions
  useLayoutEffect(() => {
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      panelRefs.current.forEach((panel, idx) => {
        if (!panel) return;
        gsap.set(panel, {
          height: idx === 0 ? "auto" : 0,
          opacity: idx === 0 ? 1 : 0,
        });
      });
      return;
    }

    const incomingLayer = imageLayerRefs.current[activeIndex];
    const incomingImg = imageElRefs.current[activeIndex];

    switchTimelineRef.current?.kill();

    if (prefersReducedMotion) {
      if (incomingLayer) {
        gsap.set(incomingLayer, { clipPath: "inset(0% 0% 0% 0%)" });
      }
      if (incomingImg) {
        gsap.set(incomingImg, { scale: 1 });
      }
      panelRefs.current.forEach((panel, idx) => {
        if (!panel) return;
        gsap.set(panel, {
          height: idx === activeIndex ? "auto" : 0,
          opacity: idx === activeIndex ? 1 : 0,
        });
      });
      return;
    }

    const tl = gsap.timeline();
    switchTimelineRef.current = tl;

    if (incomingLayer) {
      tl.fromTo(
        incomingLayer,
        { clipPath: "inset(0% 100% 0% 0%)" },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 0.78,
          ease: "power3.inOut",
        },
        0
      );
    }

    if (incomingImg) {
      tl.fromTo(
        incomingImg,
        { scale: 1.05 },
        {
          scale: 1,
          duration: 0.85,
          ease: "power3.inOut",
        },
        0
      );
    }

    panelRefs.current.forEach((panel, idx) => {
      if (!panel) return;
      if (idx === activeIndex) {
        tl.to(
          panel,
          {
            height: "auto",
            opacity: 1,
            duration: 0.4,
            ease: "power3.out",
          },
          0
        );
      } else {
        tl.to(
          panel,
          {
            height: 0,
            opacity: 0,
            duration: 0.32,
            ease: "power2.inOut",
          },
          0
        );
      }
    });

    return () => {
      tl.kill();
    };
  }, [activeIndex, prefersReducedMotion]);

  const handleSelectItem = (index) => {
    if (index === activeIndex) return;
    setPrevIndex(activeIndex);
    setActiveIndex(index);
  };

  return (
    <section
      ref={sectionRef}
      aria-label="Why Choose Sai Sports"
      className="w-full overflow-x-clip bg-white py-14 md:py-16 lg:py-20"
    >
      <div className="site-container">
        {/* Left-Aligned Section Header */}
        <div className="mb-8 md:mb-10">
          <div className="why-eyebrow-reveal mb-2.5 flex items-center gap-3 will-change-transform">
            <span aria-hidden="true" className="h-[2px] w-10 bg-[#38834B]" />
            <span className="text-xs font-semibold uppercase tracking-[3px] text-[#38834B]">
              WHY CHOOSE SAI SPORTS
            </span>
          </div>

          <h2 className="font-heading text-[32px] font-semibold leading-[1.1] tracking-[-0.025em] text-[#243B60] sm:text-[38px] md:text-[42px] lg:text-[46px]">
            <span className="block overflow-hidden pb-[0.06em] -mb-[0.06em]">
              <span className="why-heading-reveal block will-change-transform">
                Excellence in Every Detail.
              </span>
            </span>
          </h2>
        </div>

        {/* Two-Column Editorial Layout (~48% / ~48%) */}
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[48%_48%] lg:justify-between lg:gap-0">
          {/* Left Column: Large Editorial Image + Minimal Progress Indicator */}
          <div>
            <div
              ref={imageFrameRef}
              className="relative h-[260px] w-full overflow-hidden bg-[#F5F7F6] sm:h-[320px] md:h-[360px] lg:h-[395px] xl:h-[410px]"
            >
              {WHY_CHOOSE_ITEMS.map((item, index) => {
                const isActive = index === activeIndex;
                const isPrev = index === prevIndex && prevIndex !== activeIndex;
                const zClass = isActive
                  ? "z-20 opacity-100"
                  : isPrev
                    ? "z-10 opacity-100"
                    : "z-0 pointer-events-none opacity-0";

                return (
                  <div
                    key={item.id}
                    ref={(el) => {
                      imageLayerRefs.current[index] = el;
                    }}
                    aria-hidden={!isActive}
                    className={`absolute inset-0 overflow-hidden bg-[#F5F7F6] ${zClass}`}
                  >
                    <img
                      ref={(el) => {
                        imageElRefs.current[index] = el;
                      }}
                      src={item.image}
                      alt={item.alt}
                      loading={index === 0 ? "eager" : "lazy"}
                      decoding="async"
                      className={`h-full w-full object-cover ${item.imagePosition} will-change-transform`}
                    />
                  </div>
                );
              })}
            </div>

            {/* Minimal Image Progress Indicator */}
            <div className="mt-4 flex items-center justify-between gap-4">
              <div
                role="tablist"
                aria-label="Feature image indicator"
                className="flex flex-1 items-center gap-2"
              >
                {WHY_CHOOSE_ITEMS.map((item, index) => {
                  const isActive = index === activeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`Show ${item.title}`}
                      onClick={() => handleSelectItem(index)}
                      className="group flex-1 py-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38834B]"
                    >
                      <span
                        className={`block h-[2px] w-full transition-colors duration-300 ${
                          isActive
                            ? "bg-[#38834B]"
                            : "bg-[#243B60]/15 group-hover:bg-[#243B60]/35"
                        }`}
                      />
                    </button>
                  );
                })}
              </div>

              <p className="font-heading shrink-0 text-xs font-medium tracking-[0.18em] text-[#60656B] tabular-nums">
                <span className="text-[#38834B]">
                  {WHY_CHOOSE_ITEMS[activeIndex].id}
                </span>{" "}
                / 0{WHY_CHOOSE_ITEMS.length}
              </p>
            </div>
          </div>

          {/* Right Column: Description + Minimal Accordion */}
          <div>
            <p className="why-desc-reveal mb-6 max-w-[52ch] text-[15.5px] leading-[1.68] text-[#60656B] md:text-[16px]">
              Combining quality materials, modern technology, and skilled
              craftsmanship to create apparel that performs beyond expectations.
            </p>

            <div className="border-t border-[#E4E8E6]">
              {WHY_CHOOSE_ITEMS.map((item, index) => {
                const isActive = index === activeIndex;
                const buttonId = `why-accordion-btn-${item.id}`;
                const panelId = `why-accordion-panel-${item.id}`;

                return (
                  <div
                    key={item.id}
                    className="why-accordion-item border-b border-[#E4E8E6]"
                  >
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isActive}
                      aria-controls={panelId}
                      onClick={() => handleSelectItem(index)}
                      className="group flex w-full items-center justify-between gap-4 py-4 text-left transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#38834B] md:py-4.5"
                    >
                      <div className="flex min-w-0 items-baseline gap-4 md:gap-5">
                        <span
                          className={`font-heading text-lg font-medium tabular-nums transition-colors duration-300 md:text-[21px] ${
                            isActive
                              ? "text-[#38834B]"
                              : "text-[#243B60]/35 group-hover:text-[#243B60]/70"
                          }`}
                        >
                          {item.id}
                        </span>

                        <h3
                          className={`font-heading text-[18px] font-medium leading-snug transition-colors duration-300 md:text-[20px] ${
                            isActive
                              ? "text-[#38834B]"
                              : "text-[#243B60] group-hover:text-[#38834B]"
                          }`}
                        >
                          {item.title}
                        </h3>
                      </div>

                      <span
                        aria-hidden="true"
                        className={`relative flex h-6 w-6 shrink-0 items-center justify-center transition-colors duration-300 ${
                          isActive
                            ? "text-[#38834B]"
                            : "text-[#243B60]/55 group-hover:text-[#243B60]"
                        }`}
                      >
                        <Plus
                          size={18}
                          strokeWidth={1.75}
                          className={`absolute transition-all duration-300 motion-reduce:transition-none ${
                            isActive
                              ? "rotate-90 scale-75 opacity-0"
                              : "rotate-0 scale-100 opacity-100"
                          }`}
                        />
                        <Minus
                          size={18}
                          strokeWidth={1.75}
                          className={`absolute transition-all duration-300 motion-reduce:transition-none ${
                            isActive
                              ? "rotate-0 scale-100 opacity-100"
                              : "-rotate-90 scale-75 opacity-0"
                          }`}
                        />
                      </span>
                    </button>

                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      ref={(el) => {
                        panelRefs.current[index] = el;
                      }}
                      className="overflow-hidden"
                    >
                      <p className="pb-4 pl-9 pr-6 text-[15px] leading-[1.65] text-[#60656B] md:pl-11">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
