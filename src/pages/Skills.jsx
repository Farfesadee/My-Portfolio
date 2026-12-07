import React from "react";
import { Link } from "react-router-dom";
import { currently, focusStack, profile, skillGroups } from "../data/profile";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import { ArrowRight, ArrowUpRight } from "../components/icons";

const tagStyles = {
  Core: "border-mint/30 bg-mint/[0.08] text-mint",
  Production: "border-ice/25 bg-ice/[0.07] text-ice",
  Working: "border-line-strong bg-surface-2 text-fog",
  Daily: "border-line-strong bg-surface-2 text-fog",
};

export default function Skills() {
  return (
    <div className="pt-28">
      <section className="container-page pb-16">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <div>
            <p className="eyebrow">Capabilities</p>
            <h1 className="mt-3 font-display text-4xl font-semibold leading-[1.05] tracking-tight text-chalk sm:text-5xl">
              The stack behind
              <br />
              <span className="text-mint">shipped systems.</span>
            </h1>
            <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-fog">
              Grouped by where each tool has actually been used: production
              delivery, AI system design, or working knowledge. No arbitrary
              percentage bars.
            </p>
          </div>

          <div className="rounded-2xl border border-line bg-surface/60 p-5">
            <p className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-fog">
              Current focus
            </p>
            <p className="mt-3 text-[13.5px] leading-relaxed text-chalk">
              {profile.focus}
            </p>
          </div>
        </div>
      </section>

      {/* Core stack --------------------------------------------------------- */}
      <section className="border-y border-line bg-surface/40 py-14">
        <div className="container-page">
          <p className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-fog">
            Core stack
          </p>
          <div className="mt-6 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {focusStack.map((item, index) => (
              <Reveal
                key={item.name}
                delay={index * 50}
                className="bg-ink/70 p-5"
              >
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-mint/80">
                  {item.context}
                </p>
                <h2 className="mt-2.5 font-display text-[15px] font-semibold leading-snug text-chalk">
                  {item.name}
                </h2>
                <p className="mt-2 text-[12.5px] leading-relaxed text-fog">
                  {item.detail}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Skill groups ------------------------------------------------------- */}
      <section className="container-page py-20">
        <Reveal>
          <SectionHeading
            eyebrow="Toolkit"
            title="Skills by area"
            description="Every group below maps to work delivered in a project, a fellowship, or a client system."
          />
        </Reveal>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {skillGroups.map((group, index) => (
            <Reveal key={group.title} delay={(index % 2) * 60}>
              <div className="h-full rounded-2xl border border-line bg-surface/60 p-6">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="font-display text-lg font-semibold text-chalk">
                    {group.title}
                  </h3>
                  <span
                    className={`shrink-0 rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] ${
                      tagStyles[group.tag] || tagStyles.Working
                    }`}
                  >
                    {group.tag}
                  </span>
                </div>
                <p className="mt-2.5 text-[13px] leading-relaxed text-fog">
                  {group.description}
                </p>
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md border border-line bg-surface-2/70 px-2.5 py-1 text-[11.5px] text-chalk/85 transition-colors hover:border-line-strong"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Currently ---------------------------------------------------------- */}
      <section className="container-page pb-20">
        <Reveal>
          <div className="grid gap-8 rounded-2xl border border-line bg-surface p-7 sm:p-10 md:grid-cols-[0.9fr_1.1fr]">
            <div>
              <p className="eyebrow">In progress</p>
              <h2 className="mt-3 font-display text-2xl font-semibold leading-tight tracking-tight text-chalk sm:text-3xl">
                What I am sharpening now
              </h2>
              <Link
                to="/contact"
                className="group mt-6 inline-flex items-center gap-2 text-[13px] font-medium text-mint transition-colors hover:text-[#7ff0c6]"
              >
                Talk about a role or project
                <ArrowRight
                  size={14}
                  className="transition-transform group-hover:translate-x-0.5"
                />
              </Link>
            </div>
            <ul className="space-y-4">
              {currently.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 border-b border-line pb-4 text-[13.5px] leading-relaxed text-fog last:border-0 last:pb-0"
                >
                  <ArrowUpRight
                    size={14}
                    className="mt-1 shrink-0 text-mint/70"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
