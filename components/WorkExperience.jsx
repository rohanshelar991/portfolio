"use client";

import React, { useEffect, useRef, useMemo } from "react";
import { motion } from "framer-motion";
import { experience } from "@/constants";
import { useResponsiveJSX } from "@/hooks/useResponsiveJSX";
import { cn } from "@/lib/utils";

const WorkExperience = () => {
  const sectionRef = useRef(null);
  const triggerRef = useRef(null);
  const headerRef = useRef(null);
  const breakpoint = useResponsiveJSX([425]);
  const isMobile = breakpoint === 0;
  const itemWidth = isMobile ? 360 : 480; // Width of each experience item
  const totalWidth = useMemo(() => experience.length * itemWidth, [itemWidth]);

  useEffect(() => {
    if (window.matchMedia("(max-width: 767px)").matches) return;

    let cancelled = false;
    let pin;
    let headerPin;
    const setupDesktopScroll = async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/dist/ScrollTrigger"),
      ]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);

      pin = gsap.fromTo(
        sectionRef.current,
        { translateX: 0 },
        {
          translateX: `-${totalWidth}px`,
          ease: "none",
          duration: 1,
          scrollTrigger: {
            trigger: triggerRef.current,
            start: "top top",
            end: `${totalWidth}px bottom`,
            scrub: 1,
            pin: true,
          },
        }
      );

      headerPin = ScrollTrigger.create({
        trigger: headerRef.current,
        start: "top top",
        end: `${totalWidth + 600} top`,
        scrub: true,
        pin: true,
        pinSpacing: false,
      });
    };
    setupDesktopScroll();

    return () => {
      cancelled = true;
      pin?.scrollTrigger?.kill();
      pin?.kill();
      headerPin?.kill();
    };
  }, [totalWidth]);

  return (
    <section className="scroll-section-outer" id="workexperience">
      <div ref={triggerRef}>
        <div className="scroll-section-inner w-[5300px] flex items-center justify-center h-full">
          <div className="scroll-section px-[8vw] w-full flex flex-col">
            <div
              ref={headerRef}
              className="mb-[4rem] z-10 experience_intro"
              style={{ paddingTop: "5rem" }}
            >
              <span className="experience_eyebrow">Journey Timeline</span>
              <h1 className="header-h mb-[1.2rem]">Work Experience</h1>
              <span className="text-lg md:text-4xl">How the journey evolved from academics to internships, wins, and product work.</span>
            </div>

            <div ref={sectionRef} className="experience_timeline">
              <div
                className={cn(
                  "timeline_line h-2 rounded-full",
                )}
                style={{
                  width: `${experience.length * 580}px`,
                }}
                ></div>
              <motion.div className="timeline_cards flex mt-[2rem]">
                {experience.map((item, index) => (
                  <motion.div
                    className="timeline_card max-w-[380px] md:min-w-[500px] md:max-w-[600px] mr-[1rem] md:mr-[2rem] lg:mr-[4rem] mt-2 rounded-lg relative"
                    key={index}
                    initial={{ opacity: 0 }}
                    transition={{
                      duration: 0.8,
                      delay: 0.06,
                      ease: "easeInOut",
                      type: "tween",
                    }}
                    whileInView={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <div className="timeline_node" />
                    {item.date && <div className="timeline_date">{item.date}</div>}
                    <div className="p-[3%] experience_card">
                      <div className="experience_badge">
                        {item.category}
                      </div>
                      <h2 className="text-xl md:text-2xl tracking-wider">{item.title}</h2>
                      <h4 className="experience_subtitle mb-4 mt-2 tracking-wider text-base md:text-lg">
                        {item.subtitle}
                      </h4>
                      {item.details ? (
                        <ul className="experience_details tracking-wide text-sm md:text-base">
                          {item.details.map((detail) => <li key={detail}>{detail}</li>)}
                        </ul>
                      ) : (
                        <span className="experience_description tracking-wide text-base md:text-lg">{item.description}</span>
                      )}
                      {item.technologies && (
                        <div className="experience_technologies">
                          <span>Technologies</span>
                          <p>{item.technologies.join(" · ")}</p>
                        </div>
                      )}
                      <div className="experience_index">0{index + 1}</div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WorkExperience;
