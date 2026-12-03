import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { DIRECTOR_INTRO_DATA } from "../../data/directorData";
import { selectInScope, useGsapContext } from "../../hooks/useGsapContext";

gsap.registerPlugin(ScrollTrigger);

const DirectorIntroduction = () => {
  const sectionRef = useRef(null);

  useGsapContext(sectionRef, (sectionEl) => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionEl,
        start: "top 82%",
        once: true,
      },
    });

    const eyebrowText = selectInScope(sectionEl, ".dir-intro-eyebrow-text");
    const eyebrowLine = selectInScope(sectionEl, ".dir-intro-eyebrow-line");
    const headingPrimary = selectInScope(
      sectionEl,
      ".dir-intro-heading-primary"
    );
    const headingAccent = selectInScope(sectionEl, ".dir-intro-heading-accent");
    const lineReveal = selectInScope(sectionEl, ".dir-intro-line-reveal");
    const divider = selectInScope(sectionEl, ".dir-intro-divider");
    const signature = selectInScope(sectionEl, ".dir-intro-signature");

    if (eyebrowText.length) {
      tl.from(eyebrowText, { opacity: 0, duration: 0.65, ease: "power3.out" });
    }
    if (eyebrowLine.length) {
      tl.from(
        eyebrowLine,
        { scaleX: 0, duration: 0.7, ease: "power3.out" },
        0.05
      );
    }
    if (headingPrimary.length) {
      tl.from(
        headingPrimary,
        { yPercent: 108, duration: 0.8, ease: "power3.out" },
        0.1
      );
    }
    if (headingAccent.length) {
      tl.from(
        headingAccent,
        { yPercent: 108, duration: 0.85, ease: "power3.out" },
        0.2
      );
    }
    if (lineReveal.length) {
      tl.from(
        lineReveal,
        { yPercent: 108, opacity: 0, duration: 0.75, ease: "power3.out" },
        0.32
      );
    }
    if (divider.length) {
      tl.from(
        divider,
        { scaleY: 0, duration: 0.65, ease: "power3.out" },
        0.44
      );
    }
    if (signature.length) {
      tl.from(
        signature,
        { y: 10, opacity: 0, duration: 0.65, ease: "power3.out" },
        0.56
      );
    }
  });

  return (
    <section
      ref={sectionRef}
      aria-label="Founder Introduction"
      className="w-full overflow-hidden bg-white pt-10 pb-9 md:pt-12 md:pb-9"
    >
      <div className="site-container flex flex-col items-center text-center">
        {/* Centered Eyebrow */}
        <div className="mb-3.5 flex items-center justify-center gap-3.5 sm:gap-4">
          <span
            aria-hidden="true"
            className="dir-intro-eyebrow-line h-px w-9 origin-right bg-[#38834B] sm:w-10 will-change-transform"
          />
          <span className="dir-intro-eyebrow-text text-[12px] font-semibold uppercase tracking-[3px] text-[#38834B]">
            {DIRECTOR_INTRO_DATA.eyebrow}
          </span>
          <span
            aria-hidden="true"
            className="dir-intro-eyebrow-line h-px w-9 origin-left bg-[#38834B] sm:w-10 will-change-transform"
          />
        </div>

        {/* Two-Line Editorial Heading (Extra Bottom Padding for Italic Descenders) */}
        <h2 className="text-center">
          <span className="block overflow-hidden pb-1">
            <span className="dir-intro-heading-primary font-heading block text-[32px] font-medium leading-[1.12] tracking-[-0.025em] text-[#243B60] sm:text-[40px] md:text-[46px] lg:text-[50px] will-change-transform">
              {DIRECTOR_INTRO_DATA.headingPrimary}
            </span>
          </span>
          <span className="block overflow-hidden pb-3.5">
            <span
              style={{ fontFamily: '"Cormorant Garamond", serif' }}
              className="dir-intro-heading-accent block text-[38px] font-medium italic leading-[1.3] tracking-[-0.01em] text-[#38834B] sm:text-[46px] md:text-[52px] lg:text-[56px] will-change-transform"
            >
              {DIRECTOR_INTRO_DATA.headingAccent}
            </span>
          </span>
        </h2>

        {/* Centered Masked Paragraph Reveal */}
        <div className="mt-2.5 max-w-[850px] overflow-hidden pb-1">
          <p className="dir-intro-line-reveal text-[15.5px] font-normal leading-[1.7] text-[#60656B] sm:text-[16.5px] lg:text-[17px] will-change-transform">
            {DIRECTOR_INTRO_DATA.description}
          </p>
        </div>

        {/* Compact Vertical Divider & Signature */}
        <div className="mt-5 flex flex-col items-center">
          <span
            aria-hidden="true"
            className="dir-intro-divider h-5 w-px origin-top bg-[#38834B] will-change-transform"
          />
          <p className="dir-intro-signature mt-2.5 text-[11.5px] font-medium uppercase tracking-[2.5px] text-[#243B60] sm:text-xs">
            {DIRECTOR_INTRO_DATA.signature}
          </p>
        </div>
      </div>
    </section>
  );
};

export default DirectorIntroduction;
