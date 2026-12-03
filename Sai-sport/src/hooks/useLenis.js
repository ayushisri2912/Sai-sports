import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "lenis/dist/lenis.css";

gsap.registerPlugin(ScrollTrigger);

let activeLenis = null;

export const getLenis = () => activeLenis;

/**
 * Initializes a single Lenis smooth-scroll instance synchronized with GSAP ScrollTrigger.
 * Native touch scrolling is preserved on mobile devices (`syncTouch: false`).
 */
export const useLenis = () => {
  useEffect(() => {
    let isDestroyed = false;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      syncTouch: false,
      prevent: () => document.body.style.overflow === "hidden",
    });

    activeLenis = lenis;

    const handleScroll = () => {
      if (!isDestroyed) {
        ScrollTrigger.update();
      }
    };

    const handleTick = (time) => {
      if (!isDestroyed) {
        lenis.raf(time * 1000);
      }
    };

    lenis.on("scroll", handleScroll);
    gsap.ticker.add(handleTick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      isDestroyed = true;
      gsap.ticker.remove(handleTick);
      lenis.off("scroll", handleScroll);
      lenis.destroy();
      if (activeLenis === lenis) {
        activeLenis = null;
      }
    };
  }, []);
};
