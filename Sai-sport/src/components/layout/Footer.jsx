import { useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

import { getLenis } from "../../hooks/useLenis";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const COMPANY_LINKS = [
  { name: "Home", path: "/" },
  { name: "About Us", path: "/about" },
  { name: "Overview", path: "/overview" },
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

const LINK_CLASS =
  "relative inline-block py-0.5 text-[14px] text-[#4B5550] hover:text-[#38834B] transition-colors duration-200 after:content-[''] after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-full after:bg-[#38834B] after:origin-left after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-300 motion-reduce:after:transition-none";

const SOCIAL_ITEMS = [
  {
    name: "Facebook",
    href: "#facebook",
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
        <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5h1.6V4.9c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1V11H7.7v3h2.6v8h3.2z" />
      </svg>
    ),
  },
  {
    name: "Instagram",
    href: "#instagram",
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4 fill-none stroke-current" strokeWidth="2" aria-hidden="true">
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
      <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
        <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
      </svg>
    ),
  },
  {
    name: "YouTube",
    href: "#youtube",
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
        <path d="M21.58 7.19a2.75 2.75 0 0 0-1.94-1.95C17.93 4.78 12 4.78 12 4.78s-5.93 0-7.64.46a2.75 2.75 0 0 0-1.94 1.95C2 8.91 2 12.5 2 12.5s0 3.59.42 5.31a2.75 2.75 0 0 0 1.94 1.95c1.71.46 7.64.46 7.64.46s5.93 0 7.64-.46a2.75 2.75 0 0 0 1.94-1.95C22 16.09 22 12.5 22 12.5s0-3.59-.42-5.31ZM10 15.75V9.25L15.5 12.5 10 15.75Z" />
      </svg>
    ),
  },
];

const Footer = () => {
  const footerRef = useRef(null);
  const currentYear = new Date().getFullYear();

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
      }

      const select = gsap.utils.selector(footerRef);

      gsap.from(select(".footer-col"), {
        y: 22,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: footerRef.current,
          start: "top 92%",
          once: true,
        },
      });
    },
    { scope: footerRef }
  );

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
      className="w-full rounded-t-[24px] bg-[#E3E9E6] pt-[32px] pb-[16px] text-[#4B5550]"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20">
        {/* Four-Column Content */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.25fr_0.85fr_0.95fr_1.35fr] gap-y-7 sm:gap-x-8 lg:gap-0">
          {/* Column 1 — Brand */}
          <div className="footer-col lg:pr-8 flex flex-col justify-between">
            <div>
              <Link to="/" className="inline-block">
                <img
                  src="/images/logo/logo.png"
                  alt="Sai Sports India"
                  className="w-[155px] h-auto object-contain"
                />
              </Link>

              <p className="mt-3 text-[14px] leading-relaxed text-[#4B5550] max-w-[28ch]">
                Crafting quality sportswear and customized uniforms since 2003.
              </p>
            </div>

            <div className="mt-4 flex items-center gap-3.5">
              {SOCIAL_ITEMS.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  onClick={(event) => event.preventDefault()}
                  aria-label={social.name}
                  className="text-[#243B60] hover:text-[#38834B] transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38834B]"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Column 2 — Company */}
          <div className="footer-col lg:border-l lg:border-[#B7C5BF] lg:px-8">
            <h3 className="font-heading text-[16px] lg:text-[17px] font-bold text-[#243B60] mb-3">
              Company
            </h3>

            <ul className="space-y-1.5">
              {COMPANY_LINKS.map((item) => (
                <li key={item.name}>
                  <Link to={item.path} className={LINK_CLASS}>
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 — Our Products */}
          <div className="footer-col lg:border-l lg:border-[#B7C5BF] lg:px-8">
            <h3 className="font-heading text-[16px] lg:text-[17px] font-bold text-[#243B60] mb-3">
              Our Products
            </h3>

            <ul className="space-y-1.5">
              {PRODUCT_LINKS.map((item) => (
                <li key={item.name}>
                  <Link to={item.path} className={LINK_CLASS}>
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 — Get in Touch */}
          <div className="footer-col lg:border-l lg:border-[#B7C5BF] lg:pl-8">
            <h3 className="font-heading text-[16px] lg:text-[17px] font-bold text-[#243B60] mb-3">
              Get in Touch
            </h3>

            <div className="space-y-2 text-[14px]">
              <p>
                <span className="font-medium text-[#243B60]">Phone: </span>
                <a href="tel:+919335907252" className={LINK_CLASS}>
                  +91 9335907252
                </a>
              </p>

              <p>
                <span className="font-medium text-[#243B60]">Email: </span>
                <a href="mailto:puri.saisports@gmail.com" className={LINK_CLASS}>
                  puri.saisports@gmail.com
                </a>
              </p>

              <p className="leading-snug text-[#4B5550]">
                <span className="font-medium text-[#243B60]">Address: </span>
                Shop No. L-01, Tej Kumar Plaza, 1 T.N. Road, Lucknow, Uttar
                Pradesh – 226001
              </p>

              <div className="pt-1 flex flex-wrap items-center gap-5">
                <Link to="/contact" className={LINK_CLASS}>
                  Contact Us
                </Link>

                <Link
                  to="/contact#directions"
                  className={`${LINK_CLASS} inline-flex items-center gap-1`}
                >
                  <span>Get Directions</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Horizontal Divider */}
        <div className="mt-5 mb-3 h-px w-full bg-[#B7C5BF]" />

        {/* Bottom Legal & Back to Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 text-[13px] text-[#4B5550]">
          <p>Copyright &copy; {currentYear} Sai Sports India.</p>

          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <Link to="/admin-login" className={`${LINK_CLASS} text-[13px]`}>
              Admin Login
            </Link>

            <span>Designed by Code Crafter.</span>

            <button
              type="button"
              onClick={handleBackToTop}
              aria-label="Back to top"
              className="w-8 h-8 rounded-full border border-[#B7C5BF] text-[#243B60] hover:bg-[#38834B] hover:border-[#38834B] hover:text-white flex items-center justify-center transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38834B]"
            >
              <ArrowUp size={15} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
