"use client";

import useIsMobileStore from "@/stores/isMobileStore";
import { useEffect } from "react";
import { Toaster } from "react-hot-toast";

export default function LenisScroll() {
  const setIsMobile = useIsMobileStore((state) => state.setIsMobile);

  useEffect(() => {
    // Skip if running on server
    if (typeof window === "undefined") return;

    const mediaQuery = window.matchMedia("(max-width: 767px)");
    let lenis;
    let frame = 0;
    let disposed = false;

    const stopLenis = () => {
      if (frame) window.cancelAnimationFrame(frame);
      frame = 0;
      lenis?.destroy();
      lenis = undefined;
    };

    const startLenis = async () => {
      const { default: Lenis } = await import("@studio-freight/lenis");
      if (disposed || mediaQuery.matches || lenis) return;
      lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: "vertical",
        gestureOrientation: "vertical",
        smoothWheel: true,
        wheelMultiplier: 1,
        smoothTouch: false,
      });
      const raf = (time) => {
        lenis?.raf(time);
        frame = window.requestAnimationFrame(raf);
      };
      frame = window.requestAnimationFrame(raf);
    };

    const handleMediaQueryChange = (event) => {
      setIsMobile(event.matches);
      if (event.matches) stopLenis();
      else startLenis();
    };

    setIsMobile(mediaQuery.matches);
    mediaQuery.addEventListener("change", handleMediaQueryChange, { passive: true });
    if (!mediaQuery.matches) startLenis();

    return () => {
      disposed = true;
      stopLenis();
      mediaQuery.removeEventListener("change", handleMediaQueryChange);
    };
  }, [setIsMobile]);

  return <Toaster />;
}
