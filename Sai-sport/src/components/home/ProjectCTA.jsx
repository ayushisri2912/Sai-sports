import { useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const HEADING_TEXT = "Make It Yours.";

const ProjectCTA = () => {
  const sectionRef = useRef(null);
  const parallaxRef = useRef(null);
  const bgDriftRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Slow, continuous horizontal fabric drift
        if (bgDriftRef.current) {
          gsap.fromTo(
            bgDriftRef.current,
            { xPercent: -4 },
            {
              xPercent: 4,
              duration: 18,
              ease: "sine.inOut",
              repeat: -1,
              yoyo: true,
            }
          );
        }

        // Subtle vertical scroll-based parallax
        if (parallaxRef.current) {
          gsap.fromTo(
            parallaxRef.current,
            { yPercent: -6 },
            {
              yPercent: 6,
              ease: "none",
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            }
          );
        }

        // Scroll-triggered entrance choreography
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 82%",
            once: true,
          },
        });

        // Smooth perimeter line-drawing border animation
        tl.from(".cta-border-top", {
          scaleX: 0,
          duration: 0.55,
          ease: "power2.inOut",
        })
          .from(
            ".cta-border-right",
            {
              scaleY: 0,
              duration: 0.4,
              ease: "power2.inOut",
            },
            "-=0.2"
          )
          .from(
            ".cta-border-bottom",
            {
              scaleX: 0,
              duration: 0.55,
              ease: "power2.inOut",
            },
            "-=0.15"
          )
          .from(
            ".cta-border-left",
            {
              scaleY: 0,
              duration: 0.4,
              ease: "power2.inOut",
            },
            "-=0.2"
          )
          // Label reveal
          .from(
            ".cta-label",
            {
              y: 14,
              opacity: 0,
              duration: 0.55,
              ease: "power3.out",
            },
            0.15
          )
          // Letter-by-letter masked heading reveal
          .from(
            ".cta-letter",
            {
              yPercent: 115,
              duration: 0.8,
              stagger: 0.032,
              ease: "power4.out",
            },
            0.25
          )
          // Staggered fade-up for description & circular CTA
          .from(
            [".cta-description", ".cta-button"],
            {
              y: 20,
              opacity: 0,
              duration: 0.65,
              stagger: 0.14,
              ease: "power3.out",
            },
            0.55
          );
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      aria-label="Start a custom apparel project"
      className="relative isolate flex min-h-[350px] w-full items-center justify-center overflow-hidden bg-[#0A1624] px-8 py-10 sm:h-[370px] md:h-[390px] lg:h-[400px]"
    >
      {/* Full-Width Moving & Parallax Textile Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20 overflow-hidden"
      >
        <div
          ref={parallaxRef}
          className="absolute inset-x-0 -inset-y-[12%] will-change-transform"
        >
          <div
            ref={bgDriftRef}
            className="absolute -inset-x-[8%] inset-y-0 will-change-transform"
          >
            <img
              src="/images/cta-textile-bg.webp"
              alt=""
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover object-center"
            />
          </div>
        </div>
      </div>

      {/* Subtle Dark Overlay for Text Readability */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-black/45"
      />

      {/* Thin White Rectangular Outline Inset 24px */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 sm:inset-6"
      >
        <span className="cta-border-top absolute left-0 top-0 h-px w-full origin-left bg-white/30 will-change-transform" />
        <span className="cta-border-right absolute right-0 top-0 h-full w-px origin-top bg-white/30 will-change-transform" />
        <span className="cta-border-bottom absolute bottom-0 left-0 h-px w-full origin-right bg-white/30 will-change-transform" />
        <span className="cta-border-left absolute bottom-0 left-0 h-full w-px origin-bottom bg-white/30 will-change-transform" />
      </div>

      {/* Centered Editorial Content */}
      <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center text-center">
        <p className="cta-label mb-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-white/80 sm:text-xs">
          YOUR IDEAS. OUR CRAFT.
        </p>

        <h2
          aria-label={HEADING_TEXT}
          className="font-heading mb-3 text-[40px] font-bold leading-[1.06] tracking-[-0.03em] text-white sm:text-[52px] md:text-[64px] lg:text-[74px]"
        >
          {HEADING_TEXT.split(" ").map((word, wordIdx) => (
            <span
              key={wordIdx}
              aria-hidden="true"
              className="mr-[0.24em] inline-block overflow-hidden pb-[0.08em] -mb-[0.08em] align-bottom last:mr-0"
            >
              {word.split("").map((char, charIdx) => (
                <span
                  key={charIdx}
                  className="cta-letter inline-block will-change-transform"
                >
                  {char}
                </span>
              ))}
            </span>
          ))}
        </h2>

        <p className="cta-description max-w-md text-sm font-normal leading-relaxed tracking-[0.01em] text-white/80 sm:text-[15px] md:text-base">
          Custom apparel designed around your vision.
        </p>

        {/* Circular Outlined CTA Button + Label */}
        <Link
          to="/contact"
          className="cta-button group mt-6 inline-flex flex-col items-center gap-2.5 focus:outline-none"
        >
          <span className="relative flex h-16 w-16 items-center justify-center overflow-hidden rounded-full border border-white/60 transition-colors duration-500 group-hover:border-[#38834B] group-focus-visible:border-[#38834B] group-focus-visible:ring-2 group-focus-visible:ring-[#5AC475] group-focus-visible:ring-offset-2 group-focus-visible:ring-offset-[#0A1624] motion-reduce:transition-none md:h-[70px] md:w-[70px]">
            {/* Brand Green Fill on Hover */}
            <span
              aria-hidden="true"
              className="absolute inset-0 scale-0 rounded-full bg-[#38834B] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-100 group-focus-visible:scale-100 motion-reduce:transition-none"
            />

            {/* Diagonal Arrow Swap Animation */}
            <span
              aria-hidden="true"
              className="relative z-10 flex h-6 w-6 items-center justify-center overflow-hidden"
            >
              <ArrowUpRight
                size={24}
                strokeWidth={1.6}
                className="text-white transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-7 group-hover:translate-x-7 group-focus-visible:-translate-y-7 group-focus-visible:translate-x-7 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0"
              />
              <ArrowUpRight
                size={24}
                strokeWidth={1.6}
                className="absolute -translate-x-7 translate-y-7 text-white transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0 group-hover:translate-y-0 group-focus-visible:translate-x-0 group-focus-visible:translate-y-0 motion-reduce:hidden"
              />
            </span>
          </span>

          <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/90 transition-colors duration-300 group-hover:text-white">
            Start Your Project
          </span>
        </Link>
      </div>
    </section>
  );
};

export default ProjectCTA;
