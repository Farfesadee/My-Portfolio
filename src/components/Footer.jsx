import React from "react";
import { Link } from "react-router-dom";
import { profile } from "../data/profile";
import {
  ArrowRight,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  WhatsAppIcon,
} from "./icons";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/skills", label: "Skills" },
  { to: "/projects", label: "Work" },
  { to: "/contact", label: "Contact" },
];

const socials = [
  { label: "GitHub", href: profile.github, icon: <GitHubIcon size={16} /> },
  { label: "LinkedIn", href: profile.linkedin, icon: <LinkedInIcon size={16} /> },
  { label: "WhatsApp", href: profile.whatsapp, icon: <WhatsAppIcon size={16} /> },
];

export default function Footer() {
  return (
    <footer className="border-t border-line bg-ink">
      <div className="container-page py-14">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1.1fr]">
          <div>
            <Link to="/" className="flex items-center gap-3">
              <span className="grid h-9 w-9 place-items-center rounded-xl border border-line bg-surface-2 font-display text-[13px] font-semibold text-mint">
                {profile.monogram}
              </span>
              <span className="font-display text-base font-semibold text-chalk">
                {profile.displayName}
              </span>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-fog">
              {profile.headline}. Building grounded AI systems and the full-stack
              products around them.
            </p>
            <div className="mt-5 flex items-center gap-2.5">
              {socials.map(({ label, href, icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="grid h-9 w-9 place-items-center rounded-lg border border-line bg-surface text-fog transition-colors hover:border-mint/40 hover:text-chalk"
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-fog">
              Navigate
            </h3>
            <ul className="mt-4 space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="group inline-flex items-center gap-2 text-sm text-fog transition-colors hover:text-chalk"
                  >
                    <ArrowRight
                      size={13}
                      className="text-mint/0 transition-colors group-hover:text-mint"
                    />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-fog">
              Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={`mailto:${profile.email}`}
                  className="flex items-start gap-2.5 text-fog transition-colors hover:text-chalk"
                >
                  <MailIcon size={16} className="mt-0.5 shrink-0 text-mint/80" />
                  <span className="break-all">{profile.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={`tel:${profile.phoneDial}`}
                  className="flex items-center gap-2.5 text-fog transition-colors hover:text-chalk"
                >
                  <PhoneIcon size={16} className="shrink-0 text-mint/80" />
                  {profile.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5 text-fog">
                <MapPinIcon size={16} className="shrink-0 text-mint/80" />
                {profile.location}
              </li>
            </ul>
            <a
              href={profile.resume}
              download
              className="mt-5 inline-flex items-center gap-2 rounded-lg border border-line bg-surface px-3.5 py-2 text-[13px] font-medium text-chalk transition-colors hover:border-mint/40"
            >
              Download CV
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-line pt-6 text-xs text-fog sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {profile.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <span className="font-mono">{profile.timezone}</span>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="transition-colors hover:text-chalk"
            >
              Back to top ↑
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
