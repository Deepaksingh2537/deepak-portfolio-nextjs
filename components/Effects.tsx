"use client";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function Effects() {
  const path = usePathname();

  // Smooth scroll
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ duration: 1.2 });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, [path]);

  useGSAP(
    () => {
      const off: (() => void)[] = [];
      const on = (el: EventTarget, ev: string, fn: (e: any) => void) => {
        el.addEventListener(ev, fn);
        off.push(() => el.removeEventListener(ev, fn));
      };
      const all = (s: string) =>
        Array.from(document.querySelectorAll<HTMLElement>(s));
      const mm = gsap.matchMedia();

      // Custom cursor
      const cursor = document.getElementById("cursor");
      if (cursor)
        on(window, "mousemove", (e) =>
          gsap.to(cursor, { x: e.clientX, y: e.clientY, duration: 0.15 }),
        );

      // Scroll progress
      const circle = document.getElementById("progress-circle");
      const pct = document.getElementById("scroll-percentage");
      ScrollTrigger.create({
        start: 0,
        end: "max",
        onUpdate: ({ progress }) => {
          gsap.set("#scroll-progress-bar", { scaleY: progress });
          if (circle)
            circle.style.strokeDashoffset = String(251.2 * (1 - progress));
          if (pct) pct.textContent = `${Math.round(progress * 100)}%`;
        },
      });

      // Hero counter + typing title
      const counter = document.getElementById("hero-counter");
      if (counter) {
        const n = { v: 0 };
        gsap.to(n, {
          v: 120,
          duration: 3,
          ease: "power4.out",
          onUpdate: () => {
            counter.textContent = String(Math.floor(n.v));
          },
        });
      }
      const w1 = document.querySelector(".word-create");
      const w2 = document.querySelector(".word-studio");
      const w3 = document.querySelector(".word-developer");
      if (w1 && w2 && w3) {
        const reducedMotion = matchMedia(
          "(prefers-reduced-motion: reduce)",
        ).matches;
        if (reducedMotion) {
          w1.textContent = "Front";
          w2.textContent = "End";
          w3.textContent = "Developer";
        } else {
          w1.textContent = "";
          w2.textContent = "";
          w3.textContent = "";
        }
      }

      // Word highlight
      const words = all(".word");
      if (words.length) {
        let i = 0;
        const id = setInterval(() => {
          words.forEach((w, k) => w.classList.toggle("highlight", k === i));
          i = (i + 1) % words.length;
        }, 800);
        off.push(() => clearInterval(id));
      }

      // Number counters
      all(".counter").forEach((el) => {
        const n = { v: 0 };
        gsap.to(n, { v: parseFloat(el.dataset.target ?? "0"), duration: 2, ease: "power3.out", onUpdate: () => { el.textContent = String(Math.ceil(n.v)); }, scrollTrigger: { trigger: el, start: "top 90%", once: true } });
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const front = document.querySelector(".word-create");
        const end = document.querySelector(".word-studio");
        const developer = document.querySelector(".word-developer");
        if (!front || !end || !developer) return;

        const frontProgress = { value: 0 };
        const endProgress = { value: 0 };
        const developerProgress = { value: 0 };
        const frontText = "Front";
        const endText = "End";
        const developerText = "Developer";

        gsap.timeline({
          repeat: -1,
          repeatDelay: 1.2,
          onRepeat: () => {
            front.textContent = "";
            end.textContent = "";
            developer.textContent = "";
          },
          scrollTrigger: {
            trigger: "#hero-title",
            start: "top 85%",
            once: true,
          },
        })
          .to(frontProgress, {
            value: frontText.length,
            duration: 0.7,
            ease: "none",
            onUpdate: () => {
              front.textContent = frontText.slice(
                0,
                Math.ceil(frontProgress.value),
              );
            },
          })
          .to(endProgress, {
            value: endText.length,
            duration: 0.45,
            ease: "none",
            onUpdate: () => {
              end.textContent = endText.slice(
                0,
                Math.ceil(endProgress.value),
              );
            },
          })
          .to(developerProgress, {
            value: developerText.length,
            duration: 1.2,
            ease: "none",
            onUpdate: () => {
              developer.textContent = developerText.slice(
                0,
                Math.ceil(developerProgress.value),
              );
            },
          });
        if (document.querySelector(".about-circle")) gsap.to(".about-circle", { y: -200, x: -100, scrollTrigger: { trigger: "#about-us", start: "top bottom", end: "bottom top", scrub: 1 } });
        all(
          ".reveal, .skill-card, .experience-item, .meta-item, .related-card, .info-item, .form-group, .about-p",
        ).forEach((el) => {
          gsap.from(el, {
            y: 60,
            autoAlpha: 0,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 90%", once: true },
          });
        });
        all(
          ".work-title, .reveal-text, .reveal-container h2, .contact-title, .about-title",
        ).forEach((el) => {
          gsap.from(el, {
            yPercent: 60,
            skewY: 5,
            autoAlpha: 0,
            duration: 1.2,
            ease: "expo.out",
            scrollTrigger: {
              trigger: el.parentElement,
              start: "top 85%",
              once: true,
            },
          });
        });
        gsap.from(".main-card", {
          clipPath: "inset(100% 0% 0% 0%)",
          duration: 1.5,
          ease: "expo.inOut",
          scrollTrigger: {
            trigger: ".main-card",
            start: "top 80%",
            once: true,
          },
        });

        // Projects: clip reveal + image parallax
        all(".project").forEach((p) => {
          gsap.from(p.querySelector(".project-media"), {
            clipPath: "inset(15% 15% 15% 15% round 24px)",
            duration: 1.4,
            ease: "expo.out",
            scrollTrigger: { trigger: p, start: "top 80%", once: true },
          });
          gsap.fromTo(
            p.querySelector(".project-img"),
            { yPercent: -6, scale: 1.14 },
            {
              yPercent: 6,
              scale: 1.14,
              ease: "none",
              scrollTrigger: { trigger: p, scrub: true },
            },
          );
          gsap.from(p.querySelector(".project-text")!.children, {
            y: 40,
            autoAlpha: 0,
            stagger: 0.08,
            duration: 0.8,
            scrollTrigger: { trigger: p, start: "top 75%", once: true },
          });
        });
      });

      // Home cards: horizontal scroll on desktop, stacked on mobile
      mm.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          const track = document.querySelector<HTMLElement>("#work-carousel");
          if (!track) return;
          const dist = () =>
            Math.max(0, track.scrollWidth - track.parentElement!.clientWidth);
          gsap.to(track, {
            x: () => -dist(),
            ease: "none",
            scrollTrigger: {
              trigger: "#our-work > div",
              start: "top 80px",
              end: () => `+=${dist()}`,
              pin: true,
              scrub: 1,
              invalidateOnRefresh: true,
            },
          });
        },
      );

      // Service hover images
      all(".service-link").forEach((link) => {
        const imgs = all(`.service-imgs.${link.dataset.service}`);
        on(link, "mouseenter", () => {
          gsap.to(".service-imgs", { opacity: 0, scale: 0.8, duration: 0.3 });
          gsap.to(imgs, {
            opacity: 1,
            scale: 1,
            duration: 0.6,
            stagger: 0.1,
            ease: "back.out(1.7)",
            overwrite: true,
          });
        });
        on(link, "mouseleave", () =>
          gsap.to(imgs, {
            opacity: 0,
            scale: 0.9,
            duration: 0.4,
            overwrite: true,
          }),
        );
      });

      // Magnetic buttons
      all("#magnetic-btn, .magnetic-btn").forEach((b) => {
        on(b, "mousemove", (e) => {
          const r = b.getBoundingClientRect();
          gsap.to(b, {
            x: (e.clientX - r.left - r.width / 2) * 0.3,
            y: (e.clientY - r.top - r.height / 2) * 0.3,
            duration: 0.4,
          });
        });
        on(b, "mouseleave", () =>
          gsap.to(b, {
            x: 0,
            y: 0,
            duration: 0.7,
            ease: "elastic.out(1, 0.3)",
          }),
        );
      });

      // Particle background
      const canvas = document.getElementById(
        "particle-canvas",
      ) as HTMLCanvasElement | null;
      const ctx = canvas?.getContext("2d");
      if (canvas && ctx) {
        canvas.width = canvas.offsetWidth;
        canvas.height = canvas.offsetHeight;
        const pts = Array.from({ length: 70 }, () => ({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: Math.random() - 0.5,
          vy: Math.random() - 0.5,
        }));
        const draw = () => {
          ctx.clearRect(0, 0, canvas.width, canvas.height);
          ctx.fillStyle = "rgba(0,0,0,.2)";
          pts.forEach((p, i) => {
            p.x += p.vx * 0.5;
            p.y += p.vy * 0.5;
            if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
            if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
            ctx.beginPath();
            ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
            ctx.fill();
            for (const q of pts.slice(i + 1)) {
              const d = Math.hypot(p.x - q.x, p.y - q.y);
              if (d > 150) continue;
              ctx.strokeStyle = `rgba(0,0,0,${0.1 * (1 - d / 150)})`;
              ctx.beginPath();
              ctx.moveTo(p.x, p.y);
              ctx.lineTo(q.x, q.y);
              ctx.stroke();
            }
          });
        };
        gsap.ticker.add(draw);
        off.push(() => gsap.ticker.remove(draw));
      }

      // Contact form (Web3Forms)
      const form = document.getElementById(
        "contact-form",
      ) as HTMLFormElement | null;
      if (form) {
        on(form, "submit", async (e: Event) => {
          e.preventDefault();
          const btn = form.querySelector("button")!;
          const label = btn.innerHTML;
          btn.disabled = true;
          btn.textContent = "Sending...";
          try {
            const res = await fetch("https://api.web3forms.com/submit", {
              method: "POST",
              body: new FormData(form),
            });
            const ok = (await res.json()).success;
            btn.textContent = ok ? "Message Sent ✓" : "Failed!";
            if (ok) form.reset();
          } catch {
            btn.textContent = "Failed!";
          }
          setTimeout(() => {
            btn.innerHTML = label;
            btn.disabled = false;
          }, 3000);
        });
      }

      ScrollTrigger.refresh();
      return () => off.forEach((f) => f());
    },
    { dependencies: [path], revertOnUpdate: true },
  );

  return null;
}
