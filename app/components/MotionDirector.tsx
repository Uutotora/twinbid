"use client";

import { useEffect } from "react";

export function MotionDirector() {
  useEffect(() => {
    const richMotion = window.matchMedia("(min-width: 1000px) and (prefers-reduced-motion: no-preference)");
    if (!richMotion.matches) return;

    let dispose = () => {};

    Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([gsapModule, scrollModule]) => {
      const gsap = gsapModule.default;
      const ScrollTrigger = scrollModule.ScrollTrigger;
      gsap.registerPlugin(ScrollTrigger);

      const media = gsap.matchMedia();
      const ctx = gsap.context(() => {
        const intro = gsap.timeline({ defaults: { ease: "expo.out" } });
        intro
          .from(".site-header", { yPercent: -100, duration: 0.8 })
          .from(".hero-kicker", { y: 16, opacity: 0, duration: 0.55 }, "-=0.35")
          .from(".hero-word > span", { yPercent: 115, rotate: 2, duration: 1.05, stagger: 0.09 }, "-=0.3")
          .from(".hero-pitch", { y: 24, opacity: 0, duration: 0.7 }, "-=0.58")
          .from(".campaign-console", { y: 70, rotateX: 10, opacity: 0, duration: 1.15 }, "-=0.8")
          .from(".scroll-cue", { opacity: 0, duration: 0.4 }, "-=0.3");

        gsap.utils.toArray<HTMLElement>(".reveal-group").forEach((group) => {
          gsap.from(group.children, {
            y: 34,
            opacity: 0,
            duration: 0.8,
            stagger: 0.08,
            ease: "power3.out",
            scrollTrigger: { trigger: group, start: "top 82%", once: true },
          });
        });

        gsap.utils.toArray<HTMLElement>("[data-kinetic]").forEach((heading) => {
          gsap.from(heading, {
            y: 42,
            rotateX: -8,
            opacity: 0,
            duration: 0.9,
            transformOrigin: "left bottom",
            ease: "expo.out",
            scrollTrigger: { trigger: heading, start: "top 86%", once: true },
          });
        });

        gsap.from(".creative-canvas", {
          y: 48,
          rotate: 2,
          scale: 0.96,
          opacity: 0,
          duration: 1,
          ease: "expo.out",
          scrollTrigger: { trigger: ".creative-canvas", start: "top 84%", once: true },
        });

        gsap.from(".pulse-chart", {
          x: 48,
          opacity: 0,
          duration: 0.9,
          ease: "expo.out",
          scrollTrigger: { trigger: ".pulse-chart", start: "top 84%", once: true },
        });

        media.add("(min-width: 1000px) and (prefers-reduced-motion: no-preference)", () => {
          gsap.to(".campaign-console", {
            yPercent: -9,
            scale: 1.025,
            ease: "none",
            scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 0.8 },
          });

          const steps = gsap.utils.toArray<HTMLElement>("[data-story-step]");
          const labels = ["Traffic connected", "Traffic filtered", "Campaign live", "Signal understood"];
          const storyTimeline = gsap.timeline({
            scrollTrigger: { trigger: ".flow-story", start: "top top", end: "+=280%", scrub: 0.8, pin: ".flow-sticky", anticipatePin: 1 },
          });

          steps.forEach((step, index) => {
            if (index === 0) return;
            storyTimeline
              .to(steps[index - 1], { opacity: 0, y: -28, duration: 0.28 })
              .fromTo(step, { opacity: 0, y: 32 }, { opacity: 1, y: 0, duration: 0.38 }, "<")
              .to(".story-progress i", { scaleX: (index + 1) / steps.length, duration: 0.38 }, "<")
              .to(".routing-gate", { xPercent: index * 22, duration: 0.38 }, "<")
              .to(".route-result", { y: index * -2, duration: 0.38 }, "<")
              .call(() => {
                const label = document.querySelector<HTMLElement>("[data-machine-label]");
                if (label) label.textContent = labels[index];
              });
          });

          const formatCopies = gsap.utils.toArray<HTMLElement>("[data-format-copy]");
          const formatScenes = gsap.utils.toArray<HTMLElement>("[data-format-scene]");
          const formatProgress = gsap.utils.toArray<HTMLElement>(".format-progress i");
          const formatTimeline = gsap.timeline({
            scrollTrigger: { trigger: ".formats-showcase", start: "top top", end: "+=275%", scrub: 0.75, pin: ".formats-sticky", anticipatePin: 1 },
          });

          formatCopies.forEach((copy, index) => {
            if (index === 0) return;
            formatTimeline
              .to([formatCopies[index - 1], formatScenes[index - 1]], { opacity: 0, y: -22, duration: 0.24 })
              .fromTo(copy, { opacity: 0, y: 28 }, { opacity: 1, y: 0, duration: 0.4 }, "<")
              .fromTo(formatScenes[index], { opacity: 0, y: 28, scale: 0.985 }, { opacity: 1, y: 0, scale: 1, duration: 0.4 }, "<")
              .to(formatProgress[index], { backgroundColor: "#38d6ba", duration: 0.12 }, "<");
          });

          gsap.to(".inventory-stack span", {
            x: 0, y: 0, rotate: 0, stagger: 0.06, ease: "power3.out",
            scrollTrigger: { trigger: ".feature-access", start: "top 60%", end: "bottom 70%", scrub: 0.7 },
          });
        });

      });

      dispose = () => { media.revert(); ctx.revert(); ScrollTrigger.getAll().forEach((trigger) => trigger.kill()); };
    });

    return () => dispose();
  }, []);

  return null;
}
