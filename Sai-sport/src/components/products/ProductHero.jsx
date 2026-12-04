import { useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowDownRight } from "lucide-react";
import gsap from "gsap";

import { getLenis } from "../../hooks/useLenis";
import { selectInScope, useGsapContext } from "../../hooks/useGsapContext";

const DEFAULT_BREADCRUMBS = [
  { label: "Home", path: "/" },
  { label: "Products" },
];

/**
 * Asymmetric split editorial hero with a compact breadcrumb strip for the Products page.
 */
const ProductHero = ({
  eyebrow = "01 — THE COLLECTION",
  headingLineOne = "DESIGNED TO",
  headingLineTwo = "PERFORM.",
  description = "From the field to the workplace. Apparel crafted for every purpose.",
  ctaLabel = "Explore Collection",
  scrollTargetId = "product-collection",
  image = "/images/product-hero.jpg",
  imageAlt = "Sai Sports India performance sportswear and uniform collection",
  breadcrumbs = DEFAULT_BREADCRUMBS,
}) => {
  const heroRef = useRef(null);

  useGsapContext(
    heroRef,
    (scopeEl) => {
      const eyebrowEl = selectInScope(scopeEl, ".product-hero-eyebrow");
      const headingLines = selectInScope(scopeEl, ".product-hero-line");
      const staggeredItems = selectInScope(scopeEl, ".product-hero-fade-up");
      const imageMask = selectInScope(scopeEl, ".product-hero-image-mask");
      const imageEl = selectInScope(scopeEl, ".product-hero-image");
      const breadcrumbEl = selectInScope(scopeEl, ".product-hero-breadcrumb");

      const tl = gsap.timeline({ delay: 0.05 });

      if (eyebrowEl.length) {
        tl.from(
          eyebrowEl,
          {
            y: 12,
            opacity: 0,
            duration: 0.6,
            ease: "power3.out",
            clearProps: "transform,opacity",
          },
          0
        );
      }

      if (headingLines.length) {
        tl.from(
          headingLines,
          {
            yPercent: 108,
            duration: 0.85,
            stagger: 0.12,
            ease: "power4.out",
            clearProps: "transform",
          },
          0.1
        );
      }

      if (staggeredItems.length) {
        tl.from(
          staggeredItems,
          {
            y: 16,
            opacity: 0,
            duration: 0.7,
            stagger: 0.12,
            ease: "power3.out",
            clearProps: "transform,opacity",
          },
          0.34
        );
      }

      if (imageMask.length) {
        tl.fromTo(
          imageMask,
          { clipPath: "inset(0 100% 0 0)" },
          {
            clipPath: "inset(0 0% 0 0)",
            duration: 1.0,
            ease: "power3.inOut",
            clearProps: "clipPath",
          },
          0.08
        );
      }

      if (imageEl.length) {
        tl.from(
          imageEl,
          {
            scale: 1.06,
            duration: 1.15,
            ease: "power3.out",
            clearProps: "transform",
          },
          0.08
        );
      }

      if (breadcrumbEl.length) {
        tl.from(
          breadcrumbEl,
          {
            opacity: 0,
            duration: 0.5,
            ease: "power2.out",
            clearProps: "opacity",
          },
          0.45
        );
      }
    },
    {
      onReducedMotion: (scopeEl) => {
        const animatedTargets = selectInScope(
          scopeEl,
          ".product-hero-eyebrow, .product-hero-line, .product-hero-fade-up, .product-hero-image-mask, .product-hero-image, .product-hero-breadcrumb"
        );
        if (animatedTargets.length) {
          gsap.set(animatedTargets, { clearProps: "all" });
        }
      },
    }
  );

  const handleExploreClick = () => {
    const target = document.getElementById(scrollTargetId);
    if (!target) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const lenis = getLenis();
    if (lenis) {
      lenis.scrollTo(target, {
        offset: -85,
        immediate: prefersReducedMotion,
      });
      return;
    }

    const top =
      target.getBoundingClientRect().top + window.scrollY - 85;
    window.scrollTo({
      top: Math.max(0, top),
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  return (
    <div ref={heroRef} className="w-full mt-[85px]">
      {/* Asymmetric 43% / 57% Split Hero */}
      <section
        aria-label="Products Hero"
        className="w-full grid grid-cols-1 lg:grid-cols-[43%_57%] lg:h-[400px] bg-[#F1F3EF] overflow-hidden"
      >
        {/* Left Content Column (43%) */}
        <div className="bg-[#F1F3EF] px-5 sm:px-8 lg:pl-16 lg:pr-10 xl:pr-12 py-10 sm:py-12 lg:py-0 flex items-center">
          <div className="w-full max-w-[440px]">
            <p className="product-hero-eyebrow text-[11px] sm:text-xs font-semibold uppercase tracking-[0.22em] text-[#38834B]">
              {eyebrow}
            </p>

            <h1 className="mt-3.5 sm:mt-4 font-heading font-extrabold uppercase text-[34px] sm:text-[42px] lg:text-[42px] xl:text-[50px] leading-[1.02] tracking-[-0.025em]">
              <span className="block overflow-hidden pb-[0.05em] -mb-[0.05em]">
                <span className="product-hero-line block text-[#243B60] will-change-transform">
                  {headingLineOne}
                </span>
              </span>
              <span className="mt-0.5 block overflow-hidden pb-[0.05em] -mb-[0.05em]">
                <span className="product-hero-line block text-[#38834B] will-change-transform">
                  {headingLineTwo}
                </span>
              </span>
            </h1>

            <p className="product-hero-fade-up mt-4 max-w-[370px] text-[14.5px] sm:text-[15.5px] leading-[1.6] text-[#60656B]">
              {description}
            </p>

            <div className="product-hero-fade-up mt-6">
              <button
                type="button"
                onClick={handleExploreClick}
                className="group inline-flex items-center gap-2 py-1 text-[13px] font-semibold uppercase tracking-[0.14em] text-[#243B60] hover:text-[#38834B] transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38834B] focus-visible:ring-offset-4 focus-visible:ring-offset-[#F1F3EF] motion-reduce:transition-none"
              >
                <span className="relative pb-0.5">
                  {ctaLabel}
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-0 h-[1.5px] w-full bg-current origin-left scale-x-100 transition-transform duration-200 group-hover:scale-x-105 motion-reduce:transition-none"
                  />
                </span>
                <ArrowDownRight
                  size={16}
                  strokeWidth={2}
                  aria-hidden="true"
                  className="text-[#38834B] transition-transform duration-250 ease-out group-hover:translate-x-0.5 group-hover:translate-y-0.5 motion-reduce:transition-none motion-reduce:transform-none"
                />
              </button>
            </div>
          </div>
        </div>

        {/* Right Editorial Image Column (57%) */}
        <div className="product-hero-image-mask relative h-[250px] sm:h-[320px] lg:h-full w-full overflow-hidden bg-[#E6EAE4]">
          <img
            src={image}
            alt={imageAlt}
            loading="eager"
            decoding="async"
            className="product-hero-image h-full w-full object-cover object-center will-change-transform"
          />
        </div>
      </section>

      {/* Compact Breadcrumb Strip */}
      <div className="product-hero-breadcrumb w-full bg-white border-b border-[#102638]/[0.08]">
        <nav
          aria-label="Breadcrumb"
          className="site-container py-3"
        >
          <ol className="flex items-center gap-2 text-[12.5px] leading-none">
            {breadcrumbs.map((crumb, idx) => {
              const isLast = idx === breadcrumbs.length - 1;
              return (
                <li key={crumb.label} className="flex items-center gap-2">
                  {idx > 0 && (
                    <span
                      aria-hidden="true"
                      className="text-[#60656B]/50 select-none"
                    >
                      /
                    </span>
                  )}
                  {crumb.path && !isLast ? (
                    <Link
                      to={crumb.path}
                      className="font-medium text-[#60656B] hover:text-[#38834B] transition-colors duration-200 focus:outline-none focus-visible:underline"
                    >
                      {crumb.label}
                    </Link>
                  ) : (
                    <span
                      aria-current={isLast ? "page" : undefined}
                      className="font-semibold text-[#243B60]"
                    >
                      {crumb.label}
                    </span>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>
      </div>
    </div>
  );
};

export default ProductHero;
