"use client";
import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <div id="menu-overlay" className={open ? "active" : ""} inert={!open}>
        {" "}
        <div className={"flex flex-col text-right gap-4"}>
          {" "}
          <Link
            onClick={() => setOpen(false)}
            href={"/"}
            className={"menu-link"}
          >
            HOME
          </Link>{" "}
          <Link
            onClick={() => setOpen(false)}
            href={"/about"}
            className={"menu-link"}
          >
            About
          </Link>{" "}
          <Link
            onClick={() => setOpen(false)}
            href={"/work"}
            className={"menu-link"}
          >
            WORK
          </Link>{" "}
          <Link
            onClick={() => setOpen(false)}
            href={"/contact"}
            className={"menu-link"}
          >
            CONTACT
          </Link>{" "}
        </div>{" "}
      </div>
      <nav
        id={"main-nav"}
        className={
          "fixed top-0 left-1/2 -translate-x-1/2 bg-[#000] w-full z-[250] p-6 md:py-4 md:px-16 flex justify-between items-center transition-colors duration-500"
        }
      >
        {" "}
        <Link
          href={"/"}
          className={
            "sync cursor-pointer text-xl font-bold text-[#ff9800] tracking-tighter"
          }
        >
          {" "}
          <img
            src={"/assets/images/logo.png"}
            alt={"Portfolio Logo"}
            width={"120"}
            height={"120"}
          />{" "}
        </Link>{" "}
        <a
          href={"/Resume/Deepak_Kumar_Frontend_Developer_Resume.pdf"}
          download
          className={
            "group relative inline-flex items-center gap-2 px-5 py-2.5 border border-[#ff9800] text-[#ff9800] rounded-full font-semibold text-sm md:text-base overflow-hidden transition-all duration-300 hover:text-black"
          }
        >
          {" "}
          <span
            className={
              "absolute inset-0 bg-[#ff9800] translate-y-full group-hover:translate-y-0 transition-transform duration-300"
            }
          />{" "}
          <span className={"relative z-10 md:block hidden"}>{"Download "}</span>{" "}
          <span className={"relative z-10"}>{" CV"}</span>{" "}
          <svg
            xmlns={"http://www.w3.org/2000/svg"}
            className={
              "relative z-10 w-4 h-4 transition-transform duration-300 group-hover:translate-y-1"
            }
            fill={"none"}
            viewBox={"0 0 24 24"}
            stroke={"currentColor"}
            strokeWidth={"2"}
          >
            {" "}
            <path
              strokeLinecap={"round"}
              strokeLinejoin={"round"}
              d={"M12 3v12m0 0l-4-4m4 4l4-4M5 21h14"}
            />{" "}
          </svg>{" "}
        </a>{" "}
        <button
          type="button"
          aria-label="Menu"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          className={"flex flex-col items-end gap-1.5 group p-2"}
        >
          {" "}
          <div
            id={"line1"}
            className={`w-12 h-[2px] bg-white transition-all duration-300 ${open ? "translate-y-1 rotate-45" : ""}`}
          />{" "}
          <div
            id={"line2"}
            className={`h-[2px] bg-white transition-all duration-300 ${open ? "w-12 -translate-y-1 -rotate-45" : "w-8"}`}
          />{" "}
        </button>{" "}
      </nav>
    </>
  );
}
