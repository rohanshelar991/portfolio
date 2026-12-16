"use client";

import { Html, useProgress } from "@react-three/drei";
import useLoaderStore from "@/stores/loader";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

const Preloader = () => {
  const [isMobile, setIsMobile] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";
  const { progress, active } = useProgress();
  const [loading, setIsLoading, setLoadingState] = useLoaderStore((state) => [
    state.loading,
    state.setIsLoading,
    state.setLoadingState,
  ]);

  useEffect(() => {
    // Only control loading on the homepage
    if (!isHome) {
      setLoadingState(false);
      return;
    }

    const mobile = window.matchMedia("(max-width: 767px)").matches;
    if (mobile) {
      setIsMobile(true);
      setIsLoading(100);
      setLoadingState(false);
      document.documentElement.style.overflow = "";
      return;
    }

    // let alreadyLoaded = false;
    // try {
    //   alreadyLoaded = sessionStorage.getItem("models_loaded") === "true";
    // } catch {}

    // if (alreadyLoaded) {
    //   setLoadingState(false);
    //   try {
    //     document.documentElement.style.overflow = "";
    //   } catch {}
    //   return;
    // }

    const pct = Number.isFinite(progress) ? Math.floor(progress) : 0;
    setIsLoading(pct);
    const stillLoading = !(progress >= 100);
    setLoadingState(stillLoading);

    if (stillLoading) {
      try {
        document.documentElement.style.overflow = "hidden";
      } catch {}
    } else {
      try {
        document.documentElement.style.overflow = "";
        // localStorage.setItem("models_loaded", "true");
      } catch {}
    }
  }, [isHome, progress, setIsLoading, setLoadingState]);

  // Only render overlay on homepage and if models not yet loaded
  if (!isHome || isMobile) return null;

  // let alreadyLoaded = false;
  // try {
  //   alreadyLoaded = typeof window !== "undefined" && sessionStorage.getItem("models_loaded") === "true";
  // } catch {}
  // if (alreadyLoaded) return null;

  // Overlay that sits above the app until loading completes
  return (
    <div
      aria-hidden={progress >= 100 ? "true" : "false"}
      className="preloader_overlay fixed top-0 left-0 w-[100vw] h-[100vh] text-[#f4f8fb] flex items-center justify-center z-[9999]"
      style={{ opacity: progress >= 100 ? 0 : 1, pointerEvents: progress >= 100 ? "none" : "auto", transition: "opacity 400ms ease" }}
    >
      <div className="preloader_panel flex flex-col items-center justify-center gap-6">
        <div className="preloader_mark">RS</div>
        <div className="preloader_spinner w-20 h-20 rounded-full border-4 border-white/20 border-t-white animate-spin" />
        <div className="preloader_copy">
          <span>Loading Portfolio Experience</span>
        </div>
        <div className="text-xl font-semibold tracking-wide">
          {Math.floor(progress)}%
        </div>
      </div>
    </div>
  );
};

export default Preloader;

