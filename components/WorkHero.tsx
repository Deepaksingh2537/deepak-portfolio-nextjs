export default function WorkHero() {
  return (
    <>
      <section
        id={"work-hero"}
        className={
          "relative flex items-center justify-center overflow-hidden bg-black py-24"
        }
      >
        {" "}
        <div
          className={
            "absolute top-1/2 left-1/2 w-[600px] h-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#ff9800]/10 blur-[140px] pointer-events-none"
          }
        />{" "}
        <div
          className={"relative z-10 max-w-7xl mx-auto text-center px-6 w-full"}
        >
          {" "}
          <div className={"overflow-hidden py-4 md:py-8"}>
            {" "}
            <h1
              className={
                "work-title text-[13vw] md:text-[7vw] font-bold text-white tracking-tighter leading-[1.2] uppercase inline-block"
              }
            >
              {" MY Best SELECTED "}
              <span className={"text-[#ff9800] italic pr-6"}>WORK</span>{" "}
            </h1>{" "}
          </div>{" "}
          <div className={"overflow-hidden"}>
            {" "}
            <p
              className={
                "work-description max-w-5xl mx-auto text-gray-400 text-base md:text-lg leading-relaxed"
              }
            >
              {
                " Frontend Developer specializing in React.js, Next.js, JavaScript, TypeScript, and modern UI development. I build responsive, high-performance web experiences with reusable components, REST API integrations, and pixel-perfect interfaces. My work combines clean code, thoughtful UX and performance focused development to create engaging digital experiences across desktop, tablet, and mobile devices. "
              }
            </p>{" "}
          </div>{" "}
          <div
            className={"grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 mt-16"}
          >
            {" "}
            <div
              className={
                "work-stat-card bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl p-6 md:p-8 hover:border-[#ff9800] hover:bg-white/[0.08] transition-all duration-500 group"
              }
            >
              {" "}
              <h3
                className={
                  "text-3xl md:text-5xl font-bold text-white group-hover:text-[#ff9800] transition-colors duration-500"
                }
              >
                {" 35+ "}
              </h3>{" "}
              <p className={"text-gray-400 mt-2 text-sm md:text-base"}>
                {" My Best 35+ Projects "}
              </p>{" "}
            </div>{" "}
            <div
              className={
                "work-stat-card bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl p-6 md:p-8 hover:border-[#ff9800] hover:bg-white/[0.08] transition-all duration-500 group"
              }
            >
              {" "}
              <h3
                className={
                  "text-3xl md:text-5xl font-bold text-white group-hover:text-[#ff9800] transition-colors duration-500"
                }
              >
                {" 17+ "}
              </h3>{" "}
              <p className={"text-gray-400 mt-2 text-sm md:text-base"}>
                Technologies
              </p>{" "}
            </div>{" "}
            <div
              className={
                "work-stat-card bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl p-6 md:p-8 hover:border-[#ff9800] hover:bg-white/[0.08] transition-all duration-500 group"
              }
            >
              {" "}
              <h3
                className={
                  "text-3xl md:text-5xl font-bold text-white group-hover:text-[#ff9800] transition-colors duration-500"
                }
              >
                {" 4+ "}
              </h3>{" "}
              <p className={"text-gray-400 mt-2 text-sm md:text-base"}>
                {" Years Experience "}
              </p>{" "}
            </div>{" "}
            <div
              className={
                "work-stat-card bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl p-6 md:p-8 hover:border-[#ff9800] hover:bg-white/[0.08] transition-all duration-500 group"
              }
            >
              {" "}
              <h3
                className={
                  "text-3xl md:text-5xl font-bold text-white group-hover:text-[#ff9800] transition-colors duration-500"
                }
              >
                {" 25+ "}
              </h3>{" "}
              <p className={"text-gray-400 mt-2 text-sm md:text-base"}>
                Industries
              </p>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </section>
    </>
  );
}
