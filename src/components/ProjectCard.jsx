import React from "react";
import { ArrowUpRight, GitHubIcon } from "./icons";

function displayUrl(url) {
  return String(url || "")
    .replace(/^https?:\/\//, "")
    .replace(/\/$/, "");
}

export default function ProjectCard({ project, index, onOpen, className = "" }) {
  const tech = project.tech || [];
  const visibleTech = tech.slice(0, 4);
  const remaining = tech.length - visibleTech.length;

  return (
    <article
      className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface/60 transition-colors duration-300 hover:border-line-strong hover:bg-surface ${className}`}
    >
      <span className="pointer-events-none absolute inset-x-0 top-0 z-10 h-px bg-gradient-to-r from-transparent via-mint/50 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

      {project.img && (
        <div className="relative aspect-[16/9] overflow-hidden border-b border-line bg-surface-2">
          <img
            src={project.img}
            alt={`${project.title} interface`}
            loading="lazy"
            className="h-full w-full object-cover object-top opacity-90 transition-all duration-500 group-hover:scale-[1.03] group-hover:opacity-100"
          />
        </div>
      )}

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center justify-between gap-3">
          <span className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-fog">
            {String(index).padStart(2, "0")} · {project.category || "Project"}
          </span>
          {project.year && (
            <span className="font-mono text-[10.5px] text-fog/80">{project.year}</span>
          )}
        </div>

        <h3 className="mt-6 font-display text-[21px] font-semibold leading-snug tracking-tight text-chalk">
          {project.title}
        </h3>
        {project.tagline && (
          <p className="mt-1.5 text-[13px] font-medium text-mint/85">{project.tagline}</p>
        )}
        {project.live_url && (
          <a
            href={project.live_url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.title} live site`}
            className="mt-2.5 inline-flex w-fit items-center gap-1.5 font-mono text-[11px] text-mint/80 transition-colors hover:text-mint"
          >
            {displayUrl(project.live_url)}
            <ArrowUpRight size={12} />
          </a>
        )}
        {project.description && (
          <p className="mt-4 line-clamp-3 text-[13.5px] leading-relaxed text-fog">
            {project.description}
          </p>
        )}

        <div className="mt-5 flex flex-wrap gap-1.5">
          {visibleTech.map((t) => (
            <span
              key={t}
              className="rounded-md border border-line bg-surface-2/60 px-2 py-0.5 font-mono text-[10.5px] text-fog"
            >
              {t}
            </span>
          ))}
          {remaining > 0 && (
            <span className="rounded-md border border-line bg-surface-2/60 px-2 py-0.5 font-mono text-[10.5px] text-fog/80">
              +{remaining}
            </span>
          )}
        </div>

        <div className="mt-auto flex items-center justify-between gap-3 pt-6">
          {onOpen ? (
            <button
              type="button"
              onClick={() => onOpen(project)}
              className="inline-flex items-center gap-1.5 text-[13px] font-medium text-chalk transition-colors hover:text-mint"
            >
              View case study
              <ArrowUpRight
                size={14}
                className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </button>
          ) : (
            <span className="text-[13px] text-fog">{project.role}</span>
          )}

          <div className="flex items-center gap-2">
            {project.repo_url && (
              <a
                href={project.repo_url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} source code`}
                className="grid h-8 w-8 place-items-center rounded-lg border border-line text-fog transition-colors hover:text-chalk"
              >
                <GitHubIcon size={14} />
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
