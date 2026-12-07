import React, { useEffect, useMemo, useRef, useState } from "react";
import { useProjects } from "../hooks/useProjects";
import ProjectCard from "./ProjectCard";
import Reveal from "./Reveal";
import {
  ArrowUpRight,
  CheckIcon,
  CloseIcon,
  GitHubIcon,
} from "./icons";

function ProjectDialog({ project, onClose }) {
  const closeRef = useRef(null);

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [onClose]);

  const readme = project.readme || {};
  const features = Array.isArray(readme.features) ? readme.features : [];
  const liveEvents = Array.isArray(project.live_events) ? project.live_events : [];

  return (
    <div
      className="fixed inset-0 z-[70] overflow-y-auto bg-ink/85 p-4 backdrop-blur-md sm:p-8"
      onMouseDown={onClose}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="case-study-title"
        className="relative mx-auto my-6 w-full max-w-3xl rounded-2xl border border-line bg-surface shadow-[0_40px_120px_-40px_rgba(0,0,0,1)]"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-6 border-b border-line p-6 sm:p-8">
          <div>
            <p className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-mint/80">
              {project.category || "Project"} {project.year ? `· ${project.year}` : ""}
            </p>
            <h2
              id="case-study-title"
              className="mt-3 font-display text-2xl font-semibold tracking-tight text-chalk sm:text-3xl"
            >
              {project.title}
            </h2>
            {project.tagline && (
              <p className="mt-2 text-sm text-fog">{project.tagline}</p>
            )}
            {project.role && (
              <p className="mt-3 font-mono text-[11px] text-fog/80">{project.role}</p>
            )}
          </div>
          <button
            type="button"
            ref={closeRef}
            onClick={onClose}
            aria-label="Close case study"
            className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-line text-fog transition-colors hover:text-chalk"
          >
            <CloseIcon size={18} />
          </button>
        </div>

        {project.img && (
          <div className="border-b border-line bg-surface-2">
            <img
              src={project.img}
              alt={`${project.title} interface`}
              loading="lazy"
              className="aspect-[16/9] w-full object-cover object-top"
            />
          </div>
        )}

        <div className="space-y-7 p-6 sm:p-8">
          {readme.overview && (
            <p className="text-[15px] leading-relaxed text-chalk/90">
              {readme.overview}
            </p>
          )}

          {features.length > 0 && (
            <section>
              <h3 className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-fog">
                What it does
              </h3>
              <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2.5 text-[13.5px] leading-relaxed text-fog"
                  >
                    <CheckIcon size={14} className="mt-1 shrink-0 text-mint" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {liveEvents.length > 0 && (
            <section>
              <h3 className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-fog">
                Live on Accredit
              </h3>
              <p className="mt-2 text-[13px] leading-relaxed text-fog">
                Public events hosted on the platform. Weddings and birthdays run
                through private, invite-only pages.
              </p>
              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                {liveEvents.map((event) => (
                  <a
                    key={event.url}
                    href={event.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/event flex flex-col overflow-hidden rounded-xl border border-line bg-surface-2/40 transition-colors hover:border-line-strong"
                  >
                    {event.img && (
                      <img
                        src={event.img}
                        alt={`${event.title} event page`}
                        loading="lazy"
                        className="aspect-[16/9] w-full object-cover object-top transition-transform duration-500 group-hover/event:scale-[1.03]"
                      />
                    )}
                    <div className="flex flex-1 flex-col p-3">
                      <p className="line-clamp-3 text-[12px] font-medium leading-snug text-chalk">
                        {event.title}
                      </p>
                      {event.meta && (
                        <p className="mt-1 text-[10.5px] leading-relaxed text-fog">
                          {event.meta}
                        </p>
                      )}
                      <span className="mt-auto inline-flex items-center gap-1 pt-2 font-mono text-[10px] uppercase tracking-[0.12em] text-mint/80">
                        View event
                        <ArrowUpRight size={11} />
                      </span>
                    </div>
                  </a>
                ))}
              </div>
            </section>
          )}

          {readme.highlights && (
            <section className="rounded-xl border border-mint/15 bg-mint/[0.04] p-4">
              <h3 className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-mint/80">
                Note
              </h3>
              <p className="mt-2 text-[13.5px] leading-relaxed text-chalk/85">
                {readme.highlights}
              </p>
            </section>
          )}

          {(project.tech || []).length > 0 && (
            <section>
              <h3 className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-fog">
                Stack
              </h3>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {(project.tech || []).map((tech) => (
                <span
                  key={tech}
                    className="rounded-md border border-line bg-surface-2/70 px-2 py-1 font-mono text-[11px] text-fog"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </section>
          )}

          <div className="flex flex-wrap gap-3 border-t border-line pt-6">
            {project.repo_url && (
              <a
                href={project.repo_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-line bg-surface-2 px-4 py-2.5 text-[13px] font-medium text-chalk transition-colors hover:border-line-strong"
              >
                <GitHubIcon size={15} />
                Source code
              </a>
            )}
            {project.live_url && (
              <a
                href={project.live_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-mint px-4 py-2.5 text-[13px] font-semibold text-ink transition-colors hover:bg-[#7ff0c6]"
              >
                Live site
                <ArrowUpRight size={15} />
              </a>
            )}
            {!project.repo_url && !project.live_url && (
              <p className="text-[12.5px] text-fog/80">
                Private or client-owned build. Walkthrough available on request.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const { projects } = useProjects();
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeProject, setActiveProject] = useState(null);

  const categories = useMemo(() => {
    const counts = new Map();
    projects.forEach((project) => {
      const key = project.category || "Full-Stack";
      counts.set(key, (counts.get(key) || 0) + 1);
    });
    return [
      { key: "All", count: projects.length },
      ...Array.from(counts, ([key, count]) => ({ key, count })),
    ];
  }, [projects]);

  const filtered = useMemo(
    () =>
      activeCategory === "All"
        ? projects
        : projects.filter((p) => (p.category || "Full-Stack") === activeCategory),
    [projects, activeCategory]
  );

  return (
    <section className="pb-24">
      <div className="container-page">
        <div className="border-b border-line pb-8">
          <p className="eyebrow">Selected work</p>
          <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight text-chalk sm:text-5xl">
            Systems built to run
          </h1>
          <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-fog">
            Production event platforms, agentic RAG products, and the full-stack
            infrastructure behind them. Open any card for the design decisions,
            features, and stack.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-2">
          {categories.map(({ key, count }) => {
            const isActive = activeCategory === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setActiveCategory(key)}
                aria-pressed={isActive}
                className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-[12.5px] font-medium transition-colors ${
                  isActive
                    ? "border-mint/40 bg-mint/10 text-mint"
                    : "border-line text-fog hover:border-line-strong hover:text-chalk"
                }`}
              >
                {key}
                <span
                  className={`font-mono text-[10px] ${
                    isActive ? "text-mint/70" : "text-fog/60"
                  }`}
                >
                  {String(count).padStart(2, "0")}
                </span>
              </button>
            );
          })}
        </div>

        {filtered.length === 0 ? (
          <p className="py-24 text-center text-sm text-fog">
            No projects in this category yet.
          </p>
        ) : (
          <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {filtered.map((project, index) => (
              <Reveal key={project.id} delay={(index % 3) * 60}>
                <ProjectCard
                  project={project}
                  index={index + 1}
                  onOpen={setActiveProject}
                  className="h-full"
                />
              </Reveal>
            ))}
          </div>
        )}

        <p className="mt-10 font-mono text-[11px] text-fog/70">
          {projects.length} projects · updated from the live catalogue
        </p>
      </div>

      {activeProject && (
        <ProjectDialog
          project={activeProject}
          onClose={() => setActiveProject(null)}
        />
      )}
    </section>
  );
}
