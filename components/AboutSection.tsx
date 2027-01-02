"use client";
import ParticleCanvas from "@/components/ParticleCanvas";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import { useRef } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const skills = [
  ["Frontend", "HTML5, CSS3, JavaScript (ES6+), TypeScript, React.js, Next.js"],
  ["State Management", "Redux, Redux Toolkit, Context API"],
  [
    "UI & Styling",
    "Tailwind CSS, Bootstrap 4/5, Material UI, Responsive Web Design",
  ],
  ["API Integration", "RESTful APIs, Axios, Fetch API, GraphQL, JSON"],
  [
    "Performance & Architecture",
    "SSR, SSG, Code Splitting, Lazy Loading, Memoization, Reusable Components, Performance Optimization",
  ],
  ["UI/UX & Animation", "Figma, GSAP, Canva, Photopea, CSS Animations"],
];

const intro =
  "I’m a Front-End Developer who turns ideas and designs into fast, responsive web apps with React.js, Next.js and TypeScript.";

export default function AboutSection() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    (_, contextSafe) => {
      const q = gsap.utils.selector(root);
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const at = (trigger: string, start = "top 80%") => ({
          trigger: q(trigger)[0],
          start,
        });

        // Heading words rise up
        gsap.from(q(".ab-word"), {
          yPercent: 120,
          rotate: 10,
          duration: 1.2,
          ease: "expo.out",
          stagger: 0.1,
          scrollTrigger: at(".ab-title"),
        });
        // Intro lights up word by word while scrolling
        gsap.fromTo(
          q(".ab-text"),
          { opacity: 0.12 },
          {
            opacity: 1,
            stagger: 0.1,
            ease: "none",
            scrollTrigger: {
              trigger: q(".ab-intro")[0],
              start: "top 85%",
              end: "top 45%",
              scrub: true,
            },
          },
        );
        // Skill groups and chips
        q(".ab-group").forEach((group: HTMLElement) => {
          gsap
            .timeline({ scrollTrigger: { trigger: group, start: "top 90%" } })
            .from(group.querySelector(".ab-line"), {
              scaleX: 0,
              duration: 0.9,
              ease: "expo.out",
            })
            .from(
              group.querySelector("h3"),
              { x: -30, autoAlpha: 0, duration: 0.5 },
              0.1,
            )
            .from(
              group.querySelectorAll("li"),
              {
                y: 24,
                scale: 0.6,
                autoAlpha: 0,
                duration: 0.5,
                stagger: 0.05,
                ease: "back.out(2)",
              },
              0.2,
            );
        });

        // Photo opens like a curtain
        gsap
          .timeline({ scrollTrigger: at(".ab-visual", "top 75%") })
          .from(q(".ab-frame"), {
            clipPath: "inset(100% 0% 0% 0% round 30px)",
            duration: 1.4,
            ease: "expo.inOut",
          })
          .from(
            q(".ab-img"),
            { scale: 1.6, duration: 1.8, ease: "expo.out" },
            0.2,
          )
          .from(
            q(".ab-pop"),
            {
              scale: 0,
              autoAlpha: 0,
              stagger: 0.15,
              duration: 0.7,
              ease: "back.out(2)",
            },
            0.9,
          );

        // Parallax, floating and rotating loops
        gsap.fromTo(
          q(".ab-parallax"),
          { yPercent: -6 },
          {
            yPercent: 6,
            ease: "none",
            scrollTrigger: { trigger: q(".ab-visual")[0], scrub: true },
          },
        );
        gsap.fromTo(
          q(".ab-block"),
          { rotate: 0 },
          {
            rotate: 8,
            ease: "none",
            scrollTrigger: { trigger: q(".ab-visual")[0], scrub: 1 },
          },
        );
        gsap.to(q(".ab-float"), {
          y: -16,
          duration: 2,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
          stagger: 0.6,
        });
        gsap.to(q(".ab-spin"), {
          rotate: 360,
          duration: 14,
          ease: "none",
          repeat: -1,
        });
      });

      // 3D tilt on mouse
      mm.add(
        "(prefers-reduced-motion: no-preference) and (hover: hover)",
        () => {
          const visual: HTMLElement = q(".ab-visual")[0];
          const card = q(".ab-tilt")[0];
          gsap.set(card, { transformPerspective: 900 });
          const move = contextSafe!((e: PointerEvent) => {
            const r = visual.getBoundingClientRect();
            gsap.to(card, {
              rotateY: ((e.clientX - r.left) / r.width - 0.5) * 14,
              rotateX: ((e.clientY - r.top) / r.height - 0.5) * -14,
              duration: 0.6,
            });
          });
          const leave = contextSafe!(() =>
            gsap.to(card, {
              rotateX: 0,
              rotateY: 0,
              duration: 1,
              ease: "elastic.out(1, 0.4)",
            }),
          );
          visual.addEventListener("pointermove", move);
          visual.addEventListener("pointerleave", leave);
          return () => {
            visual.removeEventListener("pointermove", move);
            visual.removeEventListener("pointerleave", leave);
          };
        },
      );
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="about"
      className="relative overflow-clip bg-white px-[5%] py-24 text-black"
    >
      <ParticleCanvas />
      <div className="relative z-10 mx-auto grid w-full max-w-[1400px] grid-cols-1 items-start gap-16 lg:grid-cols-2 lg:gap-24">
        <div>
          <h2 className="ab-title text-6xl md:text-[5.5vw] font-light leading-[1.05] tracking-tighter">
            <span className="flex gap-[0.25em]">
              <span className="overflow-hidden pb-2">
                <span className="ab-word inline-block font-bold">Know</span>
              </span>
              <span className="overflow-hidden pb-2">
                <span className="ab-word inline-block">About</span>
              </span>
            </span>
            <span className="block overflow-hidden pb-3">
              <span className="ab-word inline-block bg-gradient-to-r from-[#ff9800] to-[#ff5e00] bg-clip-text font-bold text-transparent">
                Deepak Kumar
              </span>
            </span>
          </h2>

          <p className="ab-intro mt-8 max-w-xl text-2xl md:text-3xl font-medium leading-snug">
            {intro.split(" ").map((word, i) => (
              <span key={i} className="ab-text">
                {word}{" "}
              </span>
            ))}
          </p>

          <div className="mt-12 space-y-7">
            {skills.map(([title, list]) => (
              <div key={title} className="ab-group">
                <div className="ab-line h-px origin-left bg-black/15" />
                <h3 className="my-3 text-xs font-bold uppercase tracking-widest text-[#ff9800]">
                  {title}
                </h3>
                <ul className="flex flex-wrap gap-2">
                  {list.split(", ").map((x) => (
                    <li key={x}>
                      <span className="block cursor-default rounded-full border border-black/15 bg-white px-4 py-1.5 text-sm font-medium transition duration-300 hover:-translate-y-1 hover:border-black hover:bg-black hover:text-white">
                        {x}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <Link
            href="/about"
            className="group relative mt-12 inline-flex items-center gap-3 overflow-hidden rounded-full bg-black px-8 py-4 text-sm font-bold text-white"
          >
            <span
              aria-hidden
              className="absolute inset-0 translate-y-full bg-[#ff9800] transition-transform duration-500 group-hover:translate-y-0"
            />
            <span className="relative">More About Me</span>
            <span className="relative transition-transform duration-500 group-hover:translate-x-2">
              →
            </span>
          </Link>
        </div>

        <div className="ab-visual relative mx-auto w-full max-w-[500px] lg:sticky lg:top-36">
          <div className="ab-block absolute inset-0 translate-x-3 translate-y-3 rounded-[30px] bg-[#ff9800]" />
          <div className="ab-tilt relative">
            <div className="ab-frame relative aspect-[4/5] overflow-hidden rounded-[30px] bg-zinc-100">
              <div className="ab-parallax absolute -inset-y-[8%] inset-x-0">
                <img
                  src="/assets/images/about.png"
                  alt="Deepak Kumar"
                  className="ab-img h-full w-full object-cover grayscale transition-[filter] duration-700 hover:grayscale-0"
                />
              </div>
            </div>
          </div>

          <div className="ab-pop absolute -left-2 bottom-10 md:-left-10">
            <div className="ab-float rounded-2xl bg-black px-6 py-4 text-white shadow-2xl">
              <p className="text-3xl font-bold text-[#ff9800]">4+</p>
              <p className="text-xs uppercase tracking-widest text-white/70">
                Years Experience
              </p>
            </div>
          </div>

          <div
            aria-hidden
            className="ab-pop absolute -right-2 -top-10 md:-right-10"
          >
            <div className="ab-float relative h-28 w-28 rounded-full bg-white shadow-2xl">
              <svg viewBox="0 0 100 100" className="ab-spin h-full w-full">
                <path
                  id="ab-circle"
                  d="M50,50 m-37,0 a37,37 0 1,1 74,0 a37,37 0 1,1 -74,0"
                  fill="none"
                />
                <text className="fill-black text-[9.5px] font-bold uppercase">
                  <textPath href="#ab-circle" textLength="228">
                    React.js • Next.js • TypeScript •
                  </textPath>
                </text>
              </svg>
              <span className="absolute inset-0 flex items-center justify-center text-2xl text-[#ff9800]">
                ✦
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}