"use client";
import { projects } from "@/data/projects";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { useRef } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

// Jo projects aapne AKELE banaye hain, unka title yahan likho (data/projects.ts jaisa same).
const soloProjects: string[] = [];

const colors = ["#ff9800", "#4f8cff", "#2dd4a8", "#ff5c7a", "#b184ff"];

export default function ProjectList() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const slides: HTMLElement[] = q(".p-slide");
      const mm = gsap.matchMedia();

      // Desktop: screen ruk jaati hai aur projects ek ke upar ek aate hain
      mm.add(
        "(prefers-reduced-motion: no-preference) and (min-width: 1024px) and (min-height: 620px)",
        () => {
          const pin = q(".p-pin")[0];
          gsap.set(pin, { height: "100vh" });
          gsap.set(slides, { position: "absolute", inset: 0 });
          gsap.set(slides.slice(1), { clipPath: "inset(100% 0% 0% 0%)" });
          gsap.set(q(".p-bar"), { display: "block" });

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: pin,
              start: "top top",
              end: () => `+=${(slides.length - 1) * innerHeight * 0.9}`,
              pin: true,
              scrub: 0.8,
              snap: {
                snapTo: "labels",
                duration: { min: 0.3, max: 0.7 },
                delay: 0.15,
              },
              invalidateOnRefresh: true,
            },
          });

          tl.addLabel("s0");
          slides.slice(1).forEach((slide, n) => {
            const i = n + 1;
            tl.to(slide, {
              clipPath: "inset(0% 0% 0% 0%)",
              duration: 1,
              ease: "power2.inOut",
            })
              .to(
                slides[n].querySelector(".p-body"),
                {
                  yPercent: -25,
                  scale: 0.9,
                  autoAlpha: 0,
                  duration: 1,
                  ease: "power2.inOut",
                },
                "<",
              )
              .from(
                slide.querySelector(".p-shot"),
                { yPercent: 40, rotate: 6, duration: 1, ease: "power2.out" },
                "<",
              )
              .from(
                slide.querySelector(".p-img"),
                { scale: 1.5, duration: 1 },
                "<",
              )
              .from(
                slide.querySelectorAll(".p-item"),
                { y: 60, autoAlpha: 0, stagger: 0.06, duration: 0.4 },
                "<0.4",
              )
              .from(
                slide.querySelector(".p-number"),
                { xPercent: -50, autoAlpha: 0, duration: 0.6 },
                "<",
              )
              .addLabel(`s${i}`);
          });
          tl.fromTo(
            q(".p-fill"),
            { scaleX: 1 / slides.length },
            { scaleX: 1, ease: "none", duration: tl.duration() },
            0,
          );

          // Mouse ke saath screenshot tilt
          const shots = q(".p-tilt");
          gsap.set(shots, { transformPerspective: 1200 });
          const move = (e: PointerEvent) =>
            gsap.to(shots, {
              rotateY: (e.clientX / innerWidth - 0.5) * 10,
              rotateX: (0.5 - e.clientY / innerHeight) * 8,
              duration: 0.8,
            });
          window.addEventListener("pointermove", move);
          return () => window.removeEventListener("pointermove", move);
        },
      );

      // Mobile / tablet: simple scroll reveal
      mm.add(
        "(prefers-reduced-motion: no-preference) and (max-width: 1023px)",
        () => {
          slides.forEach((slide) => {
            gsap
              .timeline({
                scrollTrigger: { trigger: slide, start: "top 80%" },
                defaults: { ease: "expo.out" },
              })
              .from(slide.querySelector(".p-shot"), {
                clipPath: "inset(0% 100% 0% 0%)",
                duration: 1.2,
                ease: "expo.inOut",
              })
              .from(
                slide.querySelector(".p-img"),
                { scale: 1.5, duration: 1.5 },
                0.2,
              )
              .from(
                slide.querySelectorAll(".p-item"),
                { y: 30, autoAlpha: 0, stagger: 0.07, duration: 0.8 },
                0.5,
              );
          });
        },
      );

      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    },
    { scope: root },
  );

  return (
    <div ref={root}>
      <div className="p-pin relative overflow-hidden bg-[#08080a]">
        {projects.map((p, i) => {
          const color = colors[i % colors.length];
          return (
            <article
              key={p.title}
              className="p-slide relative flex items-center overflow-hidden px-5 py-14 md:px-14 lg:pt-20 lg:pb-14"
              style={{
                background: `radial-gradient(circle at 75% 45%, ${color}30, #08080a 60%)`,
              }}
            >
              <span
                aria-hidden
                className="p-number pointer-events-none absolute -bottom-10 left-4 text-[38vw] font-black leading-none tracking-tighter text-white/[0.04] lg:text-[24vw]"
              >
                {String(i + 1).padStart(2, "0")}
              </span>

              <div className="p-body relative mx-auto grid w-full max-w-[1400px] items-center gap-8 lg:grid-cols-12 lg:gap-14">
                <div className="p-shot lg:order-2 lg:col-span-7">
                  <a
                    href={p.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-tilt group block overflow-hidden rounded-2xl border border-white/15 bg-[#151518]"
                    style={{ boxShadow: `0 40px 120px ${color}35` }}
                  >
                    <div className="flex items-center gap-2 px-4 py-3">
                      <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
                      <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
                      <span className="h-3 w-3 rounded-full bg-[#28c840]" />
                      <span className="ml-3 truncate rounded-full bg-black/50 px-4 py-1 text-xs text-white/50">
                        {new URL(p.link, "https://example.com").hostname}
                      </span>
                    </div>
                    <div className="relative aspect-video overflow-hidden">
                      <div className="p-img absolute inset-0">
                        <Image
                          src={p.image}
                          alt={p.title}
                          fill
                          sizes="(min-width: 1024px) 60vw, 100vw"
                          className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                        />
                      </div>
                    </div>
                  </a>
                </div>

                <div className="lg:col-span-5">
                  <div className="p-item mb-5 flex flex-wrap items-center gap-3">
                    <span
                      className="text-sm font-bold uppercase tracking-[0.3em]"
                      style={{ color }}
                    >
                      {p.category}
                    </span>
                    <span className="rounded-full border border-white/30 px-3 py-1 text-xs font-bold uppercase text-white">
                      {soloProjects.includes(p.title)
                        ? "Solo Project"
                        : "Team Project"}
                    </span>
                  </div>
                  <h2 className="p-item text-3xl font-black uppercase leading-[0.95] tracking-tighter text-white md:text-5xl xl:text-6xl">
                    {p.title}
                  </h2>
                  <p className="p-item mt-5 max-w-lg leading-relaxed text-white/60 md:text-lg">
                    {p.intro}
                  </p>
                  <p className="p-item mt-4 text-sm text-white/80">
                    {p.client} · {p.year}
                    {p.role ? ` · ${p.role}` : ""}
                  </p>
                  {p.contribution && (
                    <ul className="p-item mt-4 list-disc space-y-1 pl-5 text-sm text-white/80">
                      {p.contribution.map((c) => (
                        <li key={c}>{c}</li>
                      ))}
                    </ul>
                  )}
                  <ul className="p-item mt-5 flex flex-wrap gap-2">
                    {p.tech.map((x) => (
                      <li
                        key={x}
                        className="rounded-full bg-white/10 px-3 py-1 text-xs text-white/80"
                      >
                        {x}
                      </li>
                    ))}
                  </ul>
                  <div className="p-item mt-7">
                    <a
                      href={p.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-3 rounded-full px-7 py-3 text-sm font-bold text-black transition hover:brightness-125"
                      style={{ background: color }}
                    >
                      Visit Website
                      <span className="transition-transform duration-300 group-hover:rotate-45">
                        ↗
                      </span>
                    </a>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
        <div
          aria-hidden
          className="p-bar invisible absolute bottom-6 left-14 z-10 hidden h-[3px] w-1/3 overflow-hidden rounded bg-white/10"
        >
          <div className="p-fill h-full origin-left bg-[#ff9800]" />
        </div>
      </div>
    </div>
  );
}