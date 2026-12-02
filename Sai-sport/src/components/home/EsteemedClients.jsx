import { useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const CLIENT_LOGOS = [
  { id: 1, name: "Montfort Inter College Lucknow", src: "/images/clients/client-01.webp" },
  { id: 2, name: "HP Gas", src: "/images/clients/client-02.webp" },
  { id: 3, name: "MRF", src: "/images/clients/client-03.webp" },
  { id: 4, name: "St. Francis' College", src: "/images/clients/client-04.webp" },
  { id: 5, name: "University of Lucknow", src: "/images/clients/client-05.webp" },
  { id: 6, name: "Prantiya Rakshak Dal", src: "/images/clients/client-06.webp" },
  { id: 7, name: "IndianOil", src: "/images/clients/client-07.webp" },
  { id: 8, name: "Central Bureau of Investigation", src: "/images/clients/client-08.webp" },
  { id: 9, name: "Navodaya Vidyalaya Samiti", src: "/images/clients/client-09.webp" },
  { id: 10, name: "IIM Lucknow", src: "/images/clients/client-10.webp" },
  { id: 11, name: "Indian Army", src: "/images/clients/client-11.webp" },
  { id: 12, name: "Sports Authority of India", src: "/images/clients/client-12.webp" },
  { id: 13, name: "Indian Railways", src: "/images/clients/client-13.webp" },
  { id: 14, name: "Government of Uttar Pradesh", src: "/images/clients/client-14.webp" },
  { id: 15, name: "Christ Church College Lucknow", src: "/images/clients/client-15.webp" },
  { id: 16, name: "City Montessori School", src: "/images/clients/client-16.webp" },
  { id: 17, name: "Decathlon", src: "/images/clients/client-17.webp" },
  { id: 18, name: "Lucknow Municipal Corporation", src: "/images/clients/client-18.webp" },
  { id: 19, name: "National Cadet Corps", src: "/images/clients/client-19.webp" },
  { id: 20, name: "Uttar Pradesh Police", src: "/images/clients/client-20.webp" },
  { id: 21, name: "Election Commission of India", src: "/images/clients/client-21.webp" },
  { id: 22, name: "Cathedral Senior Secondary School", src: "/images/clients/client-22.webp" },
  { id: 23, name: "Lucknow Metro Rail Corporation", src: "/images/clients/client-23.webp" },
  { id: 24, name: "St. Joseph Group of Institutions", src: "/images/clients/client-24.webp" },
  { id: 25, name: "Saraswati Vidya Mandir", src: "/images/clients/client-25.webp" },
  { id: 26, name: "Lucknow Swachhata Abhiyan", src: "/images/clients/client-26.webp" },
];

const EsteemedClients = () => {
  const sectionRef = useRef(null);
  const marqueeTrackRef = useRef(null);
  const marqueeTweenRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const select = gsap.utils.selector(sectionRef);

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 88%",
            once: true,
          },
        });

        tl.from(
          select(".esteemed-heading-reveal"),
          {
            yPercent: 100,
            duration: 0.75,
            stagger: 0.12,
            ease: "power3.out",
          },
          0
        );

        tl.from(
          select(".esteemed-fade-up"),
          {
            y: 16,
            opacity: 0,
            duration: 0.65,
            stagger: 0.1,
            ease: "power3.out",
          },
          0.16
        );

        if (marqueeTrackRef.current) {
          marqueeTweenRef.current = gsap.to(marqueeTrackRef.current, {
            xPercent: -50,
            duration: 55,
            ease: "none",
            repeat: -1,
          });
        }
      });

      return () => {
        marqueeTweenRef.current?.kill();
        marqueeTweenRef.current = null;
        mm.revert();
      };
    },
    { scope: sectionRef }
  );

  const pauseMarquee = () => {
    marqueeTweenRef.current?.pause();
  };

  const resumeMarquee = () => {
    marqueeTweenRef.current?.resume();
  };

  const handleMarqueeBlur = (event) => {
    if (!event.currentTarget.contains(event.relatedTarget)) {
      resumeMarquee();
    }
  };

  return (
    <section
      ref={sectionRef}
      aria-label="Our Esteemed Clients"
      className="relative overflow-hidden bg-white py-7 md:py-8"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-20">
        {/* Centered Header */}
        <div className="mb-4 text-center">
          <div className="mb-2 overflow-hidden">
            <div className="esteemed-heading-reveal inline-flex items-center justify-center gap-3 will-change-transform">
              <span aria-hidden="true" className="h-[2px] w-8 bg-[#38834B]" />
              <span className="text-xs font-semibold uppercase tracking-[3px] text-[#38834B]">
                OUR ESTEEMED CLIENTS
              </span>
              <span aria-hidden="true" className="h-[2px] w-8 bg-[#38834B]" />
            </div>
          </div>

          <h2 className="font-heading text-[28px] font-extrabold leading-[1.1] tracking-[-0.025em] text-[#243B60] sm:text-[32px] md:text-[36px]">
            <span className="block overflow-hidden pb-[0.06em] -mb-[0.06em]">
              <span className="esteemed-heading-reveal block will-change-transform">
                Trusted by the Best.
              </span>
            </span>
          </h2>

          <p className="esteemed-fade-up mx-auto mt-2 max-w-[56ch] text-sm leading-relaxed text-[#60656B] md:text-[15px]">
            Building lasting relationships across industries, institutions, and
            organizations.
          </p>
        </div>

        {/* Seamless Horizontal Logo Marquee */}
        <div
          role="region"
          aria-label="Client logos"
          onMouseEnter={pauseMarquee}
          onMouseLeave={resumeMarquee}
          onFocus={pauseMarquee}
          onBlur={handleMarqueeBlur}
          className="esteemed-fade-up relative overflow-hidden border-y border-[#243B60]/12 py-2.5 md:py-3 motion-reduce:overflow-x-auto"
        >
          {/* Left & Right Edge Fade Masks */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-linear-to-r from-white to-transparent sm:w-16 lg:w-20 motion-reduce:hidden"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-linear-to-l from-white to-transparent sm:w-16 lg:w-20 motion-reduce:hidden"
          />

          <div
            ref={marqueeTrackRef}
            className="flex w-max items-center will-change-transform"
          >
            {/* Primary Logo Track */}
            <ul className="flex shrink-0 items-center gap-2 pr-2 sm:gap-2.5 sm:pr-2.5 lg:gap-2 lg:pr-2">
              {CLIENT_LOGOS.map((client) => (
                <li key={client.id} className="shrink-0">
                  <div
                    tabIndex={0}
                    aria-label={client.name}
                    className="group flex h-[88px] w-[136px] items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38834B] sm:h-[104px] sm:w-[165px] lg:h-[120px] lg:w-[190px]"
                  >
                    <img
                      src={client.src}
                      alt={client.name}
                      loading="lazy"
                      decoding="async"
                      width={360}
                      height={240}
                      className="h-[68px] w-auto max-w-[120px] object-contain transition-transform duration-300 ease-out group-hover:scale-[1.08] group-focus-visible:scale-[1.08] motion-reduce:transition-none motion-reduce:group-hover:scale-100 sm:h-[80px] sm:max-w-[140px] lg:h-[94px] lg:max-w-[158px]"
                    />
                  </div>
                </li>
              ))}
            </ul>

            {/* Seamless Loop Duplicate Track */}
            <ul
              aria-hidden="true"
              className="flex shrink-0 items-center gap-2 pr-2 sm:gap-2.5 sm:pr-2.5 lg:gap-2 lg:pr-2 motion-reduce:hidden"
            >
              {CLIENT_LOGOS.map((client) => (
                <li key={`dup-${client.id}`} className="shrink-0">
                  <div className="group flex h-[88px] w-[136px] items-center justify-center sm:h-[104px] sm:w-[165px] lg:h-[120px] lg:w-[190px]">
                    <img
                      src={client.src}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      width={360}
                      height={240}
                      className="h-[68px] w-auto max-w-[120px] object-contain transition-transform duration-300 ease-out group-hover:scale-[1.08] sm:h-[80px] sm:max-w-[140px] lg:h-[94px] lg:max-w-[158px]"
                    />
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Centered CTA */}
        {/* <div className="esteemed-fade-up mt-3.5 text-center">
          <Link
            to="/clients"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-[#243B60] transition-colors duration-200 hover:text-[#38834B]"
          >
            <span className="relative py-0.5 after:content-[''] after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-full after:origin-left after:scale-x-0 after:bg-[#38834B] after:transition-transform after:duration-300 group-hover:after:scale-x-100">
              View All Clients
            </span>
            <ArrowUpRight
              size={17}
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Link>
        </div> */}
      </div>
    </section>
  );
};

export default EsteemedClients;
