import Hero from "@/components/Hero";
import ParticleCanvas from "@/components/ParticleCanvas";
import Link from "next/link";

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
  ["Tools", "Git, GitHub, VS Code, Chrome DevTools"],
];

export default function Home() {
  return (
    <>
      <Hero />

      <section
        id="about"
        className="relative min-h-screen flex items-center overflow-hidden bg-white px-[5%] py-20"
      >
        <ParticleCanvas />
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center w-full max-w-[1400px] mx-auto">
          <div className="space-y-8">
            <div className="overflow-hidden">
              <h2 className="reveal-text text-6xl md:text-[5.5vw] font-light leading-[1.1] tracking-tighter text-black/70">
                <span className="font-bold text-black">Know</span> About
                <br />
                <span className="font-extralight text-zinc-400">
                  Deepak Kumar
                </span>
              </h2>
            </div>
            <p className="about-p max-w-lg text-lg leading-relaxed text-zinc-600">
              I&apos;m a{" "}
              <span className="font-medium text-black">Frontend Developer</span>{" "}
              who turns ideas and designs into fast, responsive web apps with
              React.js, Next.js and TypeScript.
            </p>
            <div className="space-y-4">
              {skills.map(([title, list]) => (
                <div key={title} className="about-p">
                  <h3 className="mb-2 text-xs font-bold uppercase tracking-widest text-[#ff9800]">
                    {title}
                  </h3>
                  <ul className="flex flex-wrap gap-2">
                    {list.split(", ").map((x) => (
                      <li
                        key={x}
                        className="rounded-full border border-black/15 bg-white px-3 py-1 text-sm font-medium text-black"
                      >
                        {x}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <Link
              href="/about"
              className="inline-flex items-center gap-3 rounded-full bg-black px-7 py-3 text-sm font-bold text-white transition-colors hover:bg-[#ff9800]"
            >
              More About Me →
            </Link>
          </div>
          <div className="main-card w-full aspect-[4/5] max-w-[550px] mx-auto rounded-[20px] overflow-hidden bg-zinc-100">
            <img
              src="/assets/images/about.png"
              alt="Deepak Kumar"
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
            />
          </div>
        </div>
      </section>

      <section
        id={"our-work"}
        className={
          "bg-[#0a0a0a] text-white py-24 px-4 md:px-6 overflow-visible"
        }
      >
        {" "}
        <div className={"max-w-7xl mx-auto"}>
          {" "}
          <div
            className={
              "flex flex-col md:flex-row justify-between items-start mb-16 md:mb-20 gap-8"
            }
          >
            {" "}
            <div className={"reveal-container"}>
              {" "}
              <p
                className={
                  "text-[#ff9800] uppercase tracking-[0.3em] text-sm font-bold mb-4"
                }
              >
                {" Our Project Studies "}
              </p>{" "}
              <h2
                className={
                  "text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tighter leading-none"
                }
              >
                {" EXPLORING "}
                <br />{" "}
                <span className={"text-zinc-500 italic font-light"}>
                  CREATIVITY.
                </span>{" "}
              </h2>{" "}
            </div>{" "}
            <Link
              href={"/work"}
              className={
                "group flex items-center gap-3 bg-[#ff9800] hover:bg-white hover:text-black transition-all duration-500 px-6 sm:px-8 py-3 sm:py-4 rounded-full font-bold text-sm sm:text-base whitespace-nowrap"
              }
            >
              {" See More Projects "}
              <span
                className={
                  "bg-white text-black rounded-full w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center group-hover:bg-black group-hover:text-white transition-colors"
                }
              >
                →
              </span>{" "}
            </Link>{" "}
          </div>{" "}
          <div className={"work-carousel-wrapper"} id={"carouselWrapper"}>
            {" "}
            <div id={"work-carousel"} className={"work-carousel"}>
              {" "}
              <div
                className={
                  "work-card group relative border border-zinc-800 rounded-[2.5rem] p-6 sm:p-8 md:p-10 lg:p-12 overflow-hidden cursor-pointer bg-[#0a0a0a]"
                }
              >
                {" "}
                <div
                  className={
                    "flex flex-col lg:flex-row gap-6 lg:gap-8 items-center"
                  }
                >
                  {" "}
                  <div className={"flex-1 space-y-4 md:space-y-6"}>
                    {" "}
                    <p
                      className={
                        "text-zinc-500 font-medium text-sm md:text-base"
                      }
                    >
                      {" Front-End Development "}
                    </p>{" "}
                    <h3
                      className={
                        "text-3xl sm:text-4xl md:text-5xl font-bold leading-tight"
                      }
                    >
                      {" Responsive Web "}
                      <br />
                      {" Development "}
                    </h3>{" "}
                    <p
                      className={
                        "text-zinc-400 leading-relaxed max-w-sm text-sm md:text-base"
                      }
                    >
                      {
                        " Building fast, responsive, and visually engaging websites using modern technologies like HTML, CSS, JavaScript, React.js, Next.js, and Tailwind CSS with a focus on performance and user experience. "
                      }
                    </p>{" "}
                    <Link
                      href={"/work"}
                      className={"flex items-center gap-4 pt-2"}
                    >
                      {" "}
                      <div
                        className={
                          "w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#ff9800] flex items-center justify-center text-black font-bold text-lg"
                        }
                      >
                        {" + "}
                      </div>{" "}
                      <div
                        className={
                          "font-bold group-hover:translate-x-2 transition-transform text-sm sm:text-base"
                        }
                      >
                        {" View Projects "}
                      </div>{" "}
                    </Link>{" "}
                  </div>{" "}
                  <div
                    className={
                      "flex-1 overflow-hidden rounded-xl w-full h-full"
                    }
                  >
                    {" "}
                    <img
                      src={"/assets/images/app-1.jpg"}
                      className={
                        "w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      }
                      alt={"Front-End Development"}
                    />{" "}
                  </div>{" "}
                </div>{" "}
              </div>{" "}
              <div
                className={
                  "work-card group relative border border-zinc-800 rounded-[2.5rem] p-6 sm:p-8 md:p-10 lg:p-12 overflow-hidden cursor-pointer bg-[#0a0a0a]"
                }
              >
                {" "}
                <div
                  className={
                    "flex flex-col lg:flex-row gap-6 lg:gap-8 items-center"
                  }
                >
                  {" "}
                  <div className={"flex-1 space-y-4 md:space-y-6"}>
                    {" "}
                    <p
                      className={
                        "text-zinc-500 font-medium text-sm md:text-base"
                      }
                    >
                      {" UI & UX Development "}
                    </p>{" "}
                    <h3
                      className={
                        "text-3xl sm:text-4xl md:text-5xl font-bold leading-tight"
                      }
                    >
                      {" UI/UX "}
                      <br />
                      {" Design "}
                    </h3>{" "}
                    <p
                      className={
                        "text-zinc-400 leading-relaxed max-w-sm text-sm md:text-base"
                      }
                    >
                      {
                        " Focuses on creating engaging and user-centered digital experiences that combine seamless functionality. "
                      }
                    </p>{" "}
                    <Link
                      href={"/work"}
                      className={"flex items-center gap-4 pt-2"}
                    >
                      {" "}
                      <div
                        className={
                          "w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#ff9800] flex items-center justify-center text-black font-bold text-lg"
                        }
                      >
                        {" + "}
                      </div>{" "}
                      <div
                        className={
                          "font-bold group-hover:translate-x-2 transition-transform text-sm sm:text-base"
                        }
                      >
                        {" View Projects "}
                      </div>{" "}
                    </Link>{" "}
                  </div>{" "}
                  <div
                    className={
                      "flex-1 overflow-hidden rounded-xl w-full h-full"
                    }
                  >
                    {" "}
                    <img
                      src={"/assets/images/uiux-1.jpg"}
                      className={
                        "w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      }
                      alt={"UI/UX Design"}
                    />{" "}
                  </div>{" "}
                </div>{" "}
              </div>{" "}
              <div
                className={
                  "work-card group relative border border-zinc-800 rounded-[2.5rem] p-6 sm:p-8 md:p-10 lg:p-12 overflow-hidden cursor-pointer bg-[#0a0a0a]"
                }
              >
                {" "}
                <div
                  className={
                    "flex flex-col lg:flex-row gap-6 lg:gap-8 items-center"
                  }
                >
                  {" "}
                  <div className={"flex-1 space-y-4 md:space-y-6"}>
                    {" "}
                    <p
                      className={
                        "text-zinc-500 font-medium text-sm md:text-base"
                      }
                    >
                      {" Front End Development "}
                    </p>{" "}
                    <h3
                      className={
                        "text-3xl sm:text-4xl md:text-5xl font-bold leading-tight"
                      }
                    >
                      {" React.js & Next.js "}
                    </h3>{" "}
                    <p
                      className={
                        "text-zinc-400 leading-relaxed max-w-sm text-sm md:text-base"
                      }
                    >
                      {
                        " Develop modern, responsive React.js and Next.js applications with reusable components, optimized performance, SEO-friendly architecture, and seamless experiences across all devices. "
                      }
                    </p>{" "}
                    <Link
                      href={"/work"}
                      className={"flex items-center gap-4 pt-2"}
                    >
                      {" "}
                      <div
                        className={
                          "w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#ff9800] flex items-center justify-center text-black font-bold text-lg"
                        }
                      >
                        {" + "}
                      </div>{" "}
                      <div
                        className={
                          "font-bold group-hover:translate-x-2 transition-transform text-sm sm:text-base"
                        }
                      >
                        {" View Projects "}
                      </div>{" "}
                    </Link>{" "}
                  </div>{" "}
                  <div
                    className={
                      "flex-1 overflow-hidden rounded-xl w-full h-full"
                    }
                  >
                    {" "}
                    <img
                      src={"/assets/images/reactjs.jpg"}
                      className={
                        "w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      }
                      alt={"Business Analyst"}
                    />{" "}
                  </div>{" "}
                </div>{" "}
              </div>{" "}
              <div
                className={
                  "work-card group relative border border-zinc-800 rounded-[2.5rem] p-6 sm:p-8 md:p-10 lg:p-12 overflow-hidden cursor-pointer bg-[#0a0a0a]"
                }
              >
                {" "}
                <div
                  className={
                    "flex flex-col lg:flex-row gap-6 lg:gap-8 items-center"
                  }
                >
                  {" "}
                  <div className={"flex-1 space-y-4 md:space-y-6"}>
                    {" "}
                    <p
                      className={
                        "text-zinc-500 font-medium text-sm md:text-base"
                      }
                    >
                      {" Web Development "}
                    </p>{" "}
                    <h3
                      className={
                        "text-3xl sm:text-4xl md:text-5xl font-bold leading-tight"
                      }
                    >
                      {" Web Platform "}
                      <br />
                      {" Revamp "}
                    </h3>{" "}
                    <p
                      className={
                        "text-zinc-400 leading-relaxed max-w-sm text-sm md:text-base"
                      }
                    >
                      {
                        " Developing fast, responsive, and visually engaging websites using modern front-end technologies. We prioritize clean code, intuitive user experiences, and seamless performance across all devices. "
                      }
                    </p>{" "}
                    <Link
                      href={"/work"}
                      className={"flex items-center gap-4 pt-2"}
                    >
                      {" "}
                      <div
                        className={
                          "w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#ff9800] flex items-center justify-center text-black font-bold text-lg"
                        }
                      >
                        {" + "}
                      </div>{" "}
                      <div
                        className={
                          "font-bold group-hover:translate-x-2 transition-transform text-sm sm:text-base"
                        }
                      >
                        {" View Projects "}
                      </div>{" "}
                    </Link>{" "}
                  </div>{" "}
                  <div
                    className={
                      "flex-1 overflow-hidden rounded-xl w-full h-full"
                    }
                  >
                    {" "}
                    <img
                      src={"/assets/images/Work Technologies.jpg"}
                      className={
                        "w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      }
                      alt={"Web Platform Revamp"}
                    />{" "}
                  </div>{" "}
                </div>{" "}
              </div>{" "}
              <div
                className={
                  "work-card group relative border border-zinc-800 rounded-[2.5rem] p-6 sm:p-8 md:p-10 lg:p-12 overflow-hidden cursor-pointer bg-[#0a0a0a]"
                }
              >
                {" "}
                <div
                  className={
                    "flex flex-col lg:flex-row gap-6 lg:gap-8 items-center"
                  }
                >
                  {" "}
                  <div className={"flex-1 space-y-4 md:space-y-6"}>
                    {" "}
                    <p
                      className={
                        "text-zinc-500 font-medium text-sm md:text-base"
                      }
                    >
                      {" Software Platform "}
                    </p>{" "}
                    <h3
                      className={
                        "text-3xl sm:text-4xl md:text-5xl font-bold leading-tight"
                      }
                    >
                      {" Business "}
                      <br />
                      {" Analyst "}
                    </h3>{" "}
                    <p
                      className={
                        "text-zinc-400 leading-relaxed max-w-sm text-sm md:text-base"
                      }
                    >
                      {
                        " A Business Analyst bridges business needs and technical solutions by analyzing processes, gathering requirements, and ensuring project outcomes align with organizational goals. "
                      }
                    </p>{" "}
                    <Link
                      href={"/work"}
                      className={"flex items-center gap-4 pt-2"}
                    >
                      {" "}
                      <div
                        className={
                          "w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#ff9800] flex items-center justify-center text-black font-bold text-lg"
                        }
                      >
                        {" + "}
                      </div>{" "}
                      <div
                        className={
                          "font-bold group-hover:translate-x-2 transition-transform text-sm sm:text-base"
                        }
                      >
                        {" View Projects "}
                      </div>{" "}
                    </Link>{" "}
                  </div>{" "}
                  <div
                    className={
                      "flex-1 overflow-hidden rounded-xl w-full h-full"
                    }
                  >
                    {" "}
                    <img
                      src={"/assets/images/bussiness.webp"}
                      className={
                        "w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      }
                      alt={"Business Analyst"}
                    />{" "}
                  </div>{" "}
                </div>{" "}
              </div>{" "}
            </div>{" "}
          </div>{" "}
          <div
            className={
              "mt-8 md:mt-12 max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-end gap-10 reveal"
            }
          >
            {" "}
            <div className={"max-w-xs"}>
              {" "}
              <p className={"text-[#ff9800] font-bold mb-2"}>
                {" Crafting Exceptional User Experiences "}
              </p>{" "}
              <p className={"text-zinc-500 text-sm italic"}>
                {
                  " Building fast, responsive, and visually engaging interfaces with modern front-end technologies. "
                }
              </p>{" "}
            </div>{" "}
            <div className={"text-right"}>
              {" "}
              <a
                href={"https://www.linkedin.com/in/deepak-kumar-bb49a0240/"}
                target={"_blank"}
                rel={"noopener noreferrer"}
                className={
                  "inline-flex items-center gap-4 bg-white text-black px-6 sm:px-8 py-3 rounded-full text-xs sm:text-sm font-bold hover:bg-[#ff9800] hover:text-white transition-all group"
                }
              >
                {" Follow us on LinkedIn "}
                <span
                  className={"group-hover:translate-x-2 transition-transform"}
                >
                  →
                </span>{" "}
              </a>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </section>
      <section
        id={"interactive-services"}
        className={
          "relative bg-[#0a0a0a] text-white flex items-center justify-center overflow-hidden py-16 md:py-24"
        }
      >
        {" "}
        <div
          className={"absolute inset-0 opacity-10 pointer-events-none"}
          style={{
            backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)",
            backgroundSize: "30px 30px",
          }}
        />{" "}
        <div
          className={
            "relative z-20 flex flex-col items-center gap-3 md:gap-4 text-center"
          }
        >
          {" "}
          <div
            className={"service-link group cursor-pointer"}
            data-service={"branding"}
          >
            {" "}
            <h2
              className={
                "text-[12vw] sm:text-[10vw] md:text-[8vw] font-bold uppercase tracking-tighter opacity-30 transition-opacity group-hover:opacity-100"
              }
            >
              {" Web Applications "}
            </h2>{" "}
          </div>{" "}
          <div
            className={"service-link group cursor-pointer"}
            data-service={"uiux"}
          >
            {" "}
            <h2
              className={
                "text-[12vw] sm:text-[10vw] md:text-[8vw] font-bold uppercase tracking-tighter opacity-30 transition-opacity group-hover:opacity-100"
              }
            >
              {" UI/UX "}
            </h2>{" "}
          </div>{" "}
          <div
            className={"service-link group cursor-pointer"}
            data-service={"framer"}
          >
            {" "}
            <h2
              className={
                "text-[12vw] sm:text-[10vw] md:text-[8vw] font-bold uppercase tracking-tighter opacity-30 transition-opacity group-hover:opacity-100"
              }
            >
              {" Framer "}
            </h2>{" "}
          </div>{" "}
          <div
            className={"service-link group cursor-pointer"}
            data-service={"animation"}
          >
            {" "}
            <h2
              className={
                "text-[12vw] sm:text-[10vw] md:text-[8vw] font-bold uppercase tracking-tighter opacity-30 transition-opacity group-hover:opacity-100"
              }
            >
              {" Development "}
            </h2>{" "}
          </div>{" "}
        </div>{" "}
        <div
          id={"image-container"}
          className={"absolute inset-0 z-10 pointer-events-none"}
        >
          {" "}
          <img
            src={"/assets/images/service1-1.webp"}
            className={
              "service-imgs branding absolute w-32 sm:w-40 md:w-48 rounded-xl shadow-2xl opacity-0 top-[8%] left-[5%] md:top-[15%] md:left-[10%]"
            }
          />{" "}
          <img
            src={"/assets/images/service1-2.webp"}
            className={
              "service-imgs branding hidden sm:block absolute w-48 md:w-64 rounded-xl shadow-2xl opacity-0 top-[10%] right-[15%]"
            }
          />{" "}
          <img
            src={"/assets/images/service1-3.webp"}
            className={
              "service-imgs uiux absolute w-36 sm:w-44 md:w-56 rounded-xl shadow-2xl opacity-0 bottom-[12%] left-[8%] md:bottom-[20%] md:left-[15%]"
            }
          />{" "}
          <img
            src={"/assets/images/service1-4.webp"}
            className={
              "service-imgs uiux hidden sm:block absolute w-56 md:w-72 rounded-xl shadow-2xl opacity-0 top-[25%] right-[10%]"
            }
          />{" "}
          <img
            src={"/assets/images/framer.jpeg"}
            className={
              "service-imgs framer absolute w-36 sm:w-44 md:w-60 rounded-xl shadow-2xl opacity-0 top-[55%] left-[4%]"
            }
          />{" "}
          <img
            src={"/assets/images/framer-1.png"}
            className={
              "service-imgs framer hidden sm:block absolute w-90 md:w-100 rounded-xl shadow-2xl opacity-0 bottom-[10%] right-[0%]"
            }
          />{" "}
          <img
            src={"/assets/images/react.png"}
            className={
              "service-imgs animation absolute w-40 sm:w-48 md:w-80 rounded-xl shadow-2xl opacity-0 bottom-[18%] left-[25%]"
            }
          />{" "}
          <img
            src={"/assets/images/app-1.jpg"}
            className={
              "service-imgs animation hidden sm:block absolute w-32 md:w-44 rounded-xl shadow-2xl opacity-0 top-[5%] left-[45%]"
            }
          />{" "}
        </div>{" "}
      </section>
      <section
        className={
          "w-full max-w-[1360px] mx-auto px-6 py-14 md:pt-[100px] md:pb-[120px]"
        }
      >
        {" "}
        <h1 className={"text-4xl md:text-[100px] font-semibold mb-16"}>
          {" "}
          <span className={"text-[#ff9800] text-[50px] font-bold"}>
            {" My "}
          </span>
          {" Superpowers "}
        </h1>{" "}
        <div
          id={"skills-grid"}
          className={
            "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 max-w-6xl mx-auto px-4"
          }
        >
          {" "}
          <div
            className={
              "skill-card bg-[#111] border border-zinc-800 p-8 rounded-3xl flex flex-col items-center justify-center transition-colors hover:border-[#ff9800] group"
            }
          >
            {" "}
            <img
              src={
                "https://upload.wikimedia.org/wikipedia/commons/6/61/HTML5_logo_and_wordmark.svg"
              }
              className={
                "h-12 w-auto mb-6 grayscale group-hover:grayscale-0 transition-all"
              }
            />{" "}
            <p
              className={"text-xs uppercase tracking-widest text-gray-500 mt-1"}
            >
              {" HTML5 "}
            </p>{" "}
          </div>{" "}
          <div
            className={
              "skill-card bg-[#111] border border-zinc-800 p-8 rounded-3xl flex flex-col items-center justify-center transition-colors hover:border-[#ff9800] group"
            }
          >
            {" "}
            <img
              src={
                "https://upload.wikimedia.org/wikipedia/commons/d/d5/CSS3_logo_and_wordmark.svg"
              }
              className={
                "h-12 w-auto mb-6 grayscale group-hover:grayscale-0 transition-all"
              }
            />{" "}
            <p
              className={"text-xs uppercase tracking-widest text-gray-500 mt-1"}
            >
              {" CSS3 "}
            </p>{" "}
          </div>{" "}
          <div
            className={
              "skill-card bg-[#111] border border-zinc-800 p-8 rounded-3xl flex flex-col items-center justify-center transition-colors hover:border-[#ff9800] group"
            }
          >
            {" "}
            <img
              src={"/assets/images/img_javascript_480.jpg"}
              className={
                "h-10 w-auto mb-8 grayscale group-hover:grayscale-0 transition-all"
              }
            />{" "}
            <p
              className={"text-xs uppercase tracking-widest text-gray-500 mt-1"}
            >
              {" Javascript "}
            </p>{" "}
          </div>{" "}
          <div
            className={
              "skill-card bg-[#111] border border-zinc-800 p-8 rounded-3xl flex flex-col items-center justify-center transition-colors hover:border-[#ff9800] group"
            }
          >
            {" "}
            <img
              src={
                "https://ajeetchaulagain.com/static/7cb4af597964b0911fe71cb2f8148d64/87351/express-js.png"
              }
              className={
                "h-12 w-auto mb-6 grayscale group-hover:grayscale-0 transition-all"
              }
            />{" "}
            <p
              className={"text-xs uppercase tracking-widest text-gray-500 mt-1"}
            >
              {" express-js "}
            </p>{" "}
          </div>{" "}
          <div
            className={
              "skill-card bg-[#111] border border-zinc-800 p-8 rounded-3xl flex flex-col items-center justify-center transition-colors hover:border-[#ff9800] group"
            }
          >
            {" "}
            <img
              src={
                "https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg"
              }
              className={
                "h-12 w-auto mb-6 grayscale group-hover:grayscale-0 transition-all"
              }
            />{" "}
            <p
              className={"text-xs uppercase tracking-widest text-gray-500 mt-1"}
            >
              {" React js "}
            </p>{" "}
          </div>{" "}
          <div
            className={
              "skill-card bg-[#111] border border-zinc-800 p-8 rounded-3xl flex flex-col items-center justify-center transition-colors hover:border-[#ff9800] group"
            }
          >
            {" "}
            <img
              src={
                "https://upload.wikimedia.org/wikipedia/commons/8/8e/Nextjs-logo.svg"
              }
              className={
                "h-10 w-auto mb-6 invert grayscale group-hover:grayscale-0 transition-all"
              }
            />{" "}
            <p
              className={"text-xs uppercase tracking-widest text-gray-500 mt-1"}
            >
              {" Next js "}
            </p>{" "}
          </div>{" "}
          <div
            className={
              "skill-card bg-[#111] border border-zinc-800 p-8 rounded-3xl flex flex-col items-center justify-center transition-colors hover:border-[#ff9800] group"
            }
          >
            {" "}
            <img
              src={
                "https://upload.wikimedia.org/wikipedia/commons/b/b2/Bootstrap_logo.svg"
              }
              className={
                "h-10 w-auto mb-8 grayscale group-hover:grayscale-0 transition-all"
              }
            />{" "}
            <p
              className={"text-xs uppercase tracking-widest text-gray-500 mt-1"}
            >
              {" Bootstrap "}
            </p>{" "}
          </div>{" "}
          <div
            className={
              "skill-card bg-[#111] border border-zinc-800 p-8 rounded-3xl flex flex-col items-center justify-center transition-colors hover:border-[#ff9800] group"
            }
          >
            {" "}
            <img
              src={
                "https://upload.wikimedia.org/wikipedia/commons/3/33/Figma-logo.svg"
              }
              className={
                "h-12 w-auto mb-6 grayscale group-hover:grayscale-0 transition-all"
              }
            />{" "}
            <p
              className={"text-xs uppercase tracking-widest text-gray-500 mt-1"}
            >
              {" Figma "}
            </p>{" "}
          </div>{" "}
          <div
            className={
              "skill-card bg-[#111] border border-zinc-800 p-8 rounded-3xl flex flex-col items-center justify-center transition-colors hover:border-[#ff9800] group"
            }
          >
            {" "}
            <svg
              className={
                "h-12 w-auto mb-6 fill-zinc-600 group-hover:fill-white transition-all"
              }
              viewBox={"0 0 24 24"}
              xmlns={"http://www.w3.org/2000/svg"}
            >
              {" "}
              <path
                d={
                  "M12 0L2.4 6v12L12 24l9.6-6V6L12 0zm0 2.4l7.2 4.5V11L12 6.5 4.8 11V6.9l7.2-4.5zm0 19.2l-7.2-4.5v-4.1l7.2 4.5 7.2-4.5v4.1l-7.2 4.5z"
                }
              />{" "}
            </svg>{" "}
            <p
              className={"text-xs uppercase tracking-widest text-gray-500 mt-1"}
            >
              {" Framer "}
            </p>{" "}
          </div>{" "}
          <div
            className={
              "skill-card bg-[#111] border border-zinc-800 p-8 rounded-3xl flex flex-col items-center justify-center transition-colors hover:border-[#ff9800] group"
            }
          >
            {" "}
            <img
              src={
                "https://upload.wikimedia.org/wikipedia/commons/d/d5/Tailwind_CSS_Logo.svg"
              }
              className={
                "h-8 w-auto mb-10 grayscale group-hover:grayscale-0 transition-all"
              }
            />{" "}
            <p
              className={"text-xs uppercase tracking-widest text-gray-500 mt-1"}
            >
              {" Tailwind "}
            </p>{" "}
          </div>{" "}
          <div
            className={
              "skill-card bg-[#111] border border-zinc-800 p-8 rounded-3xl flex flex-col items-center justify-center transition-colors hover:border-[#ff9800] group"
            }
          >
            {" "}
            <img
              src={
                "https://upload.wikimedia.org/wikipedia/commons/9/96/Sass_Logo_Color.svg"
              }
              className={
                "h-12 w-auto mb-6 grayscale group-hover:grayscale-0 transition-all"
              }
            />{" "}
            <p
              className={"text-xs uppercase tracking-widest text-gray-500 mt-1"}
            >
              {" Sass "}
            </p>{" "}
          </div>{" "}
          <div
            className={
              "skill-card bg-[#111] border border-zinc-800 p-8 rounded-3xl flex flex-col items-center justify-center transition-colors hover:border-[#ff9800] group"
            }
          >
            {" "}
            <img
              src={"/assets/images/gsap.png"}
              className={
                "w-24 w-auto grayscale group-hover:grayscale-0 transition-all"
              }
            />{" "}
            <p
              className={"text-xs uppercase tracking-widest text-gray-500 mt-1"}
            >
              {" GSAP "}
            </p>{" "}
          </div>{" "}
        </div>{" "}
      </section>
      <section
        className={
          "relative bg-[#0b0b0d] text-white py-24 px-6 overflow-hidden"
        }
      >
        {" "}
        <div className={"max-w-5xl mx-auto text-center mb-20"}>
          {" "}
          <h2 className={"text-4xl md:text-8xl font-semibold mb-6"}>
            Experience
          </h2>{" "}
          <p
            className={
              "text-[#6e6e6e] max-w-6xl mx-auto text-base md:text-lg leading-relaxed"
            }
          >
            {
              " Over the past 4 years, I have built responsive, user-friendly web applications and interactive interfaces using modern front-end technologies. I enjoy turning creative designs into high-performance digital experiences while continuously learning and adopting the latest web development practices. "
            }
          </p>{" "}
        </div>{" "}
        <div className={"max-w-7xl mx-auto"}>
          {" "}
          <div className={"experience-item"}>
            {" "}
            <div>
              {" "}
              <p className={"label"}>Company Name</p>{" "}
              <p className={"value"}>Neebha Web Services Pvt.Ltd</p>{" "}
            </div>{" "}
            <div>
              {" "}
              <p className={"label"}>Position</p>{" "}
              <p className={"value"}>Front-End Developer</p>{" "}
            </div>{" "}
            <div className={"text-right"}>
              {" "}
              <p className={"label"}>Period</p>{" "}
              <p className={"value"}>June/2025 – Present</p>{" "}
            </div>{" "}
          </div>{" "}
          <div className={"experience-item"}>
            {" "}
            <div>
              {" "}
              <p className={"label"}>Company Name</p>{" "}
              <p className={"value"}>Milan Advanced Technologies</p>{" "}
            </div>{" "}
            <div>
              {" "}
              <p className={"label"}>Position</p>{" "}
              <p className={"value"}>Front-End Developer</p>{" "}
            </div>{" "}
            <div className={"text-right"}>
              {" "}
              <p className={"label"}>Period</p>{" "}
              <p className={"value"}>May/2023 – Jun/2025</p>{" "}
            </div>{" "}
          </div>{" "}
          <div className={"experience-item"}>
            {" "}
            <div>
              {" "}
              <p className={"label"}>Company Name</p>{" "}
              <p className={"value"}>Rapid Smart Software</p>{" "}
            </div>{" "}
            <div>
              {" "}
              <p className={"label"}>Position</p>{" "}
              <p className={"value"}>Web Designer</p>{" "}
            </div>{" "}
            <div className={"text-right"}>
              {" "}
              <p className={"label"}>Period</p>{" "}
              <p className={"value"}>Apr/2022 – Mar/2023</p>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </section>
    </>
  );
}
