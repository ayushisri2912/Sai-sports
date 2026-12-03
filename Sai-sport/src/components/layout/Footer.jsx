import { useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowUp, ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { getLenis } from "../../hooks/useLenis";
import { selectInScope, useGsapContext } from "../../hooks/useGsapContext";

gsap.registerPlugin(ScrollTrigger);

const QUICK_LINKS = [
  { name: "Home", path: "/" },
  { name: "About Us", path: "/about" },
  { name: "Products", path: "/products" },
  { name: "Clients", path: "/clients" },
  { name: "Blog", path: "/blog" },
  { name: "Career", path: "/career" },
];

const PRODUCT_LINKS = [
  { name: "Sportswear", path: "/products?category=sportswear" },
  { name: "Team Jerseys", path: "/products?category=team-jerseys" },
  { name: "School Uniforms", path: "/products?category=school" },
  { name: "Corporate Uniforms", path: "/products?category=corporate" },
  { name: "Industrial Workwear", path: "/products?category=industrial" },
  { name: "Hospitality Apparel", path: "/products?category=hospitality" },
];

const NAV_LINK_CLASS =
  "inline-block py-0.5 text-[14.5px] leading-[1.45] text-[#B7C3CF] transition-all duration-250 hover:translate-x-1 hover:text-[#70B88A] focus:outline-none focus-visible:text-[#70B88A] motion-reduce:transition-none motion-reduce:hover:translate-x-0";

const COLUMN_HEADING_CLASS =
  "font-heading mb-3.5 text-[15.5px] font-semibold tracking-[0.01em] text-white";

const SOCIAL_ITEMS = [
  {
    name: "Facebook",
    href: "#facebook",
    icon: (
      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current" aria-hidden="true">
        <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5h1.6V4.9c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1V11H7.7v3h2.6v8h3.2z" />
      </svg>
    ),
  },
  {
    name: "Instagram",
    href: "#instagram",
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="h-3.5 w-3.5 fill-none stroke-current"
        strokeWidth="2"
        aria-hidden="true"
      >
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" className="fill-current stroke-none" />
      </svg>
    ),
  },
  {
    name: "LinkedIn",
    href: "#linkedin",
    icon: (
      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current" aria-hidden="true">
        <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
      </svg>
    ),
  },
  {
    name: "YouTube",
    href: "#youtube",
    icon: (
      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current" aria-hidden="true">
        <path d="M21.58 7.19a2.75 2.75 0 0 0-1.94-1.95C17.93 4.78 12 4.78 12 4.78s-5.93 0-7.64.46a2.75 2.75 0 0 0-1.94 1.95C2 8.91 2 12.5 2 12.5s0 3.59.42 5.31a2.75 2.75 0 0 0 1.94 1.95c1.71.46 7.64.46 7.64.46s5.93 0 7.64-.46a2.75 2.75 0 0 0 1.94-1.95C22 16.09 22 12.5 22 12.5s0-3.59-.42-5.31ZM10 15.75V9.25L15.5 12.5 10 15.75Z" />
      </svg>
    ),
  },
];

const Footer = () => {
  const footerRef = useRef(null);
  const currentYear = new Date().getFullYear();

  useGsapContext(footerRef, (footerEl) => {
    const topEl = selectInScope(footerEl, ".footer-top");
    const cols = selectInScope(footerEl, ".footer-col");

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: footerEl,
        start: "top 88%",
        once: true,
      },
    });

    if (topEl.length) {
      tl.from(topEl, {
        y: 16,
        opacity: 0,
        duration: 0.6,
        ease: "power3.out",
      });
    }
    if (cols.length) {
      tl.from(
        cols,
        {
          y: 18,
          opacity: 0,
          duration: 0.6,
          stagger: 0.08,
          ease: "power3.out",
        },
        0.1
      );
    }
  });

  const handleBackToTop = () => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const lenis = getLenis();
    if (lenis) {
      lenis.scrollTo(0, { immediate: prefersReducedMotion });
      return;
    }

    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  return (
    <footer
      ref={footerRef}
      className="w-full overflow-hidden bg-[#142438] text-[#B7C3CF]"
    >
      <div className="site-container pt-7 pb-7 lg:pt-8 lg:pb-8">
        {/* Compact Top Introductory Band */}
        <div className="footer-top flex items-center justify-between gap-4 border-b border-[#354558] pb-5">
          <p className="font-heading text-[20px] font-semibold leading-[1.25] tracking-[-0.02em] sm:text-[22px] lg:text-[24px]">
            <span className="block text-white">Built for Performance.</span>
            <span className="block text-[#70B88A]">Made for Everyone.</span>
          </p>

          <Link
            to="/contact"
            aria-label="Contact Us"
            className="group relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full border border-[#354558] text-white transition-colors duration-300 hover:border-[#38834B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#70B88A] motion-reduce:transition-none"
          >
            <span
              aria-hidden="true"
              className="absolute inset-0 scale-0 rounded-full bg-[#38834B] transition-transform duration-300 ease-out group-hover:scale-100 group-focus-visible:scale-100 motion-reduce:transition-none"
            />
            <ArrowUpRight
              size={19}
              strokeWidth={1.75}
              aria-hidden="true"
              className="relative z-10 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0"
            />
          </Link>
        </div>

        {/* Four-Column Main Footer */}
        <div className="grid grid-cols-1 items-start gap-y-7 pt-6 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-7 lg:grid-cols-[1.3fr_0.85fr_0.95fr_1.3fr] lg:gap-x-8">
          {/* Column 1 — Brand */}
          <div className="footer-col">
            <Link
              to="/"
              aria-label="Sai Sports India Home"
              className="inline-block focus:outline-none focus-visible:ring-2 focus-visible:ring-[#70B88A]"
            >
              {/* Cropped frame trims transparent padding and renders light-compatible logo on dark navy */}
              <span className="relative block aspect-[1652/436] w-[165px] overflow-hidden sm:w-[175px]">
                <img
                  src="/images/logo/logo.png"
                  alt="Sai Sports India"
                  className="absolute -left-[16%] -top-[32.3%] h-auto w-[131%] max-w-none brightness-0 invert"
                />
              </span>
            </Link>

            <p className="mt-3 max-w-[30ch] text-[14px] leading-[1.6] text-[#B7C3CF]">
              Crafting quality sportswear and customized uniforms since 2003.
            </p>

            <div className="mt-4 flex items-center gap-2.5">
              {SOCIAL_ITEMS.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  onClick={(event) => event.preventDefault()}
                  aria-label={social.name}
                  className="group relative flex h-9 w-9 items-center justify-center overflow-hidden rounded-full border border-[#354558] text-[#B7C3CF] transition-colors duration-300 hover:border-[#38834B] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#70B88A] motion-reduce:transition-none"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 scale-0 rounded-full bg-[#38834B] transition-transform duration-300 ease-out group-hover:scale-100 group-focus-visible:scale-100 motion-reduce:transition-none"
                  />
                  <span className="relative z-10">{social.icon}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Column 2 — Quick Links */}
          <div className="footer-col">
            <h3 className={COLUMN_HEADING_CLASS}>
              Quick Links
              <span
                aria-hidden="true"
                className="mt-1.5 block h-[2px] w-6 bg-[#38834B]"
              />
            </h3>

            <ul className="flex flex-col gap-1.5">
              {QUICK_LINKS.map((item) => (
                <li key={item.name}>
                  <Link to={item.path} className={NAV_LINK_CLASS}>
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 — Our Products */}
          <div className="footer-col">
            <h3 className={COLUMN_HEADING_CLASS}>
              Our Products
              <span
                aria-hidden="true"
                className="mt-1.5 block h-[2px] w-6 bg-[#38834B]"
              />
            </h3>

            <ul className="flex flex-col gap-1.5">
              {PRODUCT_LINKS.map((item) => (
                <li key={item.name}>
                  <Link to={item.path} className={NAV_LINK_CLASS}>
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 — Get in Touch */}
          <div className="footer-col">
            <h3 className={COLUMN_HEADING_CLASS}>
              Get in Touch
              <span
                aria-hidden="true"
                className="mt-1.5 block h-[2px] w-6 bg-[#38834B]"
              />
            </h3>

            <ul className="flex flex-col gap-2.5 text-[14.5px] leading-[1.55] text-[#B7C3CF]">
              <li className="flex items-start gap-2.5">
                <Phone
                  size={16}
                  strokeWidth={1.75}
                  aria-hidden="true"
                  className="mt-1 shrink-0 text-[#70B88A]"
                />
                <a href="tel:+919335907252" className={NAV_LINK_CLASS}>
                  +91 9335907252
                </a>
              </li>

              <li className="flex items-start gap-2.5">
                <Mail
                  size={16}
                  strokeWidth={1.75}
                  aria-hidden="true"
                  className="mt-1 shrink-0 text-[#70B88A]"
                />
                <a
                  href="mailto:puri.saisports@gmail.com"
                  className={`${NAV_LINK_CLASS} break-all sm:break-normal`}
                >
                  puri.saisports@gmail.com
                </a>
              </li>

              <li className="flex items-start gap-2.5">
                <MapPin
                  size={16}
                  strokeWidth={1.75}
                  aria-hidden="true"
                  className="mt-1 shrink-0 text-[#70B88A]"
                />
                <span>
                  Shop No. L-01, Tej Kumar Plaza, 1 T.N. Road, Lucknow, Uttar
                  Pradesh – 226001
                </span>
              </li>
            </ul>

            <div className="mt-3 flex flex-wrap items-center gap-5 pl-[26px]">
              <Link to="/contact" className={NAV_LINK_CLASS}>
                Contact Us
              </Link>

              <Link
                to="/contact#directions"
                className={`${NAV_LINK_CLASS} inline-flex items-center gap-1`}
              >
                <span>Get Directions</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Darker Navy Bottom Copyright Bar */}
      <div className="w-full border-t border-[#354558]/70 bg-[#0D1929] text-[#B7C3CF]">
        <div className="site-container flex min-h-[52px] flex-wrap items-center justify-between gap-3 py-2.5 text-[13.5px]">
          <p>Copyright &copy; {currentYear} Sai Sports India.</p>

          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <Link
              to="/admin-login"
              className="text-[#B7C3CF] transition-colors duration-250 hover:text-[#70B88A] focus:outline-none focus-visible:text-[#70B88A]"
            >
              Admin Login
            </Link>

            <span>Designed by Code Crafter.</span>

            <button
              type="button"
              onClick={handleBackToTop}
              aria-label="Back to top"
              className="group relative flex h-8 w-8 items-center justify-center overflow-hidden rounded-full border border-[#354558] text-white transition-colors duration-300 hover:border-[#38834B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#70B88A] motion-reduce:transition-none"
            >
              <span
                aria-hidden="true"
                className="absolute inset-0 scale-0 rounded-full bg-[#38834B] transition-transform duration-300 ease-out group-hover:scale-100 group-focus-visible:scale-100 motion-reduce:transition-none"
              />
              <ArrowUp size={15} className="relative z-10" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
