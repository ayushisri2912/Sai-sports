import { useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const GARMENTS = [
  {
    id: "formal-shirt",
    name: "White Formal Shirt",
    image: "/images/formal.webp",
    alt: "White formal button-down shirt",
    tier: "center",
    position:
      "left-1/2 bottom-[2%] h-[175px] sm:h-[225px] md:h-[250px] lg:h-[290px] z-30",
    fromXPercent: 0,
    fromY: 20,
    fromScale: 0.9,
    rotation: 0,
  },
  {
    id: "sports-jacket",
    name: "Navy Sports Jacket",
    image: "/images/track-suit.webp",
    alt: "Navy sports track jacket with green shoulder piping",
    tier: "mid",
    position:
      "left-[33%] bottom-[6%] h-[160px] sm:h-[205px] md:h-[230px] lg:h-[265px] z-20",
    fromXPercent: 68,
    fromY: 12,
    fromScale: 0.86,
    rotation: -4,
  },
  {
    id: "corporate-blazer",
    name: "Navy Corporate Blazer",
    image: "/images/blazer.webp",
    alt: "Tailored navy corporate blazer",
    tier: "mid",
    position:
      "left-[67%] bottom-[5%] h-[160px] sm:h-[205px] md:h-[230px] lg:h-[265px] z-20",
    fromXPercent: -68,
    fromY: 12,
    fromScale: 0.86,
    rotation: 4,
  },
  {
    id: "polo-tshirt",
    name: "Green Polo T-Shirt",
    image: "/images/t-shirt.webp",
    alt: "Forest green polo T-shirt with white collar trim",
    tier: "outer",
    position:
      "left-[16%] bottom-[8%] h-[140px] sm:h-[180px] md:h-[200px] lg:h-[230px] z-10",
    fromXPercent: 135,
    fromY: 16,
    fromScale: 0.82,
    rotation: -7,
  },
  {
    id: "safety-jacket",
    name: "Orange Safety Jacket",
    image: "/images/labour-shirt.webp",
    alt: "High-visibility orange industrial safety jacket",
    tier: "outer",
    position:
      "left-[84%] bottom-[8%] h-[140px] sm:h-[180px] md:h-[200px] lg:h-[230px] z-10",
    fromXPercent: -135,
    fromY: 16,
    fromScale: 0.82,
    rotation: 7,
  },
];

const ProductIntro = () => {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: reduce)", () => {
        const fans = gsap.utils.toArray(
          ".intro-garment-fan",
          sectionRef.current
        );
        fans.forEach((el, index) => {
          gsap.set(el, {
            xPercent: 0,
            y: 0,
            scale: 1,
            opacity: 1,
            rotation: GARMENTS[index]?.rotation ?? 0,
          });
        });
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const select = gsap.utils.selector(sectionRef);
        const eyebrow = select(".intro-eyebrow");
        const headingLines = select(".intro-heading-line");
        const fadeItems = select(".intro-fade-up");
        const fanNodes = select(".intro-garment-fan");

        const centerIdx = GARMENTS.findIndex((g) => g.tier === "center");
        const midIndices = GARMENTS.map((g, i) =>
          g.tier === "mid" ? i : -1
        ).filter((i) => i !== -1);
        const outerIndices = GARMENTS.map((g, i) =>
          g.tier === "outer" ? i : -1
        ).filter((i) => i !== -1);

        // Initial stacked state near center
        fanNodes.forEach((node, idx) => {
          const item = GARMENTS[idx];
          gsap.set(node, {
            xPercent: item.fromXPercent,
            y: item.fromY,
            scale: item.fromScale,
            rotation: 0,
            opacity: 0,
          });
        });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 82%",
            once: true,
          },
        });

        // Left column content reveal
        tl.from(
          eyebrow,
          {
            y: 16,
            opacity: 0,
            duration: 0.55,
            ease: "power3.out",
          },
          0
        );

        tl.from(
          headingLines,
          {
            yPercent: 100,
            duration: 0.8,
            stagger: 0.14,
            ease: "power3.out",
          },
          0.08
        );

        tl.from(
          fadeItems,
          {
            y: 20,
            opacity: 0,
            duration: 0.65,
            stagger: 0.12,
            ease: "power3.out",
          },
          0.36
        );

        // Garment Fan-Out Reveal: center -> mid -> outer (~1.5s total)
        if (centerIdx !== -1 && fanNodes[centerIdx]) {
          tl.to(
            fanNodes[centerIdx],
            {
              xPercent: 0,
              y: 0,
              scale: 1,
              rotation: GARMENTS[centerIdx].rotation,
              opacity: 1,
              duration: 0.75,
              ease: "power3.out",
            },
            0.1
          );
        }

        const midNodes = midIndices.map((i) => fanNodes[i]).filter(Boolean);
        if (midNodes.length) {
          tl.to(
            midNodes,
            {
              xPercent: 0,
              y: 0,
              scale: 1,
              rotation: (idx) => GARMENTS[midIndices[idx]].rotation,
              opacity: 1,
              duration: 0.85,
              stagger: 0.1,
              ease: "power3.out",
            },
            0.32
          );
        }

        const outerNodes = outerIndices.map((i) => fanNodes[i]).filter(Boolean);
        if (outerNodes.length) {
          tl.to(
            outerNodes,
            {
              xPercent: 0,
              y: 0,
              scale: 1,
              rotation: (idx) => GARMENTS[outerIndices[idx]].rotation,
              opacity: 1,
              duration: 0.9,
              stagger: 0.1,
              ease: "power3.out",
            },
            0.54
          );
        }
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      aria-label="Crafted With Excellence — Product Showcase"
      className="relative overflow-hidden bg-[#F5F7F6] py-10 lg:flex lg:min-h-[410px] lg:items-center"
    >
      <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-8 px-6 md:px-12 lg:grid-cols-[40%_60%] lg:gap-6 lg:px-20">
        {/* Left Content (40%) */}
        <div className="relative z-20 max-w-[490px]">
          <div className="intro-eyebrow mb-3.5 flex items-center gap-3">
            <span aria-hidden="true" className="h-[2px] w-10 bg-[#38834B]" />
            <span className="text-xs font-semibold uppercase tracking-[3px] text-[#38834B]">
              CRAFTED WITH EXCELLENCE
            </span>
          </div>

          <h2 className="font-heading text-[32px] font-extrabold leading-[1.08] tracking-[-0.025em] sm:text-[38px] md:text-[42px] lg:text-[46px] xl:text-[48px]">
            <span className="block overflow-hidden pb-[0.06em] -mb-[0.06em]">
              <span className="intro-heading-line block text-[#243B60] will-change-transform">
                Beyond Fabric.
              </span>
            </span>
            <span className="block overflow-hidden pb-[0.06em] -mb-[0.06em]">
              <span className="intro-heading-line block text-[#38834B] will-change-transform">
                Beyond Ordinary.
              </span>
            </span>
          </h2>

          <p className="intro-fade-up mt-4 max-w-[44ch] text-base leading-[1.7] text-[#60656B]">
            Precision in every stitch. Comfort in every detail. Discover apparel
            crafted for performance, professionalism and everyday excellence.
          </p>

          <div className="intro-fade-up mt-6">
            <Link
              to="/products"
              className="group relative inline-flex items-center gap-2 pb-1 text-sm font-semibold text-[#243B60] transition-colors duration-300 hover:text-[#38834B]"
            >
              <span>Explore Our Range</span>
              <ArrowUpRight
                size={17}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
              <span
                aria-hidden="true"
                className="absolute bottom-0 left-0 h-[1.5px] w-full bg-[#243B60]/25 transition-colors duration-300 group-hover:bg-transparent"
              />
              <span
                aria-hidden="true"
                className="absolute bottom-0 left-0 h-[1.5px] w-8 bg-[#38834B] transition-all duration-300 ease-out group-hover:w-full"
              />
            </Link>
          </div>
        </div>

        {/* Right Layered Garment Composition (60%) */}
        <div className="relative mx-auto h-[210px] w-full sm:h-[260px] md:h-[290px] lg:h-[325px]">
          {/* Subtle Light-Green Architectural Geometric Backdrop */}
          <div
            aria-hidden="true"
            style={{ clipPath: "polygon(6% 0%, 100% 0%, 94% 100%, 0% 100%)" }}
            className="pointer-events-none absolute inset-x-0 inset-y-4 bg-[#E9EFEB]"
          />

          {/* Oversized Ultra-Low-Opacity Brand Watermark */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex select-none items-center justify-center overflow-hidden"
          >
            <span className="font-heading whitespace-nowrap text-[48px] font-extrabold uppercase leading-none tracking-[0.08em] text-[#243B60]/[0.045] sm:text-[74px] md:text-[90px] lg:text-[96px] xl:text-[114px]">
              SAI SPORTS
            </span>
          </div>

          {/* Horizontal Layered Fashion Catalogue Garments */}
          {GARMENTS.map((garment) => (
            <div
              key={garment.id}
              className={`absolute aspect-square -translate-x-1/2 ${garment.position}`}
            >
              {/* GSAP Fan-Out Animation Wrapper */}
              <div className="intro-garment-fan h-full w-full will-change-transform">
                {/* Subtle Hover Lift Wrapper */}
                <div className="h-full w-full transition-transform duration-300 ease-out hover:-translate-y-2 hover:scale-[1.04] motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:hover:scale-100">
                  <img
                    src={garment.image}
                    alt={garment.alt}
                    loading="lazy"
                    decoding="async"
                    width={600}
                    height={600}
                    className="h-full w-full object-contain drop-shadow-[0_10px_16px_rgba(36,59,96,0.1)]"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductIntro;