"use client";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function AboutMotion() {
  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const all = (s: string) =>
        gsap.utils.toArray<HTMLElement>(`#about-root ${s}`);
      const once = (trigger: gsap.DOMTarget, start = "top 85%") => ({
        trigger,
        start,
        once: true,
      });

      // Hero
      gsap.from(all(".a-char"), {
        yPercent: 120,
        rotate: 12,
        autoAlpha: 0,
        stagger: 0.05,
        duration: 1,
        ease: "back.out(1.7)",
      });
      gsap.from(all(".a-stat"), {
        y: 80,
        autoAlpha: 0,
        stagger: 0.12,
        delay: 0.4,
        duration: 1,
        ease: "expo.out",
      });
      gsap.to(all(".a-glow"), {
        x: -200,
        y: -120,
        scale: 1.4,
        duration: 6,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      // Skills strip: loops, and moves faster while scrolling
      const loop = gsap.to(all(".a-marquee"), {
        xPercent: -50,
        duration: 22,
        repeat: -1,
        ease: "none",
      });
      ScrollTrigger.create({
        onUpdate: (self) => {
          gsap.to(loop, {
            timeScale: 1 + Math.min(Math.abs(self.getVelocity()) / 400, 4),
            duration: 0.2,
            overwrite: true,
          });
          gsap.to(loop, { timeScale: 1, duration: 1, delay: 0.2 });
        },
      });

      // Headings and journey
      all(".a-head").forEach((el) =>
        gsap.from(el, {
          yPercent: 80,
          skewY: 6,
          autoAlpha: 0,
          duration: 1.1,
          ease: "expo.out",
          scrollTrigger: once(el, "top 90%"),
        }),
      );
      all(".a-item").forEach((el) =>
        gsap.from(el, {
          x: -60,
          autoAlpha: 0,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: once(el, "top 90%"),
        }),
      );
      all(".a-photo").forEach((el) => {
        gsap.from(el, {
          clipPath: "inset(100% 0% 0% 0%)",
          duration: 1.5,
          ease: "expo.inOut",
          scrollTrigger: once(el, "top 80%"),
        });
        gsap.fromTo(
          el.querySelector("img"),
          { scale: 1.2, yPercent: -5 },
          {
            scale: 1.08,
            yPercent: 3,
            ease: "none",
            scrollTrigger: { trigger: el, scrub: true },
          },
        );
      });

      // How I Work cards flip in
      const cards = all(".a-card");
      if (cards.length)
        gsap.from(cards, {
          y: 120,
          rotateX: -50,
          transformPerspective: 800,
          autoAlpha: 0,
          stagger: 0.15,
          duration: 1,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: once(cards[0]),
        });

      // Experience timeline draws with scroll
      all(".a-line").forEach((el) =>
        gsap.from(el, {
          scaleY: 0,
          ease: "none",
          scrollTrigger: {
            trigger: el.parentElement,
            start: "top 75%",
            end: "bottom 65%",
            scrub: true,
          },
        }),
      );
      all(".a-job").forEach((el) =>
        gsap.from(el, {
          x: 100,
          autoAlpha: 0,
          duration: 1,
          ease: "expo.out",
          scrollTrigger: once(el),
        }),
      );
    });
  });

  return null;
}
