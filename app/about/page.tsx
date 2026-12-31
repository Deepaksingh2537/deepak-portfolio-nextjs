import Link from "next/link";
import AboutMotion from "@/components/AboutMotion";
import ParticleCanvas from "@/components/ParticleCanvas";

// Numbers aur experience yahin se badlo
const stats = [
  { value: 4, suffix: "+", label: "Years Experience" },
  { value: 35, suffix: "+", label: "Projects" },
  { value: 17, suffix: "+", label: "Technologies" },
  { value: 3, suffix: "", label: "Companies" },
];

const steps = [
  [
    "Understand",
    "Goals, users and requirements are clear before the first line of code.",
  ],
  [
    "Plan",
    "Break the design into reusable components and decide how data will flow.",
  ],
  [
    "Build",
    "Responsive, typed and readable code with React.js, Next.js and TypeScript.",
  ],
  [
    "Refine",
    "Test across devices, improve speed and accessibility, then ship.",
  ],
];

const experience = [
  ["Neebha Web Services Pvt. Ltd", "Front-End Developer", "Jun 2025 – Present"],
  ["Milan Advance Technologies", "Front-End Developer", "May 2023 – Jun 2025"],
  ["Rapid Smart Software", "Web Designer", "Apr 2022 – Mar 2023"],
];

function AboutIntro() {
  return (
    <section
      id="about"
      className="relative min-h-screen flex items-center overflow-hidden bg-white px-[5%] py-20"
    >
      <ParticleCanvas />
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center w-full max-w-[1400px] mx-auto">
        <div className="space-y-8">
          <div className="overflow-hidden">
            <h2 className="a-head text-6xl md:text-[5.5vw] font-light leading-[1.1] tracking-tighter text-black/70">
              <span className="font-bold text-black">My</span> Journey
            </h2>
          </div>
          <p className="a-item max-w-lg text-lg leading-relaxed text-zinc-600">
            I started as a Web Designer in 2022 and moved into front-end
            development in 2023. Today I build interfaces with React.js, Next.js
            and TypeScript, with a focus on clean code, UI/UX, performance and
            accessibility.
          </p>
          <div className="space-y-5">
            {[
              [
                "Build",
                "Reusable components and responsive layouts for every screen size.",
              ],
              [
                "Connect",
                "REST API integration and state management with Redux.",
              ],
              [
                "Polish",
                "Smooth animations, fast loading and accessible interfaces.",
              ],
            ].map(([title, text], i) => (
              <div
                key={title}
                className="a-item flex gap-5 border-t border-black/10 pt-5"
              >
                <span className="font-bold text-[#ff9800]">0{i + 1}</span>
                <div>
                  <h3 className="font-bold uppercase tracking-widest text-sm text-black">
                    {title}
                  </h3>
                  <p className="text-zinc-500">{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="a-photo w-full aspect-[5/5] max-w-[550px] mx-auto rounded-[4px] overflow-hidden bg-zinc-100">
          <img
            src="/assets/images/about.png"
            alt="Deepak Kumar"
            className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
          />
        </div>
      </div>
    </section>
  );
}

export default function About() {
  return (
    <div id="about-root">
      <AboutMotion />
      <section
        id="about-us"
        className="relative mt-20 py-24 px-6 bg-[#0a0a0a] text-center overflow-hidden"
      >
        <div className="relative z-10 max-w-6xl mx-auto">
          <p className="text-[#ff9800] uppercase tracking-[0.3em] text-sm font-bold mb-6">
            Frontend Developer · Chandigarh, India
          </p>
          <div className="overflow-hidden">
            <h1
              aria-label="About Me"
              className="text-[12vw] md:text-[7vw] font-bold text-white tracking-tighter leading-none uppercase"
            >
              {Array.from("About Me").map((c, i) => (
                <span
                  key={i}
                  aria-hidden
                  className={`a-char inline-block whitespace-pre ${i > 5 ? "text-[#ff9800] italic" : ""}`}
                >
                  {c}
                </span>
              ))}
            </h1>
          </div>
          <p className="max-w-3xl mx-auto mt-6 text-gray-400 md:text-lg leading-relaxed">
            I build web interfaces that look good, load fast and are easy to
            use, from the first layout to the live website.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 mt-16">
            {stats.map((s) => (
              <div
                key={s.label}
                className="a-stat bg-white/5 border border-white/10 rounded-3xl p-6 md:p-8 hover:border-[#ff9800] transition-colors duration-500"
              >
                <p className="text-3xl md:text-5xl font-bold text-white">
                  <span className="counter" data-target={s.value}>
                    0
                  </span>
                  {s.suffix}
                </p>
                <p className="text-gray-400 mt-2">{s.label}</p>
              </div>
            ))}
          </div>
          <div className="flex justify-center pt-12">
            <div id="magnetic-area" className="p-8 -m-8">
              <a
                id="magnetic-btn"
                href="https://www.linkedin.com/in/deepak-kumar-bb49a0240/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block rounded-full bg-white px-8 py-3 text-sm font-bold text-black hover:bg-[#ff9800] hover:text-white transition-colors"
              >
                FOLLOW ME ON LINKEDIN →
              </a>
            </div>
          </div>
        </div>
        <div className="a-glow absolute -bottom-20 -right-20 w-96 h-96 bg-[#ff9800] rounded-full blur-[120px] opacity-20 pointer-events-none" />
      </section>

      <div className="overflow-hidden bg-[#ff9800] py-4 text-black" aria-hidden>
        <div className="a-marquee flex w-max whitespace-nowrap text-2xl md:text-4xl font-bold uppercase">
          {[0, 1].map((k) => (
            <span key={k} className="pr-8">
              React.js ✦ Next.js ✦ TypeScript ✦ Tailwind CSS ✦ Redux ✦ GSAP ✦
              REST APIs ✦
            </span>
          ))}
        </div>
      </div>

      <AboutIntro />

      <section className="bg-black text-white py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="a-head text-4xl md:text-7xl font-bold tracking-tighter mb-14">
            How I <span className="text-[#ff9800] italic">Work</span>
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map(([title, text], i) => (
              <div
                key={title}
                className="a-card rounded-3xl border border-white/10 bg-white/5 p-8 hover:border-[#ff9800] transition-colors"
              >
                <p className="text-[#ff9800] font-bold mb-8">0{i + 1}</p>
                <h3 className="text-xl font-bold uppercase tracking-widest mb-3">
                  {title}
                </h3>
                <p className="text-zinc-400 leading-relaxed">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#0b0b0d] text-white py-24 px-6">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h2 className="text-4xl md:text-8xl font-semibold mb-6">
            Experience
          </h2>
          <p className="text-zinc-500 md:text-lg leading-relaxed">
            Over four years across web design and front-end development, turning
            designs into responsive, user-friendly web applications.
          </p>
        </div>
        <div className="relative max-w-7xl mx-auto">
          <div className="a-line absolute left-0 top-0 h-full w-[2px] origin-top bg-[#ff9800]" />
          {experience.map(([company, position, period]) => (
            <div
              key={company}
              className="a-job grid gap-6 md:grid-cols-3 border-t border-white/10 py-10 pl-6"
            >
              <div>
                <p className="label">Company Name</p>
                <p className="value">{company}</p>
              </div>
              <div>
                <p className="label">Position</p>
                <p className="value">{position}</p>
              </div>
              <div className="md:text-right">
                <p className="label">Period</p>
                <p className="value">{period}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white text-black py-20 px-6 text-center">
        <h2 className="a-head text-3xl md:text-6xl font-bold tracking-tighter mb-8">
          Have a project or a role in mind?
        </h2>
        <div className="flex flex-wrap justify-center gap-4">
          <Link
            href="/contact"
            className="magnetic-btn group relative inline-flex overflow-hidden rounded-full bg-black px-8 py-3 font-bold text-white hover:shadow-[0_10px_30px_rgba(255,152,0,0.45)]"
          >
            <span className="absolute inset-0 translate-y-full bg-[#ff9800] transition-transform duration-500 ease-out group-hover:translate-y-0" />
            <span className="relative flex items-center gap-2">
              Contact Me
              <span className="transition-transform duration-300 group-hover:translate-x-2">
                →
              </span>
            </span>
          </Link>

          <Link
            href="/work"
            className="magnetic-btn group relative inline-flex overflow-hidden rounded-full border border-black px-8 py-3 font-bold"
          >
            <span className="absolute inset-0 translate-y-full bg-black transition-transform duration-500 ease-out group-hover:translate-y-0" />
            <span className="relative flex items-center gap-2 transition-colors duration-500 group-hover:text-white">
              See My Work
              <span className="transition-transform duration-300 group-hover:-rotate-45">
                →
              </span>
            </span>
          </Link>
        </div>
      </section>
    </div>
  );
}
