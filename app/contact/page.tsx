export default function Contact() {
  return (
    <>
      <section
        id={"contact-page"}
        className={
          "bg-[#0a0a0a] text-white mt-8 md:mt-8 py-24 px-6 flex items-center"
        }
      >
        {" "}
        <div className={"max-w-7xl mx-auto w-full py-8 md:py-24"}>
          {" "}
          <div className={"md:mb-20 overflow-hidden"}>
            {" "}
            <h2
              className={
                "contact-title text-[10vw] md:text-[5vw] font-bold leading-[0.95] uppercase tracking-tighter"
              }
            >
              {" LET'S CONNECT "}
              <br />{" "}
              <span className={"text-zinc-800 outline-text"}>
                AND COLLABORATE
              </span>
              <br />
              {" TODAY "}
            </h2>{" "}
          </div>{" "}
          <div
            className={"grid grid-cols-1 lg:grid-cols-12 gap-16 items-start"}
          >
            {" "}
            <form
              action={"https://api.web3forms.com/submit"}
              method={"POST"}
              id={"contact-form"}
              className={"lg:col-span-8 space-y-8"}
            >
              {" "}
              <input
                type={"hidden"}
                name={"access_key"}
                defaultValue={"1ddca8d1-ca69-4894-bfaf-73594a9b1101"}
              />{" "}
              <div className={"grid grid-cols-1 md:grid-cols-2 gap-8"}>
                {" "}
                <div
                  className={
                    "form-group border-b border-zinc-800 focus-within:border-[#ff9800] transition-colors pb-4 relative"
                  }
                >
                  {" "}
                  <label
                    className={
                      "block text-[10px] uppercase tracking-widest text-white mb-2"
                    }
                  >
                    Full Name
                  </label>{" "}
                  <input
                    type={"text"}
                    name={"FullName"}
                    placeholder={"Deepak Kumar Singh"}
                    className={
                      "peer w-full bg-transparent outline-none text-xl placeholder-zinc-700 text-white"
                    }
                    required
                  />{" "}
                  <span
                    className={
                      "absolute bottom-[-20px] tracking-wide tracking-wider tracking-widest left-0 text-[10px] text-red-500 opacity-0 peer-invalid:peer-focus:opacity-100 transition-opacity uppercase tracking-tighter"
                    }
                  >
                    {" Please Enter Your Full Name "}
                  </span>{" "}
                </div>{" "}
                <div
                  className={
                    "form-group border-b border-zinc-800 focus-within:border-[#ff9800] transition-colors pb-4 relative"
                  }
                >
                  {" "}
                  <label
                    className={
                      "block text-[10px] uppercase tracking-widest text-white mb-2"
                    }
                  >
                    Phone Number
                  </label>{" "}
                  <input
                    type={"tel"}
                    name={"phone"}
                    placeholder={"+91"}
                    className={
                      "peer w-full bg-transparent outline-none text-xl placeholder-zinc-700 text-white"
                    }
                    required
                  />{" "}
                  <span
                    className={
                      "absolute bottom-[-20px] tracking-wide tracking-wider tracking-widest left-0 text-[10px] text-red-500 opacity-0 peer-invalid:peer-focus:opacity-100 transition-opacity uppercase tracking-tighter"
                    }
                  >
                    Please enter your phone number
                  </span>{" "}
                </div>{" "}
              </div>{" "}
              <div
                className={
                  "form-group border-b border-zinc-800 focus-within:border-[#ff9800] transition-colors pb-4 relative"
                }
              >
                {" "}
                <label
                  className={
                    "block text-[10px] uppercase tracking-widest text-white mb-2"
                  }
                >
                  Your email id
                </label>{" "}
                <input
                  type={"email"}
                  name={"email"}
                  placeholder={"support@gmail.com"}
                  className={
                    "peer w-full bg-transparent outline-none text-xl placeholder-zinc-700 text-white"
                  }
                  required
                />{" "}
                <span
                  className={
                    "absolute bottom-[-20px] tracking-wide tracking-wider tracking-widest left-0 text-[10px] text-red-500 opacity-0 peer-invalid:peer-focus:opacity-100 transition-opacity uppercase tracking-tighter"
                  }
                >
                  Please enter a valid email address
                </span>{" "}
              </div>{" "}
              <div
                className={
                  "form-group border-b border-zinc-800 focus-within:border-[#ff9800] transition-colors pb-4 relative"
                }
              >
                {" "}
                <label
                  className={
                    "block text-[10px] uppercase tracking-widest text-white mb-2"
                  }
                >
                  How Can I Help You?
                </label>{" "}
                <textarea
                  name={"project"}
                  placeholder={"Hey, How can I help you today?"}
                  rows={4}
                  className={
                    "peer w-full bg-transparent outline-none text-xl placeholder-zinc-700 resize-none text-white"
                  }
                  required
                />{" "}
                <span
                  className={
                    "absolute bottom-[-20px] tracking-wide tracking-wider tracking-widest left-0 text-[10px] text-red-500 opacity-0 peer-invalid:peer-focus:opacity-100 transition-opacity uppercase tracking-tighter"
                  }
                >
                  {"Please tell me what you would like to talk about. "}
                </span>{" "}
              </div>{" "}
              <div className={"pt-8"}>
                {" "}
                <button
                  type={"submit"}
                  className={
                    "magnetic-btn group relative flex items-center gap-4 bg-[#ff9800] text-white px-10 py-5 rounded-full font-bold uppercase tracking-widest text-sm overflow-hidden"
                  }
                >
                  {" "}
                  <span className={"relative z-10"}>Submit Now</span>{" "}
                  <div
                    className={
                      "relative z-10 w-8 h-8 bg-white text-black rounded-full flex items-center justify-center group-hover:rotate-45 transition-transform"
                    }
                  >
                    {" → "}
                  </div>{" "}
                </button>{" "}
              </div>{" "}
            </form>{" "}
            <div className={"lg:col-span-4 space-y-12"}>
              {" "}
              <div className={"info-item"}>
                {" "}
                <p
                  className={
                    "text-xs uppercase tracking-widest text-[#ff9800] mb-4"
                  }
                >
                  {" Email "}
                </p>{" "}
                <a
                  href={"mailto:kumar.deepak201199@gmail.com"}
                  className={
                    "text-1xl md:text-2xl font-bold tracking-tight hover:text-[#ff9800] transition-colors duration-300"
                  }
                >
                  {" kumar.deepak201199@gmail.com "}
                </a>{" "}
              </div>{" "}
              <div className={"info-item"}>
                {" "}
                <p
                  className={
                    "text-xs uppercase tracking-widest text-[#ff9800] mb-4"
                  }
                >
                  {" Phone Number "}
                </p>{" "}
                <a
                  href={"tel:+919463360914"}
                  className={
                    "text-1xl md:text-2xl font-bold tracking-tight hover:text-[#ff9800] transition-colors duration-300"
                  }
                >
                  {" +91 94633 60914 "}
                </a>{" "}
              </div>{" "}
              <div className={"info-item"}>
                {" "}
                <p
                  className={
                    "text-xs uppercase tracking-widest text-[#ff9800] mb-4"
                  }
                >
                  {" Location "}
                </p>{" "}
                <a
                  href={
                    "https://maps.google.com/?q=Sector+35B,+Chandigarh,+India"
                  }
                  target={"_blank"}
                  rel={"noopener noreferrer"}
                  className={
                    "text-1xl md:text-2xl font-bold tracking-tight hover:text-[#ff9800] transition-colors duration-300"
                  }
                >
                  {" Chandigarh, Sector 35-B, India "}
                </a>{" "}
              </div>{" "}
              <div className={"info-item"}>
                {" "}
                <p
                  className={
                    "text-xs uppercase tracking-widest text-[#ff9800] mb-4"
                  }
                >
                  {" Availability "}
                </p>{" "}
                <div className={"flex items-center gap-3"}>
                  {" "}
                  <div
                    className={
                      "w-2.5 h-2.5 bg-green-500 rounded-full animate-pulse"
                    }
                  />{" "}
                  <h4
                    className={"text-1xl md:text-2xl font-bold tracking-tight"}
                  >
                    {" Open to Opportunities "}
                  </h4>{" "}
                </div>{" "}
              </div>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </section>
    </>
  );
}
