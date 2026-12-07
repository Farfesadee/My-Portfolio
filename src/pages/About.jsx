import React from "react";
import profilePhoto from "../assets/profile.jpg";
import {
  certifications,
  education,
  experience,
  profile,
} from "../data/profile";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import {
  CheckIcon,
  DownloadIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
} from "../components/icons";

const values = [
  {
    title: "Ship the whole thing",
    body: "I would rather own a system end to end (schema, API, interface, deployment) than hand off a half-finished layer.",
  },
  {
    title: "Ground the model",
    body: "AI answers are only useful if they trace back to real data. Retrieval, evaluation, and failure paths get designed, not bolted on.",
  },
  {
    title: "Write for the next person",
    body: "Readable code, clear structure, and honest documentation, including for the operator who has to run it at 7am.",
  },
];

export default function About() {
  return (
    <div className="pt-28">
      <section className="container-page pb-20">
        <div className="grid gap-14 lg:grid-cols-[1fr_320px]">
          <div>
            <p className="eyebrow">About</p>
            <h1 className="mt-3 font-display text-4xl font-semibold leading-[1.05] tracking-tight text-chalk sm:text-5xl">
              Engineer first,
              <br />
              <span className="text-mint">teacher by training.</span>
            </h1>

            <p className="mt-7 max-w-2xl text-[15.5px] leading-relaxed text-fog">
              {profile.summary}
            </p>
            <p className="mt-4 max-w-2xl text-[15.5px] leading-relaxed text-fog">
              I came into software through mathematics teaching: a degree in
              Mathematics Education and a year in a classroom, which is where I
              learned to explain complex ideas in plain language. That habit shows
              up in how I build: grounded AI systems, legible APIs, and interfaces
              that do not require a manual.
            </p>
            <p className="mt-4 max-w-2xl text-[15.5px] leading-relaxed text-fog">
              Since then I have completed a seven-month Generative AI fellowship,
              contributed to African language training data at Awarri, and shipped
              production systems at WristbandsNG: from a 400+ guest wedding RSVP
              platform to a Nestlé field activation PWA.
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <a
                href={profile.resume}
                download
                className="inline-flex items-center gap-2 rounded-xl bg-mint px-5 py-3 text-sm font-semibold text-ink transition-colors hover:bg-[#7ff0c6]"
              >
                <DownloadIcon size={16} />
                Download CV
              </a>
              <a
                href={profile.githubRepos}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-line px-5 py-3 text-sm font-medium text-chalk transition-colors hover:border-line-strong"
              >
                <GitHubIcon size={16} />
                Repositories
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-line px-5 py-3 text-sm font-medium text-chalk transition-colors hover:border-line-strong"
              >
                <LinkedInIcon size={16} />
                LinkedIn
              </a>
            </div>
          </div>

          <aside className="space-y-4">
            <div className="relative overflow-hidden rounded-2xl border border-line bg-surface">
              <img
                src={profilePhoto}
                alt="Omodolapo Odushile"
                className="h-64 w-full object-cover object-top"
              />
            </div>

            <div className="rounded-2xl border border-line bg-surface p-5">
              <h2 className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-fog">
                Details
              </h2>
              <dl className="mt-4 space-y-3.5 text-[13px]">
                <div className="flex items-start gap-2.5">
                  <MapPinIcon size={15} className="mt-0.5 shrink-0 text-mint/70" />
                  <div>
                    <dt className="sr-only">Location</dt>
                    <dd className="text-chalk">{profile.location}</dd>
                    <dd className="mt-0.5 font-mono text-[10.5px] text-fog">
                      {profile.timezone} · remote
                    </dd>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <MailIcon size={15} className="mt-0.5 shrink-0 text-mint/70" />
                  <div>
                    <dt className="sr-only">Email</dt>
                    <dd>
                      <a
                        href={`mailto:${profile.email}`}
                        className="break-all text-fog transition-colors hover:text-chalk"
                      >
                        {profile.email}
                      </a>
                    </dd>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <PhoneIcon size={15} className="mt-0.5 shrink-0 text-mint/70" />
                  <div>
                    <dt className="sr-only">Phone</dt>
                    <dd>
                      <a
                        href={`tel:${profile.phoneDial}`}
                        className="text-fog transition-colors hover:text-chalk"
                      >
                        {profile.phone}
                      </a>
                    </dd>
                  </div>
                </div>
              </dl>

              <div className="mt-5 border-t border-line pt-4">
                <h3 className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-fog">
                  Languages
                </h3>
                <ul className="mt-3 space-y-2">
                  {profile.languages.map((language) => (
                    <li
                      key={language.name}
                      className="flex items-center justify-between text-[13px]"
                    >
                      <span className="text-chalk">{language.name}</span>
                      <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-fog">
                        {language.level}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-mint/25 bg-mint/[0.06] px-3 py-1.5 font-mono text-[10.5px] uppercase tracking-[0.14em] text-mint">
                <span className="h-1.5 w-1.5 rounded-full bg-mint" />
                Open to work
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* Values ------------------------------------------------------------- */}
      <section className="border-y border-line bg-surface/40 py-20">
        <div className="container-page">
          <Reveal>
            <SectionHeading
              eyebrow="Working principles"
              title="How I approach a build"
              description="Three habits that show up in every project, from a two-week hackathon to a live event system."
            />
          </Reveal>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {values.map((value, index) => (
              <Reveal key={value.title} delay={index * 70}>
                <div className="h-full rounded-2xl border border-line bg-ink/50 p-6">
                  <span className="font-mono text-[10.5px] text-mint/70">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-4 font-display text-lg font-semibold text-chalk">
                    {value.title}
                  </h3>
                  <p className="mt-3 text-[13.5px] leading-relaxed text-fog">
                    {value.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Experience --------------------------------------------------------- */}
      <section className="container-page py-20">
        <Reveal>
          <SectionHeading
            eyebrow="Experience"
            title="Professional timeline"
            description="Full-stack and AI delivery for client products, data work for model development, and earlier roles in education and leadership."
          />
        </Reveal>

        <div className="mt-12 space-y-10">
          {experience.map((job, index) => (
            <Reveal key={`${job.company}-${job.period}`} delay={index * 40}>
              <article className="relative grid gap-6 border-l border-line pl-6 md:grid-cols-[220px_1fr] md:gap-10 md:border-l-0 md:pl-0">
                <div className="relative md:border-r md:border-line md:pr-8">
                  <span className="absolute -left-[31px] top-2 h-2 w-2 rounded-full bg-mint/70 md:-right-[5px] md:left-auto" />
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-fog">
                    {job.period}
                  </p>
                  <p className="mt-2 text-[12.5px] text-fog/80">{job.location}</p>
                </div>
                <div>
                  <h3 className="font-display text-xl font-semibold leading-snug text-chalk">
                    {job.role}
                  </h3>
                  <p className="mt-1 text-[13.5px] font-medium text-mint/85">
                    {job.company}
                  </p>
                  <p className="mt-3 text-[13.5px] leading-relaxed text-fog">
                    {job.summary}
                  </p>
                  {job.points.length > 0 && (
                    <ul className="mt-4 space-y-2.5">
                      {job.points.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-[13.5px] leading-relaxed text-fog"
                        >
                          <CheckIcon
                            size={13}
                            className="mt-1.5 shrink-0 text-mint/70"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Education ---------------------------------------------------------- */}
      <section className="border-y border-line bg-surface/40 py-20">
        <div className="container-page">
          <Reveal>
            <SectionHeading
              eyebrow="Education"
              title="Training and formal study"
            />
          </Reveal>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {education.map((item, index) => (
              <Reveal key={item.title} delay={index * 60}>
                <div className="flex h-full flex-col rounded-2xl border border-line bg-ink/50 p-6">
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-fog">
                    {item.period}
                  </p>
                  <h3 className="mt-3 font-display text-base font-semibold leading-snug text-chalk">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[13px] text-mint/85">{item.school}</p>
                  <p className="mt-3 text-[13px] leading-relaxed text-fog">
                    {item.detail}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications ----------------------------------------------------- */}
      <section className="container-page py-20">
        <Reveal>
          <SectionHeading
            eyebrow="Credentials"
            title="Certifications and programmes"
            description="Formal programmes and certifications earned alongside the project work."
          />
        </Reveal>
        <div className="mt-10 grid gap-3 sm:grid-cols-2">
          {certifications.map((cert, index) => (
            <Reveal key={cert.title} delay={(index % 2) * 50}>
              <div className="flex h-full items-start gap-4 rounded-xl border border-line bg-surface/60 p-5 transition-colors hover:border-line-strong">
                <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-mint/20 bg-mint/[0.06] text-mint">
                  <CheckIcon size={14} />
                </span>
                <div>
                  <h3 className="text-[13.5px] font-semibold leading-snug text-chalk">
                    {cert.title}
                  </h3>
                  <p className="mt-1 text-[12px] text-fog">
                    {cert.issuer}
                    <span className="px-1.5 text-fog/50">·</span>
                    {cert.date}
                  </p>
                  {cert.note && (
                    <p className="mt-1.5 text-[12px] leading-relaxed text-fog/80">
                      {cert.note}
                    </p>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
