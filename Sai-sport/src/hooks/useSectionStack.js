import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Sets up a single curtain-style scroll transition on desktop viewports:
 * pins only the About Sai Sports section (`pinSelector`) while the continuous
 * `curtainRef` wrapper slides naturally upward over it, then unpins for normal
 * document flow through all remaining sections.
 */
export const useSectionStack = ({
  scopeRef,
  curtainRef,
  pinSelector = "#overview",
}) => {
  useGSAP(
    () => {
      const scopeEl = scopeRef?.current;
      const curtainEl = curtainRef?.current;
      if (!scopeEl || !curtainEl) return;

      const pinTarget =
        typeof pinSelector === "string"
          ? scopeEl.querySelector(pinSelector)
          : pinSelector?.current;

      if (!pinTarget) return;

      const mm = gsap.matchMedia();

      mm.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          const trigger = ScrollTrigger.create({
            trigger: pinTarget,
            // Pin once About fills the viewport: top-aligned if it fits, bottom-aligned if taller.
            start: () =>
              pinTarget.offsetHeight > window.innerHeight
                ? "bottom bottom"
                : "top top",
            endTrigger: curtainEl,
            end: "top top",
            pin: pinTarget,
            pinSpacing: false,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            refreshPriority: 1,
          });

          return () => {
            trigger.kill();
          };
        }
      );

      return () => {
        mm.revert();
      };
    },
    { scope: scopeRef }
  );
};
