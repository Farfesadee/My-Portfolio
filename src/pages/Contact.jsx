import React, { useState } from "react";
import { profile } from "../data/profile";
import Reveal from "../components/Reveal";
import {
  ArrowUpRight,
  CheckIcon,
  CopyIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  WhatsAppIcon,
} from "../components/icons";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000";

const channels = [
  {
    label: "Email",
    value: profile.email,
    href: `mailto:${profile.email}`,
    icon: <MailIcon size={15} className="text-mint/70" />,
  },
  {
    label: "Phone",
    value: profile.phone,
    href: `tel:${profile.phoneDial}`,
    icon: <PhoneIcon size={15} className="text-mint/70" />,
  },
  {
    label: "WhatsApp",
    value: "Message directly",
    href: profile.whatsapp,
    icon: <WhatsAppIcon size={15} className="text-mint/70" />,
  },
  {
    label: "LinkedIn",
    value: "omodolapo-odushile",
    href: profile.linkedin,
    icon: <LinkedInIcon size={15} className="text-mint/70" />,
  },
  {
    label: "GitHub",
    value: "Farfesadee",
    href: profile.githubRepos,
    icon: <GitHubIcon size={15} className="text-mint/70" />,
  },
];

export default function Contact() {
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [feedback, setFeedback] = useState("");
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (status === "sending") return;

    const form = new FormData(event.currentTarget);
    const payload = {
      name: String(form.get("name") || "").trim(),
      email: String(form.get("email") || "").trim(),
      message: String(form.get("message") || "").trim(),
      latitude: null,
      longitude: null,
    };

    if (!payload.name || !payload.email || !payload.message) {
      setStatus("error");
      setFeedback("Please fill in your name, email, and a message.");
      return;
    }

    setStatus("sending");
    setFeedback("");

    try {
      const response = await fetch(`${API_BASE_URL}/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const result = await response.json().catch(() => ({}));

      if (response.ok) {
        setStatus("success");
        setFeedback(
          result.message || "Message sent. I usually reply within a day."
        );
        event.target.reset();
      } else {
        setStatus("error");
        setFeedback(
          result.detail ||
            "The message did not go through. Email is the fastest fallback."
        );
      }
    } catch {
      setStatus("error");
      setFeedback(
        "The server could not be reached. Send it straight to my inbox instead."
      );
    }
  };

  return (
    <div className="pt-28">
      <section className="container-page pb-20">
        <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr]">
          <div>
            <p className="eyebrow">Contact</p>
            <h1 className="mt-3 font-display text-4xl font-semibold leading-[1.04] tracking-tight text-chalk sm:text-5xl">
              Let's talk about
              <br />
              <span className="text-mint">what to build next.</span>
            </h1>
            <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-fog">
              I am {profile.availability.toLowerCase()}, based in{" "}
              {profile.location}, and comfortable working remotely across time
              zones. Whether it is an AI feature, an event system, or a role on your team, send a note.
            </p>

            <div className="mt-8 inline-flex items-center gap-2.5 rounded-full border border-mint/25 bg-mint/[0.06] px-3.5 py-1.5 font-mono text-[10.5px] uppercase tracking-[0.14em] text-mint">
              <span className="h-1.5 w-1.5 rounded-full bg-mint animate-pulse-dot" />
              Replies within one business day
            </div>

            <dl className="mt-9 divide-y divide-line border-y border-line">
              {channels.map(({ label, value, href, icon }) => (
                <div
                  key={label}
                  className="flex items-center justify-between gap-4 py-3.5"
                >
                  <dt className="inline-flex items-center gap-2.5 text-[13px] text-fog">
                    {icon}
                    {label}
                  </dt>
                  <dd className="text-right">
                    <a
                      href={href}
                      target={href.startsWith("http") ? "_blank" : undefined}
                      rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="inline-flex items-center gap-1.5 text-[13px] text-chalk transition-colors hover:text-mint"
                    >
                      <span className="max-w-[220px] truncate">{value}</span>
                      <ArrowUpRight size={13} className="text-fog" />
                    </a>
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 rounded-xl bg-mint px-5 py-3 text-sm font-semibold text-ink transition-colors hover:bg-[#7ff0c6]"
              >
                <MailIcon size={16} />
                Email me
              </a>
              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex items-center gap-2 rounded-xl border border-line px-4 py-3 text-[13px] font-medium text-chalk transition-colors hover:border-line-strong"
              >
                {copied ? (
                  <>
                    <CheckIcon size={15} className="text-mint" />
                    Copied
                  </>
                ) : (
                  <>
                    <CopyIcon size={15} />
                    Copy address
                  </>
                )}
              </button>
            </div>

            <p className="mt-6 inline-flex items-center gap-2 font-mono text-[11px] text-fog/80">
              <MapPinIcon size={13} className="text-mint/60" />
              {profile.location} · {profile.timezone}
            </p>
          </div>

          <div>
            <Reveal>
              <div className="rounded-2xl border border-line bg-surface p-6 sm:p-8">
                <h2 className="font-display text-xl font-semibold text-chalk">
                  Send a message
                </h2>
                <p className="mt-1.5 text-[13px] text-fog">
                  Delivered to my inbox and stored securely.
                </p>

                <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-1.5 block font-mono text-[10.5px] uppercase tracking-[0.16em] text-fog"
                      >
                        Name
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        required
                        placeholder="Your name"
                        className="w-full rounded-xl border border-line bg-ink/60 px-3.5 py-2.5 text-[13.5px] text-chalk placeholder:text-fog/50 focus:border-mint/50 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-1.5 block font-mono text-[10.5px] uppercase tracking-[0.16em] text-fog"
                      >
                        Email
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        required
                        placeholder="you@company.com"
                        className="w-full rounded-xl border border-line bg-ink/60 px-3.5 py-2.5 text-[13.5px] text-chalk placeholder:text-fog/50 focus:border-mint/50 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-1.5 block font-mono text-[10.5px] uppercase tracking-[0.16em] text-fog"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={6}
                      required
                      placeholder="What are you building, and where could I help?"
                      className="w-full resize-y rounded-xl border border-line bg-ink/60 px-3.5 py-2.5 text-[13.5px] leading-relaxed text-chalk placeholder:text-fog/50 focus:border-mint/50 focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-mint px-5 py-3 text-sm font-semibold text-ink transition-colors hover:bg-[#7ff0c6] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {status === "sending" ? "Sending…" : "Send message"}
                    {status !== "sending" && <ArrowUpRight size={15} />}
                  </button>

                  {feedback && (
                    <div
                      role="status"
                      aria-live="polite"
                      className={`rounded-xl border p-3.5 text-[12.5px] leading-relaxed ${
                        status === "success"
                          ? "border-mint/25 bg-mint/[0.06] text-mint"
                          : "border-red-400/25 bg-red-400/[0.05] text-red-300"
                      }`}
                    >
                      {feedback}
                      {status === "error" && (
                        <>
                          {" "}
                          <a
                            href={`mailto:${profile.email}`}
                            className="underline underline-offset-2 hover:text-chalk"
                          >
                            {profile.email}
                          </a>
                        </>
                      )}
                    </div>
                  )}

                  <p className="text-[11.5px] leading-relaxed text-fog/70">
                    Your details are used only to reply to this message.
                  </p>
                </form>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
