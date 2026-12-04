import { useEffect, useLayoutEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";

import Home from "./pages/Home";
import About from "./pages/About";
import OurStory from "./pages/OurStory";
import Director from "./pages/Director";
import MissionVision from "./pages/MissionVision";
import Product from "./pages/Product";
import ProductDetails from "./pages/ProductDetails";
import Contact from "./pages/Contact";
import { getLenis, useLenis } from "./hooks/useLenis";

gsap.registerPlugin(ScrollTrigger);

/**
 * Resets scroll synchronously before new route children run their layout effects
 * so ScrollTrigger instances initialize at top=0 rather than the prior page's scroll offset.
 */
const RouteScrollReset = () => {
  useLayoutEffect(() => {
    const lenis = getLenis();
    if (lenis) {
      lenis.scrollTo(0, { immediate: true, force: true });
    }
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    let innerRafId = 0;
    const outerRafId = requestAnimationFrame(() => {
      innerRafId = requestAnimationFrame(() => {
        ScrollTrigger.refresh();
      });
    });

    return () => {
      cancelAnimationFrame(outerRafId);
      if (innerRafId) cancelAnimationFrame(innerRafId);
    };
  }, []);

  return null;
};

function App() {
  useLenis();
  const { pathname } = useLocation();
  const isHomePage = pathname === "/";

  return (
    <>
      <Navbar />
      <RouteScrollReset key={pathname} />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/about/our-story" element={<OurStory />} />
        <Route path="/about/directors-message" element={<Director />} />
        <Route path="/about/mission-vision" element={<MissionVision />} />
        <Route path="/products" element={<Product />} />
        <Route path="/products/:id" element={<ProductDetails />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

      {!isHomePage && <Footer />}
    </>
  );
}

export default App;
