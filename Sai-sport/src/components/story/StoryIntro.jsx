import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { selectInScope, useGsapContext } from "../../hooks/useGsapContext";

gsap.registerPlugin(ScrollTrigger);

const LEGACY_PARAGRAPHS = [
  "Sai Sports believes that for every individual, pursuing their vocation is essential, as it is both a duty and responsibility. We, as a company, help individuals realize their dreams, which we are deeply passionate about. Our organization exists for the vocation, from the vocation, and by the vocation of every soul on this planet.",
  "Since 2003, as a leading manufacturer of high-quality sportswear and uniforms, we serve sports teams, schools, corporate businesses, and industries. We provide durable, stylish, and performance-enhancing apparel customized to meet our clients' specific needs—spanning team jerseys, training gear, corporate uniforms, industrial safety workwear, and hospitality apparel.",
  "With advanced manufacturing facilities and eco-friendly processes, we ensure top-tier craftsmanship, innovative designs, and sustainable production. We offer custom branding solutions including embroidery, screen printing, and sublimation to enhance brand identity, backed by our commitment to quality, competitive pricing, and timely delivery.",
  "Partner with Sai Sports for premium sports and uniform wear tailored to your brand's requirements.",
];

const BRAND_STORY_PARAGRAPHS = [
  "There is a story behind every brand, and so is every individual. Sai Sports also has a story, which lies within us to our being. Sai Sports helps to realize the vocation of every individual—because vocation needs Sai Sports, and Sai Sports needs vocation.",
  "We all have a story to tell, and it is our conscious being in the present that helps us discover nature's calling. Sai Sports is the path of understanding one's nature and finding the strength to overcome peer pressure from society—whether in career, marriage, or following one's passion.",
  "Rather than letting convention decide what is good or bad for us, Sai Sports helps you realize the inner calling of an individual, which lies deep down within our being.",
];

const CLOSING_PHILOSOPHY =
  "Sai Sports is for the people, by the people, of the people, and will be there for people.";

const StoryIntro = () => {
  const wrapperRef = useRef(null);
  const legacyBlockRef = useRef(null);
  const brandStoryBlockRef = useRef(null);

  useGsapContext(wrapperRef, () => {
    // Legacy section entrance (preserved)
    const legacyEl = legacyBlockRef.current;
    if (legacyEl) {
      const eyebrowText = selectInScope(legacyEl, ".story-eyebrow-text");
      const eyebrowLine = selectInScope(legacyEl, ".story-eyebrow-line");
      const headingPrimary = selectInScope(legacyEl, ".story-heading-primary");
      const headingAccent = selectInScope(legacyEl, ".story-heading-accent");
      const paragraphs = selectInScope(legacyEl, ".story-paragraph");

      const legacyTl = gsap.timeline({
        scrollTrigger: {
          trigger: legacyEl,
          start: "top 82%",
          once: true,
        },
      });

      if (eyebrowText.length) {
        legacyTl.from(eyebrowText, {
          opacity: 0,
          duration: 0.65,
          ease: "power3.out",
        });
      }
      if (eyebrowLine.length) {
        legacyTl.from(
          eyebrowLine,
          { scaleX: 0, duration: 0.7, ease: "power3.out" },
          0.05
        );
      }
      if (headingPrimary.length) {
        legacyTl.from(
          headingPrimary,
          { yPercent: 108, duration: 0.85, ease: "power3.out" },
          0.1
        );
      }
      if (headingAccent.length) {
        legacyTl.from(
          headingAccent,
          { yPercent: 108, duration: 0.9, ease: "power3.out" },
          0.22
        );
      }
      if (paragraphs.length) {
        legacyTl.from(
          paragraphs,
          {
            y: 18,
            opacity: 0,
            duration: 0.75,
            stagger: 0.12,
            ease: "power3.out",
          },
          0.32
        );
      }
    }

    // Brand Story section entrance
    const brandEl = brandStoryBlockRef.current;
    if (brandEl) {
      const eyebrowText = selectInScope(brandEl, ".brand-eyebrow-text");
      const eyebrowLine = selectInScope(brandEl, ".brand-eyebrow-line");
      const headingPrimary = selectInScope(brandEl, ".brand-heading-primary");
      const headingAccent = selectInScope(brandEl, ".brand-heading-accent");
      const centerDivider = selectInScope(brandEl, ".brand-center-divider");
      const paragraphs = selectInScope(brandEl, ".brand-paragraph");
      const philDivider = selectInScope(brandEl, ".brand-philosophy-divider");
      const closingPhil = selectInScope(brandEl, ".brand-closing-philosophy");
      const sigLine = selectInScope(brandEl, ".brand-signature-line");
      const sigText = selectInScope(brandEl, ".brand-signature-text");

      const brandTl = gsap.timeline({
        scrollTrigger: {
          trigger: brandEl,
          start: "top 82%",
          once: true,
        },
      });

      if (eyebrowText.length) {
        brandTl.from(eyebrowText, {
          opacity: 0,
          duration: 0.65,
          ease: "power3.out",
        });
      }
      if (eyebrowLine.length) {
        brandTl.from(
          eyebrowLine,
          { scaleX: 0, duration: 0.7, ease: "power3.out" },
          0.05
        );
      }
      if (headingPrimary.length) {
        brandTl.from(
          headingPrimary,
          { yPercent: 108, duration: 0.85, ease: "power3.out" },
          0.12
        );
      }
      if (headingAccent.length) {
        brandTl.from(
          headingAccent,
          { yPercent: 108, duration: 0.9, ease: "power3.out" },
          0.24
        );
      }
      if (centerDivider.length) {
        brandTl.from(
          centerDivider,
          { scaleX: 0, duration: 0.75, ease: "power3.out" },
          0.32
        );
      }
      if (paragraphs.length) {
        brandTl.from(
          paragraphs,
          {
            y: 18,
            opacity: 0,
            duration: 0.75,
            stagger: 0.12,
            ease: "power3.out",
          },
          0.4
        );
      }
      if (philDivider.length) {
        brandTl.from(
          philDivider,
          { scaleX: 0, duration: 0.7, ease: "power3.out" },
          "-=0.3"
        );
      }
      if (closingPhil.length) {
        brandTl.from(
          closingPhil,
          { y: 16, opacity: 0, duration: 0.8, ease: "power3.out" },
          "-=0.45"
        );
      }
      if (sigLine.length) {
        brandTl.from(
          sigLine,
          { scaleY: 0, duration: 0.65, ease: "power3.out" },
          "-=0.35"
        );
      }
      if (sigText.length) {
        brandTl.from(
          sigText,
          { y: 10, opacity: 0, duration: 0.65, ease: "power3.out" },
          "-=0.45"
        );
      }
    }
  });

  return (
    <div ref={wrapperRef}>
      {/* Section 1: Our Legacy · Since 2003 (preserved on white) */}
      <section
        id="brand-story"
        ref={legacyBlockRef}
        aria-label="Our Legacy Since 2003"
        className="w-full overflow-hidden bg-white pt-12 pb-7 md:pt-14 md:pb-8 lg:pt-16 lg:pb-8"
      >
        <div className="site-container flex flex-col items-center text-center">
          <div className="mb-5 flex items-center justify-center gap-3.5 sm:gap-4 md:mb-6">
            <span
              aria-hidden="true"
              className="story-eyebrow-line h-px w-9 origin-right bg-[#38834B] sm:w-10 will-change-transform"
            />
            <span className="story-eyebrow-text text-[12px] font-semibold uppercase tracking-[3px] text-[#38834B]">
              OUR LEGACY &middot; SINCE 2003
            </span>
            <span
              aria-hidden="true"
              className="story-eyebrow-line h-px w-9 origin-left bg-[#38834B] sm:w-10 will-change-transform"
            />
          </div>

          <h2 className="text-center">
            <span className="block overflow-hidden pb-[0.06em] -mb-[0.06em]">
              <span className="story-heading-primary font-heading block text-[34px] font-medium leading-[1.08] tracking-[-0.025em] text-[#243B60] sm:text-[42px] md:text-[50px] lg:text-[58px] will-change-transform">
                Where Passion Meets
              </span>
            </span>
            <span className="mt-1 block overflow-hidden pb-[0.14em] -mb-[0.14em]">
              <span
                style={{ fontFamily: '"Cormorant Garamond", serif' }}
                className="story-heading-accent block text-[44px] font-medium italic leading-[0.98] tracking-[-0.01em] text-[#38834B] sm:text-[52px] md:text-[60px] lg:text-[68px] will-change-transform"
              >
                Purpose.
              </span>
            </span>
          </h2>

          <div className="mt-7 w-full space-y-5 md:mt-8">
            {LEGACY_PARAGRAPHS.map((paragraph, idx) => (
              <p
                key={idx}
                className="story-paragraph mx-auto text-[15.5px] font-normal leading-[1.85] text-[#60656B] sm:text-[16.5px] lg:text-[17.5px]"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* Section 2: Our Brand Story (#F5F7F4) */}
      <section
        ref={brandStoryBlockRef}
        aria-label="Our Brand Story"
        className="w-full overflow-hidden bg-[#F5F7F4] py-6 md:py-8"
      >
        <div className="site-container flex flex-col items-center text-center">
          {/* Eyebrow */}
          <div className="mb-3 flex items-center justify-center gap-3.5 sm:gap-4 md:mb-4">
            <span
              aria-hidden="true"
              className="brand-eyebrow-line h-px w-9 origin-right bg-[#38834B] sm:w-10 will-change-transform"
            />
            <span className="brand-eyebrow-text text-[12px] font-semibold uppercase tracking-[3px] text-[#38834B]">
              OUR BRAND STORY
            </span>
            <span
              aria-hidden="true"
              className="brand-eyebrow-line h-px w-9 origin-left bg-[#38834B] sm:w-10 will-change-transform"
            />
          </div>

          {/* Two-Line Editorial Heading */}
          <h3 className="text-center">
            <span className="block overflow-hidden pb-1">
              <span className="brand-heading-primary font-heading block text-[32px] font-medium leading-[1.1] tracking-[-0.025em] text-[#243B60] sm:text-[38px] md:text-[44px] lg:text-[48px] will-change-transform">
                More Than a Brand.
              </span>
            </span>
            <span className="block overflow-hidden pb-3">
              <span
                style={{ fontFamily: '"Cormorant Garamond", serif' }}
                className="brand-heading-accent block text-[38px] font-medium italic leading-[1.3] tracking-[-0.01em] text-[#38834B] sm:text-[44px] md:text-[50px] lg:text-[54px] will-change-transform"
              >
                A Calling.
              </span>
            </span>
          </h3>

          {/* Small Thin Horizontal Green Divider Below Heading */}
          <span
            aria-hidden="true"
            className="brand-center-divider mt-2 mb-4 block h-[2px] w-10 origin-center bg-[#38834B] will-change-transform"
          />

          {/* Centered Paragraphs (full Navbar container width) */}
          <div className="w-full space-y-4 sm:space-y-[18px]">
            {BRAND_STORY_PARAGRAPHS.map((paragraph, idx) => (
              <p
                key={idx}
                className="brand-paragraph text-[15.5px] font-normal leading-[1.8] text-[#60656B] sm:text-[16px] lg:text-[16.5px]"
              >
                {paragraph}
              </p>
            ))}
          </div>

          {/* Subtle Horizontal Divider Above Final Statement */}
          <span
            aria-hidden="true"
            className="brand-philosophy-divider mx-auto my-4 block h-px w-20 origin-center bg-[#38834B]/40 will-change-transform"
          />

          {/* Highlighted Final Brand Philosophy */}
          <p
            style={{ fontFamily: '"Cormorant Garamond", serif' }}
            className="brand-closing-philosophy w-full text-[21px] font-semibold italic leading-[1.45] text-[#243B60] sm:text-[23px] lg:text-[25px]"
          >
            {CLOSING_PHILOSOPHY}
          </p>

          {/* Bottom Editorial Signature */}
          <div className="mt-4 flex flex-col items-center">
            <span
              aria-hidden="true"
              className="brand-signature-line h-8 w-px origin-top bg-[#38834B] will-change-transform"
            />
            <p className="brand-signature-text mt-2.5 text-[11.5px] font-semibold uppercase tracking-[2.5px] text-[#243B60] sm:text-xs">
              PASSION. PRECISION. PROGRESS.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default StoryIntro;
