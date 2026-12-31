import Image from "next/image";
import { projects } from "@/data/projects";

export default function ProjectList() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-16 space-y-28 md:space-y-40">
      {projects.map((p, i) => (
        <article
          key={p.title}
          className="project grid md:grid-cols-12 gap-8 md:gap-12 items-center"
        >
          <a
            href={p.link}
            target="_blank"
            rel="noopener noreferrer"
            className={`project-media md:col-span-7 block overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-950 ${i % 2 ? "md:order-2" : ""}`}
          >
            <div className="relative aspect-video">
              <Image
                src={p.image}
                alt={p.title}
                fill
                sizes="(min-width: 768px) 60vw, 100vw"
                className="project-img object-cover"
              />
            </div>
          </a>
          <div className="project-text md:col-span-5">
            <p className="text-[#ff9800] text-sm tracking-[0.3em] uppercase mb-4">
              {String(i + 1).padStart(2, "0")} / {p.category}
            </p>
            <h2 className="text-3xl md:text-4xl font-bold uppercase tracking-tighter leading-tight mb-4">
              {p.title}
            </h2>
            <p className="text-zinc-400 leading-relaxed mb-5">{p.intro}</p>
            <p className="text-sm text-zinc-300 mb-5">
              {p.client} · {p.year}
              {p.role ? ` · ${p.role}` : ""}
            </p>
            {p.contribution && (
              <ul className="list-disc pl-5 space-y-1 text-zinc-300 mb-5">
                {p.contribution.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            )}
            <ul className="flex flex-wrap gap-2">
              {p.tech.map((x) => (
                <li
                  key={x}
                  className="text-xs border border-zinc-800 rounded-full px-3 py-1 text-zinc-400"
                >
                  {x}
                </li>
              ))}
            </ul>
          </div>
        </article>
      ))}
    </div>
  );
}
