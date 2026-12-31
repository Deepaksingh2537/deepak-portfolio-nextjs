import ParticleCanvas from "@/components/ParticleCanvas";
import Link from "next/link";
export default function Home() {
  return (
    <>
      <section
        id={"hero"}
        className={
          "relative min-h-screen flex items-center justify-center px-[5%] py-10 md:py-20 overflow-hidden bg-black"
        }
      >
        {" "}
        <canvas
          id={"three-canvas"}
          className={"absolute inset-0 z-0 pointer-events-none opacity-40"}
        />
        
        {" "}
        <div
          className={
            "relative w-full grid grid-cols-1 py-[40px] md:py-[60px] md:grid-cols-12 gap-6 items-center"
          }
        >
          {" "}
          <div className={"md:col-span-8 self-start pt-20 md:pt-12"}>
            {" "}
            <p
              id={"animated-text"}
              className={
                "text-2xl md:text-[24px] font-medium mb-4 text-white leading-[1.1] reveal max-w-3xl"
              }
            >
              {" "}
              <span className={"line leading-[1.2]"}>
                {" "}
                <span className={"word"}>Frontend Developer</span>{" "}
                <span className={"word"}>specializing in</span>
                <br /> <span className={"word"}>
                  {"React.js, Next.js &"}
                </span>{" "}
                <span className={"word"}>TypeScript</span>
                <br /> <span className={"word"}>
                  {"UI & UX Development"}
                </span>{" "}
                <span className={"word"}>{"building "}</span>
                <br /> <span className={"word"}>
                  {" scalable E-Commerce"}
                </span>{" "}
                <span className={"word"}>{"& CRM "}</span>
                <br />{" "}
                <span className={"word"}>Business Applications</span>{" "}
              </span>{" "}
            </p>{" "}
          </div>{" "}
          <div
            className={
              "md:col-span-4 flex flex-col items-end self-start md:pt-12"
            }
          >
            {" "}
            <div className={"flex items-start"}>
              {" "}
              <span
                id={"hero-counter"}
                className={
                  "text-4xl sync font-bold text-[#ff9800] leading-none"
                }
              >
                0
              </span>{" "}
              <span
                className={
                  "text-4xl sync font-bold text-[#ff9800] leading-none"
                }
              >
                +
              </span>{" "}
            </div>{" "}
            <p
              className={
                "anim-text text-[16px] uppercase tracking-[0.2em] text-white font-bold text-right mt-2"
              }
            >
              {" Projects Delivered "}
              <br />
              {" Successfully "}
            </p>{" "}
          </div>{" "}
          <div
            className={
              "md:col-span-12 py-12 relative top-[100px] md:z-0 z-10 md:top-[100px] top-[220px] reveal"
            }
          >
            {" "}
            <h1
              id={"hero-title"}
              className={
                "text-[14vw] font-bold md:text-[12vw] font-bold sync leading-[0.8] tracking-tighter text-center"
              }
            >
              {" "}
              <span className={"word-create"} />
              {" "}
              <span className={"word-studio"} />
              {" "}
              <span className={"word-developer"} />
              <span className={"cursor"} />{" "}
            </h1>{" "}
          </div>{" "}
          <div
            className={
              "z-10 md:col-span-6 flex flex-col gap-6 reveal md:pt-0 pt-[150px]"
            }
          >
            {" "}
            <div
              className={
                "text-[10px] md:text-[16px] font-bold text-white md:text-white/80 md:leading-relaxed"
              }
            >
              {
                " Frontend Developer | React.js & Next.js Building scalable responsive"
              }
              <br />
              {
                " and high-performance web applications with React.js, Next.js, "
              }
              <br />
              {" TypeScript and modern UI technologies. "}
            </div>{" "}
            <div className={"flex gap-4"}>
              {" "}
              <Link
                href={"/work"}
                className={
                  "px-8 py-3 hover:bg-[#ff9800] hover:text-white sync text-[14px] font-bold font-[Poppins] bg-white text-black transition-all inline-block text-center cursor-pointer"
                }
              >
                {" SEE WORK → "}
              </Link>{" "}
              <a
                href={
                  "https://wa.me/919463360914?text=Hello Deepak! I came across your portfolio and would like to discuss a potential opportunity with you. Are you available to connect and discuss the details?"
                }
                target={"_blank"}
                className={
                  "px-8 py-3 border border-white/20 text-white sync text-[14px] font-bold font-[Poppins] hover:bg-white hover:text-black transition-all inline-block text-center cursor-pointer"
                }
              >
                {" LET'S CHAT → "}
              </a>{" "}
            </div>{" "}
          </div>{" "}
          <div
            className={"md:col-span-6 flex justify-end items-end relative z-20"}
          >
            {" "}
            <Link
              href={"/work"}
              className={
                "w-full max-w-[400px] p-5 border border-white/10 rounded-[2rem] group cursor-pointer transition-transform hover:scale-[1.02] relative z-10"
              }
            >
              {" "}
              <div className={"flex justify-between items-center px-2 mb-4"}>
                {" "}
                <div className={"flex flex-col gap-1"}>
                  {" "}
                  <span
                    className={
                      "text-[8px] sync tracking-[0.3em] text-[#ff9800] font-bold"
                    }
                  >
                    FEATURED
                  </span>{" "}
                  <span className={"text-[10px] sync text-white/40"}>
                    SHOWREEL \\ 2026
                  </span>{" "}
                </div>{" "}
                <div className={"flex items-center gap-2"}>
                  {" "}
                  <span
                    className={
                      "w-1.5 h-1.5 rounded-full bg-[#ff9800] animate-pulse"
                    }
                  />{" "}
                  <span className={"text-[8px] sync text-white/60 uppercase"}>
                    Live
                  </span>{" "}
                </div>{" "}
              </div>{" "}
              <div
                className={
                  "aspect-video bg-zinc-950 rounded-[1.5rem] relative overflow-hidden flex items-center justify-center border border-white/5"
                }
              >
                {" "}
                <video
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload={"auto"}
                  className={
                    "absolute inset-0 w-full h-full object-cover transition-all duration-1000 ease-out group-hover:scale-110"
                  }
                >
                  {" "}
                  <source
                    src={"/assets/video/EMG1uWJ1gG9zYgmlMKDIISuQ5EU.mp4"}
                    type={"video/mp4"}
                  />{" "}
                </video>{" "}
              </div>{" "}
              <div className={"mt-4 px-2 flex justify-between items-end"}>
                {" "}
                <p
                  className={
                    "text-[11px] sync text-white font-bold leading-tight"
                  }
                >
                  {" MOTION GRAPHICS"}
                  <br />{" "}
                  <span className={"text-white/40 font-medium"}>
                    {"& DIRECTION"}
                  </span>{" "}
                </p>{" "}
                <span className={"text-[9px] sync text-white/20"}>
                  0:45 SEC
                </span>{" "}
              </div>{" "}
            </Link>{" "}
          </div>{" "}
          <div
            className={
              "absolute inset-0 z-0 d-none flex items-center justify-center pointer-events-none"
            }
          >
            {" "}
            <img
              src={"/assets/images/Deepak_Singh.jpeg"}
              alt={""}
              className={
                "absolute bottom-[28rem] md:-bottom-20 w-[350px] h-[350px] object-contain md:w-[850px] md:h-[950px] object-cover opacity-80 mix-blend-lighten"
              }
            />{" "}
          </div>{" "}
        </div>{" "}
      </section>
      <section
        id={"about"}
        className={
          "relative min-h-screen flex items-center overflow-hidden bg-white px-[5%] py-20"
        }
      >
        {" "}
      <ParticleCanvas />
        
        {" "}
        <div
          className={
            "relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center w-full max-w-[1400px] mx-auto"
          }
        >
          {" "}
          <div className={"about-content space-y-10"}>
            {" "}
            <div className={"overflow-hidden"}>
              {" "}
              <h2
                className={
                  "reveal-text text-6xl text-black/70 md:text-[5.5vw] font-light leading-[1.1] tracking-tighter"
                }
              >
                {" "}
                <span className={"inline-block text-black py-1 font-bold"}>
                  Know
                </span>
                {" About "}
                <br />{" "}
                <span className={"text-zinc-400 font-extralight"}>
                  Deepak Kumar
                </span>{" "}
              </h2>{" "}
            </div>{" "}
            <div className={"space-y-6 max-w-lg text-zinc-600"}>
              {" "}
              <p className={"about-p text-lg leading-relaxed"}>
                {" I'm a "}
                <span className={"text-black font-medium"}>
                  Frontend Developer
                </span>
                {
                  " focused on transforming ideas and designs into modern, responsive, and high-performance digital experiences. With expertise in "
                }
                <span className={"text-black font-medium"}>
                  {
                    " React.js, Next.js, JavaScript, TypeScript, Tailwind CSS, Bootstrap, Redux, REST APIs, and API integration "
                  }
                </span>
                {
                  " , I create scalable interfaces with a strong focus on clean code, intuitive UI/UX, performance, and accessibility. "
                }
              </p>{" "}
              <p
                className={
                  "about-p text-lg leading-relaxed border-l-2 border-[#ff9800] pl-6 italic"
                }
              >
                {
                  " Every pixel matters. I believe clean code and thoughtful design create exceptional digital experiences. "
                }
              </p>{" "}
            </div>{" "}
            <div className={"about-footer flex items-center gap-4 pt-8"}>
              {" "}
              <div
                className={
                  "logo-circle w-14 h-14 rounded-full bg-black flex items-center justify-center text-white text-1xl font-bold"
                }
              >
                {" D "}
              </div>{" "}
              <div>
                {" "}
                <p
                  className={
                    "font-bold text-black uppercase tracking-widest text-xs"
                  }
                >
                  {" Passionately Building "}
                </p>{" "}
                <p className={"text-zinc-500 text-sm"}>
                  {" Modern & Responsive Web Applications "}
                </p>{" "}
              </div>{" "}
            </div>{" "}
          </div>{" "}
          <div className={"about-visual relative"}>
            {" "}
            <div
              className={
                "main-card relative z-10 w-full aspect-[4/5] max-w-[550px] mx-auto rounded-[20px] overflow-hidden bg-zinc-100"
              }
            >
              {" "}
              <img
                src={"/assets/images/about.png"}
                className={
                  "w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                }
                alt={"Team"}
              />{" "}
              <div
                className={
                  "absolute bottom-8 left-8 right-8 w-[240px] bg-white/90 backdrop-blur-md rounded-2xl p-3 shadow-xl translate-y-4"
                }
              >
                {" "}
                <div className={"flex items-center gap-2 mb-2"}>
                  {" "}
                  <span
                    className={
                      "w-2 h-2 rounded-full bg-green-500 animate-pulse"
                    }
                  />{" "}
                  <p
                    className={
                      "text-[10px] uppercase tracking-widest font-bold text-[#ff9800]"
                    }
                  >
                    {" Unleashing Boundless "}
                  </p>{" "}
                </div>{" "}
                <h4 className={"text-xl font-bold text-[#2C2C2C]"}>
                  {" Creativity & Code "}
                </h4>{" "}
              </div>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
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
              "flex justify-center mb-6 fixed bottom-12 right-4 md:bottom-28 md:right-12 z-[9999]"
            }
          >
            {" "}
            <a
              href={
                "https://wa.me/919463360914?text=Hello Deepak! I came across your portfolio and would like to discuss a potential opportunity with you. Are you available to connect and discuss the details?"
              }
              target={"_blank"}
              rel={"noopener noreferrer"}
              id={"whatsappBtn"}
              aria-label={"Chat on WhatsApp"}
              className={
                "whatsapp-btn group inline-flex items-center gap-3 px-4 py-4 rounded-full bg-[#25D366] text-white font-semibold shadow-lg"
              }
            >
              {" "}
              <svg
                className={"whatsapp-icon w-8 h-8"}
                viewBox={"0 0 24 24"}
                fill={"currentColor"}
                xmlns={"http://www.w3.org/2000/svg"}
              >
                {" "}
                <path
                  d={
                    "M20.52 3.48A11.82 11.82 0 0 0 12.06 0C5.5 0 .16 5.34.16 11.91c0 2.1.55 4.15 1.6 5.96L.05 24l6.27-1.64a11.86 11.86 0 0 0 5.73 1.46h.01c6.56 0 11.9-5.34 11.9-11.91 0-3.18-1.24-6.17-3.44-8.43ZM12.06 21.82h-.01a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.72.97.99-3.62-.23-.37a9.88 9.88 0 0 1-1.52-5.3c0-5.47 4.45-9.92 9.92-9.92 2.65 0 5.14 1.03 7.01 2.91a9.86 9.86 0 0 1 2.91 7.02c0 5.47-4.45 9.9-9.92 9.9Zm5.44-7.42c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.47-1.75-1.64-2.05-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.72.23 1.37.2 1.89.12.58-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z"
                  }
                />{" "}
              </svg>{" "}
            </a>{" "}
          </div>{" "}
          <a
            href={"https://www.linkedin.com/in/deepak-kumar-bb49a0240/"}
            target={"_blank"}
            rel={"noopener noreferrer"}
            id={"linkedinBtn"}
            aria-label={"Visit LinkedIn Profile"}
            className={
              "social-float whatsapp-icon linkedin-btn fixed bottom-[8.5rem] md:bottom-[12.5rem] right-4 md:right-12 z-[9999] flex h-16 w-16 items-center justify-center rounded-full bg-[#0A66C2] text-white shadow-xl"
            }
          >
            {" "}
            <span className={"social-ring"} />{" "}
            <svg
              className={"linkedin-icon relative z-10 h-8 w-8"}
              viewBox={"0 0 24 24"}
              fill={"currentColor"}
              xmlns={"http://www.w3.org/2000/svg"}
            >
              {" "}
              <path
                d={
                  "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V8.999h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.602 0 4.267 2.37 4.267 5.455v6.287zM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124zM7.114 20.452H3.56V8.999h3.554v11.453zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.454C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z"
                }
              />{" "}
            </svg>{" "}
            <span className={"social-tooltip"}>{" LinkedIn "}</span>{" "}
          </a>{" "}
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
              <p className={"value"}>Milan Advance Technologies</p>{" "}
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
// }
// git init
// git add .
// git commit -m "Portfolio in Next.js"
// git branch -M main
// git remote add origin https://github.com/Deepaksingh2537/deepak-portfolio-nextjs.git
// git push -u origin main