"use client";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

// Akele banaya ho to solo: true karo
const items = [
  {
    title: "Healthy Meal Preparation & Delivery",
    industry: "Food Industry",
    image: "/assets/images/work-9.png",
    link: "https://eatnaked.co/",
    solo: false,
  },
  {
    title: "Luxury Student Hostels & Co-Living Spaces",
    industry: "Student Industry",
    image: "/assets/images/work-10.png",
    link: "https://tribestays.com/student-hostel",
    solo: false,
  },
  {
    title: "Premium Streetwear & Clothing Brand",
    industry: "Fashion & Apparel Industry",
    image: "/assets/images/work-11.png",
    link: "https://5.cultish.com/",
    solo: false,
  },
  {
    title: "Luxury Skincare & Wellness Products",
    industry: "Beauty & Skincare Industry",
    image: "/assets/images/work-12.png",
    link: "https://www.ofskinandsouls.com/fr",
    solo: false,
  },
];

export default function MotionWork() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const mm = gsap.matchMedia();
      const pin = q(".m-pin")[0];
      const track = q(".m-track")[0];
      const cards: HTMLElement[] = q(".m-card");

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(q(".m-word"), {
          yPercent: 120,
          rotate: 8,
          duration: 1.2,
          ease: "expo.out",
          stagger: 0.12,
          scrollTrigger: { trigger: pin, start: "top 70%" },
        });
        gsap.to(q(".m-star"), {
          rotate: 360,
          duration: 8,
          ease: "none",
          repeat: -1,
        });
      });

      // Desktop: neeche scroll, cards side mein chalte hain
      mm.add(
        "(prefers-reduced-motion: no-preference) and (min-width: 1024px) and (min-height: 600px)",
        () => {
          gsap.set(pin, { height: "100vh" });
          gsap.set(track, {
            flexDirection: "row",
            alignItems: "center",
            width: "max-content",
          });
          const distance = () => track.scrollWidth - pin.clientWidth;

          const slide = gsap.to(track, {
            x: () => -distance(),
            ease: "none",
            scrollTrigger: {
              trigger: pin,
              start: "top top",
              end: () => `+=${distance()}`,
              pin: true,
              scrub: 1,
              invalidateOnRefresh: true,
              // Tez scroll par cards jhukte hain
              onUpdate: (self) => {
                gsap.to(cards, {
                  skewX: gsap.utils.clamp(-8, 8, self.getVelocity() / -250),
                  duration: 0.3,
                  overwrite: "auto",
                  onComplete: () =>
                    void gsap.to(cards, { skewX: 0, duration: 0.6 }),
                });
              },
            },
          });

          gsap.fromTo(
            q(".m-bg"),
            { xPercent: 0 },
            {
              xPercent: -40,
              ease: "none",
              scrollTrigger: {
                trigger: pin,
                start: "top top",
                end: () => `+=${distance()}`,
                scrub: 1,
              },
            },
          );
          gsap.fromTo(
            q(".m-fill"),
            { scaleX: 0 },
            {
              scaleX: 1,
              ease: "none",
              scrollTrigger: {
                trigger: pin,
                start: "top top",
                end: () => `+=${distance()}`,
                scrub: true,
              },
            },
          );

          cards.forEach((card, i) => {
            const inside = {
              trigger: card,
              containerAnimation: slide,
              start: "left right",
              end: "right left",
              scrub: true,
            };
            gsap.fromTo(
              card.querySelector(".m-img"),
              { xPercent: -8 },
              { xPercent: 8, ease: "none", scrollTrigger: inside },
            );
            gsap.fromTo(
              card.querySelector(".m-tilt"),
              { rotate: i % 2 ? -6 : 6, y: i % 2 ? -50 : 50 },
              {
                rotate: i % 2 ? 3 : -3,
                y: i % 2 ? 20 : -20,
                ease: "none",
                scrollTrigger: { ...inside },
              },
            );
          });
        },
      );

      // Mobile / tablet: upar-neeche reveal
      mm.add(
        "(prefers-reduced-motion: no-preference) and (max-width: 1023px)",
        () => {
          cards.forEach((card) => {
            gsap.from(card, {
              y: 80,
              autoAlpha: 0,
              duration: 1,
              ease: "expo.out",
              scrollTrigger: { trigger: card, start: "top 88%" },
            });
            gsap.from(card.querySelector(".m-frame"), {
              clipPath: "inset(0% 0% 100% 0%)",
              duration: 1.2,
              ease: "expo.inOut",
              scrollTrigger: { trigger: card, start: "top 85%" },
            });
          });
        },
      );

      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    },
    { scope: root },
  );

  return (
    <section ref={root}>
      <div className="m-pin relative flex items-center overflow-hidden bg-[#f4f1ea] py-20 text-black lg:py-0">
        <span
          aria-hidden
          className="m-bg pointer-events-none absolute bottom-0 left-0 whitespace-nowrap text-[22vw] font-black uppercase leading-none tracking-tighter text-black/[0.04]"
        >
          Motion ✦ Interaction ✦ Scroll
        </span>

        <div className="m-track relative flex w-full flex-col gap-14 px-6 md:px-16">
          <div className="shrink-0 lg:w-[38vw]">
            <span className="m-star inline-block text-5xl text-[#ff9800]">
              ✦
            </span>
            <h2 className="mt-4 text-6xl font-black uppercase leading-[0.95] tracking-tighter md:text-[7vw]">
              {["GSAP &", "Motion", "Work"].map((word, i) => (
                <span key={word} className="block overflow-hidden pb-1">
                  <span
                    className={`m-word inline-block ${i === 2 ? "text-[#ff9800]" : ""}`}
                  >
                    {word}
                  </span>
                </span>
              ))}
            </h2>
            <p className="mt-6 max-w-sm text-black/60">
              Websites with scroll animations and smooth interactions that I
              worked on.
            </p>
          </div>

          {items.map((item, i) => (
            <a
              key={item.title}
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              className="m-card group block shrink-0 lg:w-[46vw] lg:max-w-[760px]"
            >
              <div className="m-tilt">
                <div className="m-frame relative aspect-video overflow-hidden rounded-[2rem] bg-black shadow-2xl">
                  <div className="m-img absolute inset-y-0 -inset-x-[10%]">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  </div>
                  <span className="absolute left-5 top-5 rounded-full bg-black/80 px-4 py-1.5 text-xs font-bold uppercase text-white">
                    {item.solo ? "Solo Project" : "Team Project"}
                  </span>
                  <span className="absolute bottom-5 right-5 flex h-16 w-16 items-center justify-center rounded-full bg-white text-2xl transition duration-500 group-hover:rotate-45 group-hover:bg-[#ff9800]">
                    ↗
                  </span>
                </div>
                <div className="mt-6 flex items-start gap-5">
                  <span className="text-5xl font-black text-[#ff9800]">
                    0{i + 1}
                  </span>
                  <div>
                    <h3 className="text-xl font-black uppercase leading-tight tracking-tight md:text-2xl">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-xs uppercase tracking-widest text-black/50">
                      {item.industry}
                    </p>
                  </div>
                </div>
              </div>
            </a>
          ))}
        </div>

        <div
          aria-hidden
          className="absolute invisible left-16 right-1/2 top-24 hidden h-[3px] bg-black/10 lg:block"
        >
          <div className="m-fill h-full origin-left scale-x-0 bg-[#ff9800]" />
        </div>
      </div>
    </section>
  );
}