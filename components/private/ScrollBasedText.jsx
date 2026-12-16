import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const VelocityScroll = dynamic(() => import("@/components/magicui/scroll-based-velocity").then((module) => module.VelocityScroll));

export function ScrollBasedText() {
  const [isMobile, setIsMobile] = useState(true);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 767px)");
    const updateViewport = (event) => setIsMobile(event.matches);
    updateViewport(mediaQuery);
    mediaQuery.addEventListener("change", updateViewport, { passive: true });
    return () => mediaQuery.removeEventListener("change", updateViewport);
  }, []);

  return (
    <div className="scroll_identity_band py-[2rem] md:py-[6rem]">
      <div className="scroll_identity_intro">
        <span>Identity Band</span>
      </div>
      {isMobile ? (
        <p className="scroll_identity_text scroll_identity_static">
          • Developer • Designer • Freelancer • Automater •
        </p>
      ) : (
        <VelocityScroll
          text="• Developer • Designer • Freelancer • Automater"
          nText="Developer • Designer • Freelancer • Automater •"
          default_velocity={2}
          className="scroll_identity_text font-display text-center text-4xl font-bold tracking-[-0.02em] text-black drop-shadow-sm dark:text-white md:text-7xl md:leading-[5rem]"
        />
      )}
    </div>
  );
}
