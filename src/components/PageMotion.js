"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";

export default function PageMotion({ children, heroDelay = 0 }) {
  const root = useRef(null);
  const initialHeroDelay = useRef(heroDelay);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);
    const context = gsap.context(() => {
      gsap.from(root.current.querySelectorAll(".hero-animate"), {
        y: 60,
        delay: initialHeroDelay.current,
        duration: 1,
        stagger: 0.13,
        ease: "power3.out",
      });

      root.current.querySelectorAll("[data-reveal]").forEach((element) => {
        gsap.from(element, {
          y: 45,
          duration: 0.85,
          ease: "power2.out",
          scrollTrigger: {
            trigger: element,
            start: "top 87%",
            once: true,
          },
        });
      });

      root.current.querySelectorAll(".project-preview").forEach((element) => {
        gsap.from(element, {
          clipPath: "inset(10% 0 10% 0)",
          duration: 1,
          scrollTrigger: {
            trigger: element,
            start: "top 82%",
            once: true,
          },
        });
      });
      ScrollTrigger.refresh();
    }, root);

    return () => context.revert();
  }, []);

  return (
    <div ref={root} id="page-top">
      {children}
    </div>
  );
}
