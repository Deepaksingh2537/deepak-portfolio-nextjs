import ParticleCanvas from "@/components/ParticleCanvas";

export default function About() {
  return (
    <>
      <section
        id={"about-us"}
        className={
          "relative py-24 md:py-[100px] mt-20 bg-[#0a0a0a] flex items-center justify-center overflow-hidden"
        }
      >
        {" "}
        <div
          className={
            "absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"
          }
        />{" "}
        <div className={"relative z-10 max-w-7xl mx-auto text-center px-6"}>
          {" "}
          <div className={"overflow-hidden mb-4"}>
            {" "}
            <h2
              className={
                "about-title text-[12vw] md:text-[6vw] font-bold text-white tracking-tighter leading-[0.8] uppercase inline-block"
              }
            >
              {" About "}
              <span className={"text-[#ff9800] italic pr-6"}>Us</span>{" "}
            </h2>{" "}
          </div>{" "}
          <div className={"grid grid-cols-2 md:grid-cols-4 gap-8 mt-16"}>
            {" "}
            <div
              className={
                "bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl p-8 hover:border-[#ff9800] transition-all duration-500"
              }
            >
              {" "}
              <h3 className={"text-2xl md:text-5xl font-bold text-[#fff]"}>
                4+
              </h3>{" "}
              <p className={"text-gray-400 mt-2"}>Years Experience</p>{" "}
            </div>{" "}
            <div
              className={
                "bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl p-8 hover:border-[#ff9800] transition-all duration-500"
              }
            >
              {" "}
              <h3 className={"text-2xl md:text-5xl font-bold text-[#fff]"}>
                50+
              </h3>{" "}
              <p className={"text-gray-400 mt-2"}>Projects Completed</p>{" "}
            </div>{" "}
            <div
              className={
                "bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl p-8 hover:border-[#ff9800] transition-all duration-500"
              }
            >
              {" "}
              <h3 className={"text-2xl md:text-5xl font-bold text-[#fff]"}>
                80+
              </h3>{" "}
              <p className={"text-gray-400 mt-2"}>Happy Clients</p>{" "}
            </div>{" "}
            <div
              className={
                "bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl p-8 hover:border-[#ff9800] transition-all duration-500"
              }
            >
              {" "}
              <h3 className={"text-2xl md:text-5xl font-bold text-[#fff]"}>
                96%
              </h3>{" "}
              <p className={"text-gray-400 mt-2"}>Client Satisfaction</p>{" "}
            </div>{" "}
          </div>{" "}
          <div className={"flex justify-center pt-12"}>
            {" "}
            <div id={"magnetic-area"} className={"p-20 -m-20"}>
              {" "}
              <a
                id={"magnetic-btn"}
                href={"https://www.linkedin.com/in/deepak-kumar-bb49a0240/"}
                target={"_blank"}
                rel={"noopener noreferrer"}
                className={
                  "inline-flex items-center gap-6 bg-white text-black md:px-8 md:py-2 rounded-full text-[14px] py-2 px-4 font-bold font-black hover:bg-[#ff9800] hover:text-white transition-colors duration-500 group relative"
                }
              >
                {" "}
                <span className={"relative z-10"}>
                  FOLLOW US ON LINKEDIN
                </span>{" "}
                <span
                  className={
                    "relative z-10 text-2xl group-hover:rotate-[-45deg] transition-transform duration-500"
                  }
                >
                  →
                </span>{" "}
              </a>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
        <div
          className={
            "about-circle absolute -bottom-20 -right-20 w-96 h-96 bg-[#ff9800] rounded-full blur-[120px] opacity-20"
          }
        />{" "}
      </section>
      <section
        id={"about"}
        className={
          "relative min-h-screen flex items-center overflow-hidden bg-white px-[5%] py-20"
        }
      >
        
        {" "}
        <ParticleCanvas />{" "}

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
        className={"bg-[#000] w-full text-white overflow-hidden py-24 md:py-24"}
      >
        {" "}
        <div className={"max-w-6xl mx-auto px-6 flex"}>
          {" "}
          <div
            className={
              "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 overflow-visible"
            }
          >
            {" "}
            <div
              className={"flex justify-center overflow-visible circle-border"}
            >
              {" "}
              <div
                className={
                  "flex items-center justify-center text-center w-[300px] h-[300px] md:w-[380px] md:h-[330px] rounded-full border border-[#2C2C2C] -mr-[45px]"
                }
              >
                {" "}
                <div className={"text-white"}>
                  {" "}
                  <div className={"flex justify-center items-end gap-1"}>
                    {" "}
                    <span
                      className={
                        "counter text-[64px] md:text-[96px] font-light leading-none"
                      }
                      data-target={"100+"}
                    >
                      0
                    </span>{" "}
                    <span
                      className={"text-[32px] md:text-[48px] font-light mb-2"}
                    >
                      +
                    </span>{" "}
                  </div>{" "}
                  <p className={"mt-4 text-white/60"}>
                    Project
                    <br />
                    completed
                  </p>{" "}
                </div>{" "}
              </div>{" "}
            </div>{" "}
            <div
              className={"flex justify-center overflow-visible circle-border"}
            >
              {" "}
              <div
                className={
                  "flex items-center justify-center text-center w-[300px] h-[300px] md:w-[380px] md:h-[330px] rounded-full border border-[#2C2C2C] -mr-[45px]"
                }
              >
                {" "}
                <div className={"text-white"}>
                  {" "}
                  <div className={"flex justify-center items-end gap-1"}>
                    {" "}
                    <span
                      className={
                        "counter text-[64px] md:text-[96px] font-light leading-none"
                      }
                      data-target={"80"}
                    >
                      0
                    </span>{" "}
                    <span
                      className={"text-[32px] md:text-[48px] font-light mb-2"}
                    >
                      +
                    </span>{" "}
                  </div>{" "}
                  <p className={"mt-4 text-white/60"}>
                    Happy
                    <br />
                    customers
                  </p>{" "}
                </div>{" "}
              </div>{" "}
            </div>{" "}
            <div
              className={"flex justify-center overflow-visible circle-border"}
            >
              {" "}
              <div
                className={
                  "flex items-center justify-center text-center w-[300px] h-[300px] md:w-[330px] md:h-[330px] rounded-full border border-[#2C2C2C] -mr-[45px]"
                }
              >
                {" "}
                <div className={"text-white"}>
                  {" "}
                  <span
                    className={
                      "counter text-[64px] md:text-[96px] font-light leading-none"
                    }
                    data-target={"4"}
                  >
                    0
                  </span>{" "}
                  <p className={"mt-4 text-white/60"}>
                    Years
                    <br />
                    experiences
                  </p>{" "}
                </div>{" "}
              </div>{" "}
            </div>{" "}
            <div
              className={"flex justify-center overflow-visible circle-border"}
            >
              {" "}
              <div
                className={
                  "flex items-center justify-center text-center w-[300px] h-[300px] md:w-[380px] md:h-[330px] rounded-full border border-[#2C2C2C]"
                }
              >
                {" "}
                <div className={"text-white"}>
                  {" "}
                  <span
                    className={
                      "counter text-[64px] md:text-[96px] font-light leading-none"
                    }
                    data-target={"12"}
                  >
                    0
                  </span>{" "}
                  <p className={"mt-4 text-white/60"}>
                    Awards
                    <br />
                    achievement
                  </p>{" "}
                </div>{" "}
              </div>{" "}
            </div>{" "}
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
              " Over the past two years, I have built responsive, user-friendly web applications and interactive interfaces using modern front-end technologies. I enjoy turning creative designs into high-performance digital experiences while continuously learning and adopting the latest web development practices. "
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
}
