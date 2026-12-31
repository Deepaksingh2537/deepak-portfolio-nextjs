export default function Footer() {
  return (
    <>
      <footer
        id={"contact"}
        className={
          "min-h-screen py-16 md:py-32 px-[5%] flex flex-col justify-center items-center text-center"
        }
      >
        {" "}
        <a href={"tel:9463360914"}>
          {" "}
          <h2
            className={
              "text-5xl sm:text-6xl md:text-[10vw] sync tracking-tighter mb-8 md:mb-12 hover:text-[#ff9800] transition-colors duration-300 cursor-pointer leading-none"
            }
          >
            {" Let's"}
            <br />
            {"Talk. "}
          </h2>{" "}
        </a>{" "}
        <div
          className={
            "grid md:grid-cols-3 gap-12 w-full max-w-5xl py-4 md:mt-20"
          }
        >
          {" "}
          <div className={"reveal"}>
            {" "}
            <p
              className={"sync text-[10px] text-zinc-500 mb-4 tracking-widest"}
            >
              {" Email "}
            </p>{" "}
            <p className={"text-xl"}>
              {" "}
              <a
                href={"mailto:kumar.deepak201199@gmail.com"}
                className={
                  "hover:text-[#ff9800] transition-colors duration-300"
                }
              >
                {" kumar.deepak201199@gmail.com "}
              </a>{" "}
            </p>{" "}
          </div>{" "}
          <div className={"reveal"}>
            {" "}
            <p
              className={"sync text-[10px] text-zinc-500 mb-4 tracking-widest"}
            >
              {" Social "}
            </p>{" "}
            <a
              href={"https://www.linkedin.com/in/deepak-kumar-bb49a0240/"}
              target={"_blank"}
              rel={"noopener noreferrer"}
              className={
                "text-xl hover:text-[#ff9800] transition-colors duration-300"
              }
            >
              {" LinkedIn"}
            </a>{" "}
          </div>{" "}
          <div className={"reveal"}>
            {" "}
            <div>
              {" "}
              <p
                className={
                  "sync text-[10px] text-zinc-500 mb-4 tracking-widest uppercase"
                }
              >
                {" Location "}
              </p>{" "}
              <a
                href={
                  "https://maps.google.com/?q=Sector+35-B,+Chandigarh,+India"
                }
                target={"_blank"}
                rel={"noopener noreferrer"}
                className={
                  "text-xl hover:text-[#ff9800] transition-colors duration-300"
                }
              >
                {" Sector 35-B, Chandigarh, India "}
              </a>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
        <p
          className={
            "text-zinc-400 text-bold text-[12px] tracking-widest pt-8 md:mt-12 px-4"
          }
        >
          {
            " © 2026 Designed & Developed by Deepak Kumar. All Rights Reserved. "
          }
        </p>{" "}
      </footer>
    </>
  );
}
