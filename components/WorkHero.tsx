"use client";
import { projects } from "@/data/projects";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const stats = [
  [35, "Projects Worked On"],
  [17, "Technologies"],
  [4, "Years Experience"],
  [new Set(projects.map((p) => p.category)).size, "Categories"],
] as const;

const rows = [0, 1, 2].map((r) => projects.filter((_, i) => i % 3 === r));

export default function WorkHero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        // Screenshot wall keeps moving
        q(".w-row").forEach((row: HTMLElement, i: number) => {
          gsap.fromTo(
            row,
            { xPercent: i % 2 ? -50 : 0 },
            {
              xPercent: i % 2 ? 0 : -50,
              duration: 35 + i * 6,
              ease: "none",
              repeat: -1,
            },
          );
        });
        // Wall flattens while scrolling
        gsap.to(q(".w-wall"), {
          rotateX: 0,
          rotateZ: 0,
          scale: 1.1,
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });

        gsap
          .timeline({ defaults: { ease: "expo.out" } })
          .from(q(".w-wall"), { autoAlpha: 0, scale: 1.5, duration: 2 })
          .from(
            q(".w-letter"),
            { yPercent: 130, rotate: 15, duration: 1.2, stagger: 0.04 },
            0.2,
          )
          .from(
            q(".w-fade"),
            { y: 40, autoAlpha: 0, duration: 1, stagger: 0.12 },
            0.8,
          );

        q(".w-num").forEach((el: HTMLElement) => {
          const n = { v: 0 };
          gsap.to(n, {
            v: Number(el.dataset.to),
            duration: 2,
            delay: 1,
            ease: "power3.out",
            onUpdate: () =>
              void (el.textContent = `${Math.round(n.v)}${el.dataset.plus ?? ""}`),
          });
        });
      });
    },
    { scope: root },
  );

  const word = (text: string, style = "") => (
    <span className="block overflow-hidden whitespace-nowrap px-1">
      {text.split("").map((c, i) => (
        <span key={i} className={`w-letter inline-block ${style}`}>
          {c}
        </span>
      ))}
    </span>
  );

  return (
    <section
      ref={root}
      className="relative flex min-h-screen flex-col justify-end overflow-hidden bg-black pt-24"
    >
      <div aria-hidden className="absolute inset-0 [perspective:1000px]">
        <div
          className="w-wall absolute -inset-x-[20%] -top-[5%] space-y-4 opacity-60"
          style={{ transform: "rotateX(28deg) rotateZ(-8deg)" }}
        >
          {rows.map((row, r) => (
            <div key={r} className="w-row flex w-max">
              {[...row, ...row, ...row, ...row].map((p, i) => (
                <img
                  key={i}
                  src={p.image}
                  alt=""
                  className="mr-4 aspect-video w-60 rounded-xl object-cover md:w-96"
                />
              ))}
            </div>
          ))}
        </div>
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-black/20" />

      <div className="relative mx-auto w-full max-w-7xl px-6 pb-12">
        <h1
          aria-label="Selected Work"
          className="whitespace-nowrap text-[15vw] font-black uppercase leading-[0.9] tracking-tighter text-white md:text-[min(12vw,19vh)]"
        >
          {word("Selected")}
          {word("Work", "italic text-[#ff9800]")}
        </h1>
        <p className="w-fade mt-6 max-w-2xl leading-relaxed text-white/70 md:text-lg">
          Projects I have built or contributed to, some on my own and many with
          a team, using React.js, Next.js, JavaScript and TypeScript.
        </p>
        <dl className="w-fade mt-10 grid grid-cols-2 gap-y-6 border-t border-white/20 pt-8 md:grid-cols-4">
          {stats.map(([n, label]) => (
            <div key={label}>
              <dd
                data-to={n}
                data-plus={label === "Categories" ? "" : "+"}
                className="w-num text-4xl font-bold text-white md:text-6xl"
              >
                {n}
                {label === "Categories" ? "" : "+"}
              </dd>
              <dt className="mt-1 text-xs uppercase tracking-widest text-white/50">
                {label}
              </dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}