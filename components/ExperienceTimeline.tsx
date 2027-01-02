"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type Job = {
  company: string;
  position: string;
  period: string;
  current?: boolean;
};

const experiences: Job[] = [
  {
    company: "Neebha Web Services Pvt. Ltd",
    position: "Front-End Developer",
    period: "June 2025 – Present",
    current: true,
  },
  {
    company: "Milan Advanced Technologies",
    position: "Front-End Developer",
    period: "May 2023 – June 2025",
  },
  {
    company: "Rapid Smart Software",
    position: "Web Designer",
    period: "April 2022 – March 2023",
  },
];

const intro =
  "Over the past 4 years, I have built responsive, user friendly web applications and interactive interfaces using modern Front End technologies. I enjoy turning creative designs into high performance digital experiences while continuously learning and adopting the latest web development practices.";

const title = "Experience";

export default function ExperienceTimeline() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      const q = gsap.utils.selector(root);

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Heading: letters neeche se upar aate hain
        gsap.from(q("[data-char]"), {
          yPercent: 110,
          rotate: 8,
          duration: 1,
          ease: "power4.out",
          stagger: 0.04,
          scrollTrigger: { trigger: q("[data-title]")[0], start: "top 85%" },
        });

        // Paragraph: scroll ke saath word by word highlight
        gsap.from(q("[data-word]"), {
          opacity: 0.15,
          stagger: 0.05,
          ease: "none",
          scrollTrigger: {
            trigger: q("[data-intro]")[0],
            start: "top 85%",
            end: "bottom 55%",
            scrub: true,
          },
        });

        // Timeline ki line scroll ke saath bharti hai
        gsap.from(q("[data-progress]"), {
          scaleY: 0,
          ease: "none",
          scrollTrigger: {
            trigger: q("[data-list]")[0],
            start: "top 70%",
            end: "bottom 70%",
            scrub: 0.6,
          },
        });

        // Har row ka reveal
        (q("[data-item]") as HTMLElement[]).forEach((item) => {
          const tl = gsap.timeline({
            scrollTrigger: { trigger: item, start: "top 85%" },
          });

          tl.from(item.querySelector("[data-line]"), {
            scaleX: 0,
            duration: 1.1,
            ease: "expo.inOut",
          }).from(
            item.querySelectorAll("[data-reveal]"),
            {
              yPercent: 110,
              duration: 0.9,
              ease: "power4.out",
              stagger: 0.08,
            },
            "-=0.6",
          );

          ScrollTrigger.create({
            trigger: item,
            start: "center 70%",
            onEnter: () => (item.dataset.active = "true"),
            onLeaveBack: () => (item.dataset.active = "false"),
          });
        });
      });

      // Mouse ke peeche chalne wala glow (sirf mouse wale devices)
      mm.add("(hover: hover) and (pointer: fine)", () => {
        const cleanups = (q("[data-item]") as HTMLElement[]).map((item) => {
          const glow = item.querySelector<HTMLDivElement>("[data-glow]");
          const xTo = gsap.quickTo(glow, "x", {
            duration: 0.5,
            ease: "power3",
          });
          const yTo = gsap.quickTo(glow, "y", {
            duration: 0.5,
            ease: "power3",
          });

          const move = (e: PointerEvent) => {
            const r = item.getBoundingClientRect();
            xTo(e.clientX - r.left);
            yTo(e.clientY - r.top);
          };

          item.addEventListener("pointermove", move);
          return () => item.removeEventListener("pointermove", move);
        });

        return () => cleanups.forEach((fn) => fn());
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      className="relative overflow-hidden bg-[#0b0b0d] px-6 py-24 text-white md:py-36"
    >
      <div className="mx-auto mb-24 max-w-7xl text-center">
        <h2
          data-title
          aria-label={title}
          className="mb-8 flex justify-center overflow-hidden pb-2 text-5xl font-semibold tracking-tight md:text-8xl"
        >
          {title.split("").map((char, i) => (
            <span key={i} data-char aria-hidden="true" className="inline-block">
              {char}
            </span>
          ))}
        </h2>

        <p
          data-intro
          className="mx-auto max-w-8xl text-lg leading-relaxed text-neutral-500 md:text-xl"
        >
          {intro.split(" ").map((word, i) => (
            <span key={i} data-word>
              {word}{" "}
            </span>
          ))}
        </p>
      </div>

      <div data-list className="relative mx-auto max-w-7xl pl-8 md:pl-12">
        {/* Timeline line */}
        <div className="absolute bottom-0 left-[5px] top-0 w-px bg-white/10">
          <div
            data-progress
            className="h-full w-full origin-top bg-[#ff9800]"
          />
        </div>

        {experiences.map((job, i) => (
          <article
            key={job.company}
            data-item
            data-active="false"
            className="group relative"
          >
            {/* Timeline dot */}
            <span className="absolute -left-8 top-1/2 h-[11px] w-[11px] -translate-y-1/2 rounded-full border border-white/30 bg-[#0b0b0d] transition-all duration-500 group-data-[active=true]:border-[#ff9800] group-data-[active=true]:bg-[#ff9800] group-data-[active=true]:shadow-[0_0_20px_#ff9800] md:-left-12" />

            <div data-line className="h-px w-full origin-left bg-white/15" />

            <div className="relative overflow-hidden">
              {/* Cursor glow */}
              <div
                data-glow
                className="pointer-events-none absolute left-0 top-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              >
                <div className="h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#ff9800]/10 blur-3xl" />
              </div>

              <div className="relative grid gap-4 py-10 md:grid-cols-[80px_1fr_auto] md:items-center md:gap-8 md:py-14">
                <div className="overflow-hidden">
                  <span
                    data-reveal
                    className="block font-mono text-sm text-neutral-500"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>

                <div className="transition-transform duration-500 ease-out md:group-hover:translate-x-4">
                  <div className="overflow-hidden pb-1">
                    <h3
                      data-reveal
                      className="text-2xl font-semibold tracking-tight transition-colors duration-300 group-hover:text-[#ff9800] md:text-5xl"
                    >
                      {job.company}
                    </h3>
                  </div>
                  <div className="mt-2 overflow-hidden">
                    <p
                      data-reveal
                      className="text-base text-neutral-400 md:text-lg"
                    >
                      {job.position}
                    </p>
                  </div>
                </div>

                <div className="overflow-hidden md:text-right">
                  <div data-reveal>
                    <p className="text-sm text-neutral-300 md:text-base">
                      {job.period}
                    </p>
                    {job.current && (
                      <span className="mt-3 inline-flex items-center gap-2 rounded-full border border-[#ff9800]/40 px-3 py-1 text-xs text-[#ff9800]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#ff9800] motion-safe:animate-pulse" />
                        Current
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </article>
        ))}

        <div className="h-px w-full bg-white/15" />
      </div>
    </section>
  );
}
