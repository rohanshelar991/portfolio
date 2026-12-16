"use client";

import { useRef, useEffect, useState } from "react";

export default function MaskedAbout() {
  const [isMobile, setIsMobile] = useState(true);
  const container = useRef(null);
  const stickyMask = useRef(null);
  const contentDiv = useRef(null);
  const paragraph1 = useRef(null);
  const paragraph2 = useRef(null);
  const paragraph3 = useRef(null);
  const paragraph4 = useRef(null);
  const paragraph5 = useRef(null);

  useEffect(() => {
    const mobileQuery = window.matchMedia("(max-width: 767px)");
    setIsMobile(mobileQuery.matches);
    if (mobileQuery.matches) {
      const paragraphs = [paragraph1, paragraph2, paragraph3, paragraph4, paragraph5]
        .map((paragraph) => paragraph.current)
        .filter(Boolean);
      const observer = new IntersectionObserver((entries, currentObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("about_story_visible");
            currentObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12 });
      paragraphs.forEach((paragraph) => observer.observe(paragraph));
      return () => observer.disconnect();
    }

    let cancelled = false;
    const animations = [];
    const setupDesktopAnimation = async () => {
      const [{ gsap }, { default: ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/dist/ScrollTrigger"),
      ]);
      if (cancelled) return;
      setIsMobile(false);
      gsap.registerPlugin(ScrollTrigger);

      gsap.set(stickyMask.current, { maskSize: "80%", webkitMaskSize: "80%" });
      gsap.set(contentDiv.current, { opacity: 1 });
      const paragraphs = [paragraph1, paragraph2, paragraph3, paragraph4, paragraph5];
      paragraphs.forEach((paragraph) => {
        if (paragraph.current) gsap.set(paragraph.current, { opacity: 0, y: 30 });
      });

      animations.push(gsap.to(stickyMask.current, {
        maskSize: "9200%",
        webkitMaskSize: "9200%",
        ease: "power2.in",
        scrollTrigger: {
          trigger: container.current,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
          pin: stickyMask.current,
          pinSpacing: false,
        },
      }));

      const stepSize = 20 / paragraphs.length;
      paragraphs.forEach((paragraph, index) => {
        if (!paragraph.current) return;
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: container.current,
            start: `${60 + index * stepSize}% top`,
            end: `${60 + (index + 1) * stepSize}% top`,
            scrub: 1,
          },
        });
        tl.to(paragraph.current, {
          opacity: 1,
          display: "block",
          y: 0,
          duration: 0.8,
          ease: "power2.out",
        });
        animations.push(tl);
      });
    };
    setupDesktopAnimation();
    return () => {
      cancelled = true;
      animations.forEach((animation) => {
        animation.scrollTrigger?.kill();
        animation.kill();
      });
    };
  }, []);

  return (
    <div className="masked-about" id="aboutme">
      <main className="maskmain">
        <div ref={container} className="maskcontainer">
          <div ref={stickyMask} className="stickyMask relative">
            <video
              ref={(video) => {
                if (video && window.matchMedia("(max-width: 767px)").matches) {
                  video.pause();
                }
              }}
              src="/assets/about-video.mp4"
              autoPlay={!isMobile}
              loop
              muted
              playsInline
              draggable={false}
              preload={isMobile ? "none" : "metadata"}
              poster="/assets/about-bg.png"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div
              ref={contentDiv}
              className="about_story_panel z-1 absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] flex w-full md:w-[80%] lg:w-[70%] gap-[10px] md:gap-[20px] items-center flex-col font-roboto px-4 md:px-0 text-white"
            >
              <div className="about_story_intro">
                <span>About Rohan</span>
              </div>
              <p ref={paragraph1} className="about_story_text w-full text-lg md:text-xl lg:text-2xl font-roboto">
                I&quot;m a <span className="font-orisis">third-year</span> Computer Science and Engineering <span className="font-orisis">(Data Science)</span> student at <span className="font-orisis">A. P. Shah Institute of Technology</span>, building practical web and software products.
              </p>
              <p ref={paragraph2} className="about_story_text w-full text-lg md:text-xl lg:text-2xl font-roboto">
                My experience includes full stack development with <span className="font-orisis">PHP, Laravel, and MySQL</span>, along with Java application development and hands-on cybersecurity work. I enjoy taking features from implementation through debugging and testing.
              </p>
              <p ref={paragraph3} className="about_story_text w-full text-lg md:text-xl lg:text-2xl font-roboto">
                Beyond internships, I serve as a <span className="font-orisis">Technical Team Lead</span> with the Data Science Student Association, supporting technical learning, peer mentoring, and collaboration.
              </p>
              <p ref={paragraph4} className="about_story_text w-full text-lg md:text-xl lg:text-2xl">
                I&quot;m always interested in building useful products and collaborating on thoughtful technical projects.
              </p>
              <p ref={paragraph5} className="about_story_text about_story_contact w-full text-xl md:text-2xl lg:text-3xl">
                Reach me at: <a href="mailto:rmshelar11@gmail.com" target="_blank">rmshelar11@gmail.com</a>
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
