"use client";

import React, { useEffect, useState } from "react";
import { motion, useScroll } from "framer-motion";

const DesktopScrollIndicator = () => {
  const { scrollYProgress } = useScroll();
  return (
    <div style={{ position: "fixed", top: "0", left: "0", zIndex: "9999999" }}>
      <motion.div
        className="progress-bar"
        style={{ scaleX: scrollYProgress }}
      />
    </div>
  );
};

const ScrollIndicatior = () => {
  const [isMobile, setIsMobile] = useState(true);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 767px)");
    const updateViewport = (event) => setIsMobile(event.matches);
    updateViewport(mediaQuery);
    mediaQuery.addEventListener("change", updateViewport, { passive: true });
    return () => mediaQuery.removeEventListener("change", updateViewport);
  }, []);

  return isMobile ? null : <DesktopScrollIndicator />;
};

export default ScrollIndicatior;
