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

  // Initial section entrance animations
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const select = gsap.utils.selector(sectionRef);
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
          headingLines,
          {
            yPercent: 100,
            duration: 0.78,
            stagger: 0.12,
            ease: "power3.out",
          },
          0
        );

        tl.from(
          desc,
          {
            y: 16,
            opacity: 0,
            duration: 0.65,
            ease: "power3.out",
          },
          0.18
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
            0.12
          );
        }

        if (initialImg) {
          tl.fromTo(
            initialImg,
            { scale: 1.06 },
            {
              scale: 1,
              duration: 0.95,
              ease: "power3.inOut",
            },
            0.12
          );
        }

        tl.from(
          accordionRows,
          {
            y: 22,
            opacity: 0,
            duration: 0.65,
            stagger: 0.1,
            ease: "power3.out",
          },
          0.2
        );
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  // Cinematic masked image switch & smooth accordion panel height/opacity transition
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
          duration: 0.8,
          ease: "power3.inOut",
        },
        0
      );
    }

    if (incomingImg) {
      tl.fromTo(
        incomingImg,
        { scale: 1.06 },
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
            duration: 0.42,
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
            duration: 0.34,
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
      className="relative isolate overflow-hidden bg-[#14263E] py-8 md:py-9"
    >
      {/* Oversized Low-Opacity Background Watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex select-none items-center justify-center overflow-hidden"
      >
        <span className="font-heading whitespace-nowrap text-[110px] font-extrabold uppercase leading-none tracking-[0.12em] text-white/[0.025] sm:text-[150px] lg:text-[210px]">
          QUALITY
        </span>
      </div>

      {/* Subtle Interlocked Diamond Geometry Inspired by Sai Sports Logo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 -top-12 hidden lg:block"
      >
        <div className="h-44 w-44 rotate-45 border border-white/[0.05]" />
        <div className="-mt-28 -ml-10 h-32 w-32 rotate-45 border border-[#38834B]/20" />
      </div>

      <div className="site-container relative z-10">
        {/* Section Heading (First on Mobile & Left-Aligned on All Viewports) */}
        <div className="mb-5 flex flex-col gap-3 lg:mb-6 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
          <div>
            <div className="mb-2.5 overflow-hidden">
              <div className="why-heading-reveal flex items-center gap-3 will-change-transform">
                <span
                  aria-hidden="true"
                  className="h-[2px] w-10 bg-[#38834B]"
                />
                <span className="text-xs font-semibold uppercase tracking-[3px] text-[#5AC475]">
                  WHY CHOOSE SAI SPORTS
                </span>
              </div>
            </div>

            <h2 className="font-heading text-[30px] font-extrabold leading-[1.08] tracking-[-0.025em] text-white sm:text-[36px] md:text-[40px] lg:text-[42px]">
              <span className="block overflow-hidden pb-[0.06em] -mb-[0.06em]">
                <span className="why-heading-reveal block will-change-transform">
                  Excellence in Every Detail.
                </span>
              </span>
            </h2>
          </div>

          <p className="why-desc-reveal max-w-[46ch] text-sm leading-relaxed text-[#C8D2DE] md:text-[15px]">
            Combining quality materials, modern technology, and skilled
            craftsmanship to create apparel that performs beyond expectations.
          </p>
        </div>

        {/* Two-Column Editorial Showcase & Accordion */}
        <div className="grid grid-cols-1 items-center gap-7 md:gap-8 lg:grid-cols-2 lg:gap-14">
          {/* Left Side: Rectangular Manufacturing Image Showcase */}
          <div className="relative flex items-stretch">
            {/* Thin Green Accent Line Beside Image Frame */}
            <div
              aria-hidden="true"
              className="mr-3 hidden w-[2px] shrink-0 bg-[#38834B] sm:block"
            />

            <div
              ref={imageFrameRef}
              className="relative h-[230px] w-full overflow-hidden bg-[#14263E] sm:h-[290px] md:h-[330px] lg:h-[360px]"
            >
              {WHY_CHOOSE_ITEMS.map((item, index) => {
                const isActive = index === activeIndex;
                const isPrev = index === prevIndex && prevIndex !== activeIndex;
                const zClass = isActive
                  ? "z-20 opacity-100"
                  : isPrev
                    ? "z-10 opacity-100"
                    : "z-0 opacity-0 pointer-events-none";

                return (
                  <div
                    key={item.id}
                    ref={(el) => {
                      imageLayerRefs.current[index] = el;
                    }}
                    aria-hidden={!isActive}
                    className={`absolute inset-0 overflow-hidden bg-[#14263E] ${zClass}`}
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
          </div>

          {/* Right Side: Interactive Accordion */}
          <div className="lg:flex lg:min-h-[360px] lg:flex-col lg:justify-center">
            <div className="border-t border-white/15">
              {WHY_CHOOSE_ITEMS.map((item, index) => {
                const isActive = index === activeIndex;
                const buttonId = `why-accordion-btn-${item.id}`;
                const panelId = `why-accordion-panel-${item.id}`;

                return (
                  <div
                    key={item.id}
                    className="why-accordion-item border-b border-white/15"
                  >
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isActive}
                      aria-controls={panelId}
                      onClick={() => handleSelectItem(index)}
                      className="group flex w-full items-center justify-between gap-4 py-3.5 text-left transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#5AC475] md:py-4"
                    >
                      <div className="flex min-w-0 items-baseline gap-4 md:gap-5">
                        <span
                          className={`font-heading text-lg font-extrabold tabular-nums transition-colors duration-300 md:text-xl ${
                            isActive
                              ? "text-[#5AC475]"
                              : "text-white/40 group-hover:text-white/75"
                          }`}
                        >
                          {item.id}
                        </span>

                        <h3
                          className={`font-heading text-[17px] font-bold leading-snug transition-all duration-300 md:text-[19px] lg:text-[20px] ${
                            isActive
                              ? "translate-x-1.5 text-[#5AC475]"
                              : "text-white group-hover:translate-x-1 group-hover:text-white/90"
                          } motion-reduce:transition-none motion-reduce:translate-x-0`}
                        >
                          {item.title}
                        </h3>
                      </div>

                      <span
                        aria-hidden="true"
                        className={`relative flex h-6 w-6 shrink-0 items-center justify-center transition-colors duration-300 ${
                          isActive
                            ? "text-[#5AC475]"
                            : "text-white/60 group-hover:text-white"
                        }`}
                      >
                        <Plus
                          size={18}
                          className={`absolute transition-all duration-300 motion-reduce:transition-none ${
                            isActive
                              ? "rotate-90 scale-75 opacity-0"
                              : "rotate-0 scale-100 opacity-100"
                          }`}
                        />
                        <Minus
                          size={18}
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
                      <p className="pb-4 pl-9 pr-8 text-sm leading-relaxed text-[#C8D2DE] md:pl-11 md:text-[15px]">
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
