"use client";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const experience = [
  {
    company: "Neebha Web Services Pvt. Ltd",
    role: "Front-End Developer",
    period: "Jun 2025 – Present",
    year: "2025",
    theme: "bg-[#0b0b0d] text-white",
    accent: "text-[#ff9800]",
  },
  {
    company: "Milan Advanced Technologies",
    role: "Front-End Developer",
    period: "May 2023 – Jun 2025",
    year: "2023",
    theme: "bg-[#ff9800] text-black",
    accent: "text-white",
  },
  {
    company: "Rapid Smart Software",
    role: "Web Designer",
    period: "Apr 2022 – Mar 2023",
    year: "2022",
    theme: "bg-[#f4f1ea] text-black",
    accent: "text-[#ff7a00]",
  },
];

export default function Experience() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);

      gsap
        .matchMedia()
        .add(
          "(prefers-reduced-motion: no-preference) and (min-height: 600px)",
          () => {
            const pin = q(".x-pin")[0];
            const panels: HTMLElement[] = q(".x-panel");
            const part = (i: number, name: string) =>
              panels[i].querySelectorAll(name);

            gsap.set(pin, { height: "100svh" });
            gsap.set(panels, { position: "absolute", inset: 0 });
            gsap.set(panels.slice(1), { clipPath: "circle(0% at 85% 85%)" });

            // Marquee moves forever
            gsap.to(q(".x-track"), {
              xPercent: -50,
              duration: 18,
              ease: "none",
              repeat: -1,
            });
            // Rings rotate forever
            gsap.to(q(".x-ring"), {
              rotate: 360,
              duration: 30,
              ease: "none",
              repeat: -1,
            });

            // First panel entry
            gsap
              .timeline({
                scrollTrigger: { trigger: pin, start: "top 60%" },
                defaults: { ease: "expo.out", duration: 1.2 },
              })
              .from(part(0, ".x-word"), {
                yPercent: 120,
                rotate: 8,
                stagger: 0.08,
              })
              .from(part(0, ".x-year"), { xPercent: 40, autoAlpha: 0 }, 0)
              .from(
                part(0, ".x-info"),
                { y: 40, autoAlpha: 0, stagger: 0.1 },
                0.3,
              );

            // Section stops, each company wipes over the previous one
            const tl = gsap.timeline({
              scrollTrigger: {
                trigger: pin,
                start: "top top",
                end: () => `+=${(panels.length - 1) * innerHeight}`,
                pin: true,
                scrub: 1,
                snap: {
                  snapTo: "labels",
                  duration: { min: 0.3, max: 0.8 },
                  delay: 0.1,
                },
                invalidateOnRefresh: true,
              },
            });

            tl.addLabel("p0");
            panels.slice(1).forEach((panel, n) => {
              const i = n + 1;
              tl.to(panel, {
                clipPath: "circle(150% at 85% 85%)",
                duration: 1,
                ease: "power2.inOut",
              })
                .to(
                  panels[n].querySelector(".x-body"),
                  { scale: 0.8, y: -80, autoAlpha: 0, duration: 0.7 },
                  "<",
                )
                .from(
                  part(i, ".x-word"),
                  {
                    yPercent: 120,
                    rotate: 8,
                    stagger: 0.08,
                    duration: 0.5,
                    ease: "power3.out",
                  },
                  "<0.4",
                )
                .from(
                  part(i, ".x-year"),
                  { xPercent: 40, autoAlpha: 0, duration: 0.6 },
                  "<",
                )
                .from(
                  part(i, ".x-info"),
                  { y: 40, autoAlpha: 0, stagger: 0.1, duration: 0.4 },
                  "<0.1",
                )
                .addLabel(`p${i}`);
            });

            ScrollTrigger.sort();
            ScrollTrigger.refresh();
          },
        );
    },
    { scope: root },
  );

  return (
    <section ref={root}>
      <div className="x-pin relative overflow-hidden">
        {experience.map((job, i) => (
          <article
            key={job.company}
            className={`x-panel relative flex min-h-screen flex-col justify-between overflow-hidden pt-24 ${job.theme}`}
          >
            <div
              aria-hidden
              className="x-ring pointer-events-none absolute -right-40 top-16 h-[34rem] w-[34rem] rounded-full border-2 border-dashed border-current opacity-15"
            />
            <span
              aria-hidden
              className="x-year pointer-events-none absolute right-4 top-28 text-[34vw] md:text-[22vw] font-black leading-none tracking-tighter text-transparent opacity-25"
              style={{
                WebkitTextStroke: "2px currentColor",
                color: "transparent",
              }}
            >
              <span
                className={job.accent}
                style={{
                  WebkitTextStroke: "2px",
                  WebkitTextFillColor: "transparent",
                }}
              >
                {job.year}
              </span>
            </span>

            <header className="relative flex items-center justify-between px-6 md:px-16 pt-6 text-sm font-bold uppercase tracking-[0.35em]">
              <h2 className="text-2xl md:text-3xl font-bold">Experience</h2>
              <p className="opacity-60">
                0{i + 1} / 0{experience.length}
              </p>
            </header>

            <div className="x-body relative px-6 md:px-16">
              <p className="x-info inline-flex items-center gap-3 rounded-full border border-current px-5 py-2 text-xs md:text-sm font-semibold uppercase tracking-widest">
                <span className="h-2 w-2 rounded-full bg-current animate-pulse" />
                {job.period}
              </p>
              <h3 className="mt-6 flex max-w-6xl flex-wrap gap-x-[0.25em] text-[10.5vw] md:text-[7.5vw] font-black uppercase leading-[0.95] tracking-tight">
                {job.company.split(" ").map((word) => (
                  <span key={word} className="overflow-hidden py-1">
                    <span className="x-word inline-block origin-left">
                      {word}
                    </span>
                  </span>
                ))}
              </h3>
              <p
                className={`x-info mt-6 text-2xl md:text-4xl font-light italic ${job.accent}`}
              >
                {job.role}
              </p>
            </div>

            <div
              aria-hidden
              className="relative overflow-hidden border-t border-current py-5"
            >
              <div className="x-track flex w-max whitespace-nowrap text-3xl md:text-5xl font-bold uppercase opacity-80">
                {[0, 1].map((copy) => (
                  <span key={copy}>
                    {`${job.role}  ✦  ${job.period}  ✦  `.repeat(3)}
                  </span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
