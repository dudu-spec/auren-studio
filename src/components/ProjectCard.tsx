import Image from "next/image";
import Link from "next/link";
import type { Route } from "next";
import type { Project } from "@/lib/content";
import { ArrowUpRight } from "./Icons";
import { ProjectArt } from "./ProjectArt";

export function ProjectCard({
  project,
  className = "",
  aspect = "aspect-[4/3]",
  large = false,
  clickable = true,
}: {
  project: Project;
  className?: string;
  aspect?: string;
  large?: boolean;
  clickable?: boolean;
}) {
  const content = (
    <>
      <div className="relative overflow-hidden">
        {project.image ? (
          <Image
            src={project.image}
            alt={`${project.name} — ${project.type}`}
            width={1600}
            height={1200}
            sizes={large ? "(min-width: 1024px) 720px, 100vw" : "(min-width: 1024px) 480px, 100vw"}
            className={`${aspect} w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.015]`}
          />
        ) : (
          <ProjectArt
            project={project}
            large={large}
            className={`${aspect} w-full transition-transform duration-700 ease-out group-hover:scale-[1.015]`}
          />
        )}
        {clickable && (
          <span className="absolute right-4 top-4 z-[3] grid h-11 w-11 place-items-center rounded-full border border-white/20 bg-ink/40 text-cream opacity-0 backdrop-blur transition-all duration-500 group-hover:opacity-100 group-hover:border-gold group-hover:text-gold">
            <ArrowUpRight className="h-4 w-4" />
          </span>
        )}
      </div>

      <div className="mt-5 flex items-start justify-between gap-4 border-t border-line/60 pt-4">
        <div>
          <h3 className="font-display text-2xl font-light text-cream transition-colors duration-300 group-hover:text-gold">
            {project.name}
          </h3>
          <p className="mt-1 text-xs uppercase tracking-[0.18em] text-muted-2">
            {project.sector}
          </p>
        </div>
        <div className="shrink-0 text-right">
          <p className="text-xs text-muted">{project.type}</p>
          <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-muted-2">
            {project.year}
          </p>
        </div>
      </div>
    </>
  );

  if (!clickable) {
    return <div className={`group block ${className}`}>{content}</div>;
  }

  if (project.href) {
    if (project.href.startsWith("/")) {
      return (
        <Link
          href={project.href as Route}
          className={`group block ${className}`}
          aria-label={`${project.name} — ${project.type}`}
        >
          {content}
        </Link>
      );
    }

    return (
      <a
        href={project.href}
        target="_blank"
        rel="noopener noreferrer"
        className={`group block ${className}`}
        aria-label={`${project.name} — ${project.type} (abre em nova aba)`}
      >
        {content}
      </a>
    );
  }

  return (
    <Link
      href={"/portfolio" as Route}
      className={`group block ${className}`}
      aria-label={`${project.name} — ${project.type}`}
    >
      {content}
    </Link>
  );
}
