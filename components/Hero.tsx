"use client";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import { useRef } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const roles = [
  "React.js Apps",
  "Next.js Websites",
  "E-Commerce Stores",
  "CRM Dashboards",
];
const stats = [
  { value: 4, label: "Years Experience" },
  { value: 35, label: "Projects Delivered" },
  { value: 17, label: "Technologies" },
];
const chat =
  "https://wa.me/919463360914?text=Hello%20Deepak!%20I%20came%20across%20your%20portfolio%20and%20would%20like%20to%20discuss%20an%20opportunity.";

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current!;
      const q = gsap.utils.selector(el);
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Intro
        gsap
          .timeline({ defaults: { ease: "expo.out", duration: 1.2 } })
          .from(q(".h-badge"), { y: 30, autoAlpha: 0 })
          .from(
            q(".h-line"),
            { yPercent: 110, rotate: 4, stagger: 0.12 },
            "<0.1",
          )
          .from(q(".h-fade"), { y: 40, autoAlpha: 0, stagger: 0.1 }, "<0.35")
          .from(
            q(".h-photo"),
            {
              clipPath: "inset(100% 0% 0% 0% round 32px)",
              duration: 1.5,
              ease: "expo.inOut",
            },
            0.2,
          )
          .from(
            q(".h-float"),
            {
              scale: 0,
              autoAlpha: 0,
              stagger: 0.12,
              ease: "back.out(2)",
              duration: 0.8,
            },
            "-=0.5",
          );

        // Stat counters
        q(".h-num").forEach((n: HTMLElement) => {
          const o = { v: 0 };
          gsap.to(o, {
            v: Number(n.dataset.value),
            duration: 2,
            delay: 0.8,
            onUpdate: () => {
              n.textContent = String(Math.round(o.v));
            },
          });
        });

        // Rotating words
        const words = q(".h-role");
        gsap.set(words.slice(1), { yPercent: 100, autoAlpha: 0 });
        const loop = gsap.timeline({ repeat: -1 });
        words.forEach((w: Element, i: number) => {
          const next = words[(i + 1) % words.length];
          loop
            .to(w, { yPercent: -100, autoAlpha: 0, duration: 0.5 }, "+=1.6")
            .fromTo(
              next,
              { yPercent: 100, autoAlpha: 0 },
              {
                yPercent: 0,
                autoAlpha: 1,
                duration: 0.5,
                immediateRender: false,
              },
              "<",
            );
        });

        // Floating chips and glow
        gsap.to(q(".h-float"), {
          y: -14,
          duration: 2,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          stagger: 0.4,
          delay: 2,
        });
        gsap.to(q(".h-glow"), {
          xPercent: 30,
          yPercent: -20,
          duration: 7,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
        gsap.to(q(".h-ring"), {
          rotate: 360,
          duration: 40,
          repeat: -1,
          ease: "none",
        });

        // Scroll out
        gsap.to(q(".h-content"), {
          y: -80,
          autoAlpha: 0.2,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "center center",
            end: "bottom top",
            scrub: true,
          },
        });
      });

      // 3D tilt follows the mouse (desktop only)
      mm.add(
        "(pointer: fine) and (prefers-reduced-motion: no-preference)",
        () => {
          const card = q(".h-tilt")[0];
          const move = (e: PointerEvent) => {
            gsap.to(card, {
              rotateY: (e.clientX / innerWidth - 0.5) * 12,
              rotateX: (0.5 - e.clientY / innerHeight) * 10,
              transformPerspective: 900,
              duration: 0.8,
              overwrite: "auto",
            });
          };
          el.addEventListener("pointermove", move);
          return () => el.removeEventListener("pointermove", move);
        },
      );
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      className="relative min-h-screen flex items-center overflow-hidden bg-black text-white px-[5%] pt-28 pb-20"
    >
      <div className="pointer-events-none absolute inset-0 opacity-40 bg-[linear-gradient(rgba(255,255,255,.07)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.07)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
      <div className="h-glow pointer-events-none absolute left-0 bottom-0 h-[28rem] w-[28rem] rounded-full bg-[#ff9800] opacity-20 blur-[130px]" />

      <div className="h-content relative z-10 mx-auto grid w-full max-w-[1400px] items-center gap-16 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="h-badge mb-8 inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs uppercase tracking-widest">
            <span className="h-2 w-2 animate-pulse rounded-full bg-green-500" />
            Open to opportunities
          </p>

          <h1 className="sync text-[9.5vw] font-bold uppercase leading-none tracking-tighter lg:text-[min(5.2vw,4.75rem)]">
            <span className="block overflow-hidden py-1">
              <span className="h-line block">Front-End</span>
            </span>
            <span className="block overflow-hidden py-1">
              <span className="h-line block text-[#ff9800]">Developer</span>
            </span>
          </h1>

          <div className="h-fade mt-6 flex flex-wrap items-center gap-x-3 text-xl md:text-3xl">
            <span className="text-white/50">I build</span>
            <span className="relative block h-[1.4em] min-w-[12em] overflow-hidden font-semibold">
              {roles.map((r, i) => (
                <span
                  key={r}
                  className={`h-role absolute left-0 top-0 whitespace-nowrap ${i ? "motion-reduce:hidden" : ""}`}
                >
                  {r}
                </span>
              ))}
            </span>
          </div>

          <p className="h-fade mt-5 max-w-xl leading-relaxed text-white/60 md:text-lg">
            I&apos;m Deepak Kumar, a Front-End Developer I turn designs into
            fast, responsive and scalable web applications with React.js,
            Next.js and TypeScript.
          </p>

          <div className="h-fade mt-8 flex flex-wrap gap-4">
            <Link
              href="/work"
              className="magnetic-btn group relative overflow-hidden rounded-full bg-white px-8 py-4 text-sm font-bold text-black"
            >
              <span className="absolute inset-0 translate-y-full bg-[#ff9800] transition-transform duration-500 group-hover:translate-y-0" />
              <span className="relative">See My Work →</span>
            </Link>
            <a
              href={chat}
              target="_blank"
              rel="noopener noreferrer"
              className="magnetic-btn rounded-full border border-white/25 px-8 py-4 text-sm font-bold transition-colors hover:border-[#ff9800] hover:text-[#ff9800]"
            >
              Let&apos;s Chat →
            </a>
          </div>

          <dl className="h-fade mt-12 grid max-w-xl grid-cols-3 gap-4 border-t border-white/10 pt-8">
            {stats.map((s) => (
              <div key={s.label} className="flex flex-col-reverse justify-end">
                <dt className="text-[11px] uppercase tracking-widest text-white/50">
                  {s.label}
                </dt>
                <dd className="text-3xl font-bold md:text-5xl">
                  <span className="h-num" data-value={s.value}>
                    {s.value}
                  </span>
                  <span className="text-[#ff9800]">+</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="lg:col-span-5">
          <div className="h-tilt relative mx-auto w-full max-w-[640px]">
            <div className="h-ring pointer-events-none absolute -inset-8 " />
            <div className="h-photo relative aspect-[5/5] overflow-hidden bg-zinc-950">
              <img
                src="/assets/images/Deepak_Singh.jpeg"
                alt="Deepak Kumar"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
            </div>
            <span className="h-float absolute -left-3 top-10 rounded-2xl bg-white px-4 py-3 text-sm font-bold text-black shadow-2xl md:-left-10">
              React.js
            </span>
            <span className="h-float absolute -right-3 top-1/3 rounded-2xl bg-[#ff9800] px-4 py-3 text-sm font-bold text-black shadow-2xl md:-right-8">
              Next.js
            </span>
            <Link
              href="/work"
              className="h-float absolute -bottom-6 -left-2 block w-52 rounded-2xl border border-white/15 bg-black/80 p-2 backdrop-blur md:-left-12 md:w-60"
            >
              <video
                autoPlay
                muted
                loop
                playsInline
                className="aspect-video w-full rounded-xl object-cover"
              >
                <source
                  src="/assets/video/EMG1uWJ1gG9zYgmlMKDIISuQ5EU.mp4"
                  type="video/mp4"
                />
              </video>
              <span className="flex justify-between px-1 pt-2 text-[10px] uppercase tracking-widest">
                Showreel <span className="text-[#ff9800]">0:45</span>
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
