import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { selectInScope, useGsapContext } from "../../hooks/useGsapContext";

gsap.registerPlugin(ScrollTrigger);

const PurposeSection = () => {
  const sectionRef = useRef(null);

  useGsapContext(sectionRef, (sectionEl) => {
    const eyebrowText = selectInScope(sectionEl, ".purpose-eyebrow-text");
    const eyebrowLine = selectInScope(sectionEl, ".purpose-eyebrow-line");
    const headingPrimary = selectInScope(sectionEl, ".purpose-heading-primary");
    const headingAccent = selectInScope(sectionEl, ".purpose-heading-accent");
    const description = selectInScope(sectionEl, ".purpose-description");
    const divider = selectInScope(sectionEl, ".purpose-divider");

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionEl,
        start: "top 90%",
        once: true,
      },
    });

    if (eyebrowText.length) {
      tl.from(eyebrowText, {
        opacity: 0,
        duration: 0.6,
        ease: "power3.out",
        clearProps: "opacity",
      });
    }
    if (eyebrowLine.length) {
      tl.from(
        eyebrowLine,
        {
          scaleX: 0,
          duration: 0.65,
          ease: "power3.out",
          clearProps: "transform",
        },
        0.05
      );
    }
    if (headingPrimary.length) {
      tl.from(
        headingPrimary,
        {
          yPercent: 108,
          duration: 0.8,
          ease: "power3.out",
          clearProps: "transform",
        },
        0.12
      );
    }
    if (headingAccent.length) {
      tl.from(
        headingAccent,
        {
          yPercent: 108,
          duration: 0.85,
          ease: "power3.out",
          clearProps: "transform",
        },
        0.22
      );
    }
    if (description.length) {
      tl.from(
        description,
        {
          y: 16,
          opacity: 0,
          duration: 0.75,
          ease: "power3.out",
          clearProps: "transform,opacity",
        },
        0.34
      );
    }
    if (divider.length) {
      tl.from(
        divider,
        {
          scaleY: 0,
          duration: 0.65,
          ease: "power3.out",
          clearProps: "transform",
        },
        0.46
      );
    }
  });

  return (
    <section
      ref={sectionRef}
      aria-label="Our Purpose"
      className="w-full overflow-hidden bg-white py-12 md:py-14"
    >
      <div className="site-container flex flex-col items-center text-center">
        {/* Centered Eyebrow */}
        <div className="mb-3.5 flex items-center justify-center gap-3.5 sm:gap-4">
          <span
            aria-hidden="true"
            className="purpose-eyebrow-line h-px w-9 origin-right bg-[#38834B] sm:w-10 will-change-transform"
          />
          <span className="purpose-eyebrow-text text-[12px] font-semibold uppercase tracking-[3px] text-[#38834B]">
            OUR PURPOSE
          </span>
          <span
            aria-hidden="true"
            className="purpose-eyebrow-line h-px w-9 origin-left bg-[#38834B] sm:w-10 will-change-transform"
          />
        </div>

        {/* Two-Line Editorial Heading */}
        <h2 className="text-center">
          <span className="block overflow-hidden pb-1">
            <span className="purpose-heading-primary font-heading block text-[32px] font-medium leading-[1.12] tracking-[-0.025em] text-[#243B60] sm:text-[40px] md:text-[46px] lg:text-[50px] will-change-transform">
              Driven by Purpose.
            </span>
          </span>
          <span className="block overflow-hidden pt-0.5 pb-4">
            <span
              style={{ fontFamily: '"Cormorant Garamond", serif' }}
              className="purpose-heading-accent block text-[38px] font-medium italic leading-[1.3] tracking-[-0.01em] text-[#38834B] sm:text-[46px] md:text-[52px] lg:text-[56px] will-change-transform"
            >
              Inspired by Possibilities.
            </span>
          </span>
        </h2>

        {/* Centered Description */}
        <p className="purpose-description mt-1 max-w-[800px] text-[15.5px] font-normal leading-[1.7] text-[#60656B] sm:text-[16.5px] lg:text-[17px]">
          At Sai Sports India, we believe in empowering individuals through
          quality, innovation, and a commitment to excellence in every stitch.
        </p>

        {/* Small Vertical Green Divider */}
        <span
          aria-hidden="true"
          className="purpose-divider mt-5 block h-7 w-px origin-top bg-[#38834B] will-change-transform"
        />
      </div>
    </section>
  );
};

export default PurposeSection;
