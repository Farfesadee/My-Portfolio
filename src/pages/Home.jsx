import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import profilePhoto from "../assets/profile.jpg";
import {
  capabilities,
  experience,
  profile,
  stats,
} from "../data/profile";
import { useProjects } from "../hooks/useProjects";
import ProjectCard from "../components/ProjectCard";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import {
  AgentIcon,
  ArrowRight,
  ArrowUpRight,
  AutomationIcon,
  DataIcon,
  DownloadIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  MapPinIcon,
  StackIcon,
  WhatsAppIcon,
} from "../components/icons";

const capabilityIcons = {
  agent: AgentIcon,
  stack: StackIcon,
  data: DataIcon,
  automation: AutomationIcon,
};

const stack = [
  "Python",
  "FastAPI",
  "LangChain",
  "LangGraph",
  "Agentic RAG",
  "React",
  "Tailwind CSS",
  "Supabase",
  "PostgreSQL",
  "FAISS",
  "Qdrant",
  "Google Gemini",
  "Groq",
  "Redis",
  "Celery",
  "Twilio",
];

export default function Home() {
  const { projects } = useProjects();
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;
    const timer = setInterval(() => {
      setRoleIndex((index) => (index + 1) % profile.roles.length);
    }, 3200);
    return () => clearInterval(timer);
  }, []);

  const featured = useMemo(() => {
    const preferred = projects.filter((p) => [1, 2, 4].includes(p.id));
    return (preferred.length ? preferred : projects).slice(0, 3);
  }, [projects]);

  return (
    <div>
      {/* ---------------------------------------------------------------- Hero */}
      <section className="relative overflow-hidden pt-[68px]">
        <div className="pointer-events-none absolute inset-0 grid-lines" aria-hidden="true" />
        <div
          className="pointer-events-none absolute -top-32 right-[-15%] h-[460px] w-[460px] rounded-full bg-mint/10 blur-[130px]"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute bottom-0 left-[-10%] h-[360px] w-[360px] rounded-full bg-ice/[0.06] blur-[120px]"
          aria-hidden="true"
        />

        <div className="container-page relative flex min-h-[calc(100vh-68px)] flex-col justify-center py-16 md:py-20">
          <div className="grid items-center gap-14 lg:grid-cols-[1.12fr_0.88fr]">
            <div>
              <div className="inline-flex items-center gap-2.5 rounded-full border border-line bg-surface/70 py-1.5 pl-2 pr-3.5 text-[12px] text-fog">
                <span className="relative grid h-5 w-5 place-items-center">
                  <span className="h-2 w-2 rounded-full bg-mint animate-pulse-dot" />
                </span>
                {profile.availabilityShort} · junior AI & full-stack roles
              </div>

              <h1 className="mt-7 font-display text-[clamp(2.6rem,6.2vw,4.4rem)] font-semibold leading-[0.98] tracking-[-0.03em] text-chalk">
                Omodolapo
                <br />
                <span className="text-mint text-glow">Odushile</span>
                <span className="text-chalk/30">.</span>
              </h1>

              <div className="mt-6 h-7 overflow-hidden">
                <p
                  key={roleIndex}
                  className="fade-up font-mono text-[13px] uppercase tracking-[0.16em] text-ice/90"
                >
                  {profile.roles[roleIndex]}
                </p>
              </div>

              <p className="mt-5 max-w-xl text-[15.5px] leading-relaxed text-fog">
                {profile.intro}
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-3">
                <Link
                  to="/projects"
                  className="group inline-flex items-center gap-2 rounded-xl bg-mint px-5 py-3 text-sm font-semibold text-ink shadow-[0_16px_40px_-16px_rgba(95,233,182,0.6)] transition-all hover:bg-[#7ff0c6] hover:shadow-[0_18px_46px_-14px_rgba(95,233,182,0.55)]"
                >
                  View selected work
                  <ArrowRight
                    size={16}
                    className="transition-transform group-hover:translate-x-0.5"
                  />
                </Link>
                <a
                  href={profile.resume}
                  download
                  className="inline-flex items-center gap-2 rounded-xl border border-line bg-surface/60 px-5 py-3 text-sm font-medium text-chalk transition-colors hover:border-line-strong hover:bg-surface"
                >
                  <DownloadIcon size={16} />
                  Download CV
                </a>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-1.5 px-2 py-3 text-sm font-medium text-fog transition-colors hover:text-chalk"
                >
                  Get in touch
                  <ArrowUpRight size={15} />
                </Link>
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-line pt-6 font-mono text-[11.5px] text-fog">
                <span className="inline-flex items-center gap-2">
                  <MapPinIcon size={14} className="text-mint/70" />
                  {profile.location}
                </span>
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-2 transition-colors hover:text-chalk"
                >
                  <MailIcon size={14} className="text-mint/70" />
                  {profile.email}
                </a>
                <div className="flex items-center gap-3">
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub profile"
                    className="transition-colors hover:text-chalk"
                  >
                    <GitHubIcon size={16} />
                  </a>
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn profile"
                    className="transition-colors hover:text-chalk"
                  >
                    <LinkedInIcon size={16} />
                  </a>
                  <a
                    href={profile.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="WhatsApp"
                    className="transition-colors hover:text-chalk"
                  >
                    <WhatsAppIcon size={16} />
                  </a>
                </div>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[370px] lg:mx-0 lg:justify-self-end">
              <div
                className="pointer-events-none absolute -inset-6 rounded-[36px] bg-[radial-gradient(circle_at_40%_30%,rgba(95,233,182,0.20),transparent_62%)] blur-2xl"
                aria-hidden="true"
              />
              <div className="relative rounded-[28px] border border-line bg-surface/80 p-2.5 shadow-[0_50px_120px_-50px_rgba(0,0,0,1)]">
                <img
                  src={profilePhoto}
                  alt="Omodolapo Odushile"
                  className="h-[360px] w-full rounded-[20px] object-cover object-top sm:h-[400px]"
                />
                <div className="flex items-center justify-between gap-3 px-2 pb-1 pt-3.5">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-fog">
                    Lagos, Nigeria
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-mint/80">
                    <span className="h-1.5 w-1.5 rounded-full bg-mint" />
                    Available
                  </span>
                </div>
              </div>

              <div className="absolute -bottom-7 left-1/2 w-[86%] -translate-x-1/2 rounded-xl border border-line bg-ink/95 px-4 py-3 shadow-xl backdrop-blur-md">
                <span className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-fog">
                  Focus
                </span>
                <p className="mt-1.5 text-[13.5px] leading-snug text-chalk">
                  Agentic RAG · LLM tooling
                </p>
                <p className="mt-1 font-mono text-[10.5px] text-fog">
                  FastAPI · React · Supabase
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------- Metrics */}
      <section className="container-page">
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-4">
          {stats.map((stat, index) => (
            <Reveal
              key={stat.label}
              delay={index * 60}
              className="bg-surface px-5 py-6 sm:px-6"
            >
              <p className="font-display text-3xl font-semibold tracking-tight text-chalk">
                {stat.value}
              </p>
              <p className="mt-2 text-[12.5px] font-medium text-chalk/85">
                {stat.label}
              </p>
              <p className="mt-1 font-mono text-[10.5px] text-fog/80">{stat.note}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* --------------------------------------------------------------- Stack */}
      <section className="relative mt-16 overflow-hidden border-y border-line py-5">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-ink to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-ink to-transparent" />
        <div className="flex w-max animate-marquee gap-10">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0 items-center gap-10" aria-hidden={copy === 1}>
              {stack.map((item) => (
                <span
                  key={`${copy}-${item}`}
                  className="whitespace-nowrap font-mono text-[11.5px] uppercase tracking-[0.18em] text-fog/70"
                >
                  {item}
                </span>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* -------------------------------------------------------- Selected work */}
      <section className="container-page pt-20 sm:pt-24">
        <Reveal>
          <SectionHeading
            eyebrow="Portfolio"
            title="Selected work"
            description="Production systems for event operations and AI products built around retrieval, tool use, and real user constraints."
            action={
              <Link
                to="/projects"
                className="group inline-flex items-center gap-2 rounded-lg border border-line px-4 py-2.5 text-[13px] font-medium text-chalk transition-colors hover:border-line-strong"
              >
                All {projects.length} projects
                <ArrowRight
                  size={14}
                  className="text-mint transition-transform group-hover:translate-x-0.5"
                />
              </Link>
            }
          />
        </Reveal>

        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {featured.map((project, index) => (
            <Reveal key={project.id} delay={index * 70}>
              <ProjectCard
                project={project}
                index={index + 1}
                className="h-full"
              />
            </Reveal>
          ))}
        </div>
      </section>

      {/* --------------------------------------------------------- Capabilities */}
      <section className="container-page pt-20 sm:pt-24">
        <Reveal>
          <SectionHeading
            eyebrow="Capabilities"
            title="What I take ownership of"
            description="The work spans model behaviour, API design, and the interface an operator actually uses."
          />
        </Reveal>

        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {capabilities.map((item, index) => {
            const Icon = capabilityIcons[item.icon] || StackIcon;
            return (
              <Reveal key={item.title} delay={(index % 2) * 70}>
                <div className="group h-full rounded-2xl border border-line bg-surface/60 p-6 transition-colors duration-300 hover:border-line-strong hover:bg-surface">
                  <div className="flex items-center gap-3">
                    <span className="grid h-9 w-9 place-items-center rounded-lg border border-line bg-surface-2 text-mint">
                      <Icon size={17} />
                    </span>
                    <h3 className="font-display text-lg font-semibold text-chalk">
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-4 text-[13.5px] leading-relaxed text-fog">
                    {item.summary}
                  </p>
                  <ul className="mt-4 space-y-1.5">
                    {item.points.map((point) => (
                      <li
                        key={point}
                        className="font-mono text-[11px] text-fog/80"
                      >
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* ------------------------------------------------------------ Experience */}
      <section className="container-page pt-20 sm:pt-24">
        <Reveal>
          <SectionHeading
            eyebrow="Experience"
            title="Where the work was done"
            description="Client systems, AI training data, and teaching. The through-line is shipping things people rely on."
            action={
              <Link
                to="/about"
                className="group inline-flex items-center gap-2 text-[13px] font-medium text-fog transition-colors hover:text-chalk"
              >
                Full experience
                <ArrowRight
                  size={14}
                  className="text-mint transition-transform group-hover:translate-x-0.5"
                />
              </Link>
            }
          />
        </Reveal>

        <div className="mt-10 divide-y divide-line border-y border-line">
          {experience.slice(0, 3).map((job, index) => (
            <Reveal key={`${job.company}-${job.period}`} delay={index * 60}>
              <div className="grid gap-3 py-6 md:grid-cols-[1fr_auto] md:items-baseline">
                <div>
                  <h3 className="font-display text-lg font-semibold text-chalk">
                    {job.role}
                  </h3>
                  <p className="mt-1 text-[13px] text-fog">
                    {job.company} · {job.location}
                  </p>
                </div>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-fog/80 md:text-right">
                  {job.period}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ------------------------------------------------------------------ CTA */}
      <section className="container-page py-20 sm:py-24">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-line bg-surface p-8 sm:p-12">
            <div
              className="pointer-events-none absolute -right-20 -top-24 h-[320px] w-[320px] rounded-full bg-mint/10 blur-[100px]"
              aria-hidden="true"
            />
            <div className="relative flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
              <div className="max-w-xl">
                <p className="eyebrow">Next</p>
                <h2 className="mt-3 font-display text-3xl font-semibold leading-tight tracking-tight text-chalk sm:text-4xl">
                  Building something that needs an AI engineer?
                </h2>
                <p className="mt-4 text-[14.5px] leading-relaxed text-fog">
                  {profile.availability}. I am based in {profile.location} and work
                  remotely with teams across time zones.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-2 rounded-xl bg-mint px-5 py-3 text-sm font-semibold text-ink transition-colors hover:bg-[#7ff0c6]"
                >
                  <MailIcon size={16} />
                  Start a conversation
                </a>
                <a
                  href={profile.resume}
                  download
                  className="inline-flex items-center gap-2 rounded-xl border border-line px-5 py-3 text-sm font-medium text-chalk transition-colors hover:border-line-strong"
                >
                  <DownloadIcon size={16} />
                  CV
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
