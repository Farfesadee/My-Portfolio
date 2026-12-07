import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { profile } from "../data/profile";
import {
  CloseIcon,
  DownloadIcon,
  GitHubIcon,
  LinkedInIcon,
  MenuIcon,
} from "./icons";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/skills", label: "Skills" },
  { to: "/projects", label: "Work" },
  { to: "/contact", label: "Contact" },
];

function readScroll() {
  if (typeof window === "undefined") return { scrolled: false, progress: 0 };
  const doc = document.documentElement;
  const max = doc.scrollHeight - window.innerHeight;
  return {
    scrolled: window.scrollY > 8,
    progress: max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0,
  };
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(() => readScroll().scrolled);
  const [progress, setProgress] = useState(() => readScroll().progress);

  useEffect(() => {
    const onScroll = () => {
      const next = readScroll();
      setScrolled(next.scrolled);
      setProgress(next.progress);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const closeMenu = () => setOpen(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={`border-b transition-colors duration-300 ${
          scrolled
            ? "border-line bg-ink/85 backdrop-blur-xl"
            : "border-transparent bg-ink/40 backdrop-blur-md"
        }`}
      >
        <nav className="container-page flex h-[68px] items-center justify-between">
          <Link
            to="/"
            className="group flex items-center gap-3"
            aria-label={`${profile.displayName} home`}
          >
            <span className="grid h-9 w-9 place-items-center rounded-xl border border-line bg-surface-2 font-display text-[13px] font-semibold tracking-tight text-mint transition-colors group-hover:border-mint/50">
              {profile.monogram}
            </span>
            <span className="hidden flex-col leading-none sm:flex">
              <span className="font-display text-[15px] font-semibold text-chalk">
                Odushile
              </span>
              <span className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-fog">
                AI · Full-stack
              </span>
            </span>
          </Link>

          <div className="hidden items-center gap-1 md:flex">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === "/"}
                className={({ isActive }) =>
                  `relative rounded-lg px-3.5 py-2 text-[13.5px] font-medium transition-colors ${
                    isActive ? "text-chalk" : "text-fog hover:text-chalk"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {link.label}
                    {isActive && (
                      <span className="absolute inset-x-3 -bottom-[1px] h-px bg-mint/70" />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </div>

          <div className="hidden items-center gap-2 md:flex">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="grid h-9 w-9 place-items-center rounded-lg border border-transparent text-fog transition-colors hover:border-line hover:text-chalk"
            >
              <GitHubIcon size={17} />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="grid h-9 w-9 place-items-center rounded-lg border border-transparent text-fog transition-colors hover:border-line hover:text-chalk"
            >
              <LinkedInIcon size={17} />
            </a>
            <a
              href={profile.resume}
              download
              className="ml-1 inline-flex items-center gap-2 rounded-lg bg-mint px-3.5 py-2 text-[13px] font-semibold text-ink transition-colors hover:bg-[#7ff0c6]"
            >
              <DownloadIcon size={15} />
              Résumé
            </a>
          </div>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="grid h-10 w-10 place-items-center rounded-lg border border-line text-chalk md:hidden"
          >
            {open ? <CloseIcon size={20} /> : <MenuIcon size={20} />}
          </button>
        </nav>

        <div className="h-px w-full bg-line">
          <div
            className="h-px origin-left bg-mint/70 transition-transform duration-150 ease-out"
            style={{ transform: `scaleX(${progress})` }}
          />
        </div>
      </div>

      {open && (
        <div className="md:hidden">
          <div
            className="fixed inset-0 top-[69px] bg-ink/95 backdrop-blur-xl"
            onClick={closeMenu}
            aria-hidden="true"
          />
          <div className="relative border-b border-line bg-ink px-5 pb-8 pt-4">
            <div className="flex flex-col">
              {links.map((link, index) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === "/"}
                  onClick={closeMenu}
                  className={({ isActive }) =>
                    `flex items-center justify-between border-b border-line/60 py-3.5 font-display text-lg ${
                      isActive ? "text-mint" : "text-chalk"
                    }`
                  }
                >
                  <span>{link.label}</span>
                  <span className="font-mono text-[10px] text-fog">
                    0{index + 1}
                  </span>
                </NavLink>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={profile.resume}
                download
                onClick={closeMenu}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-mint px-4 py-3 text-sm font-semibold text-ink"
              >
                <DownloadIcon size={16} />
                Download CV
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="grid h-11 w-11 place-items-center rounded-xl border border-line text-fog"
              >
                <GitHubIcon size={18} />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="grid h-11 w-11 place-items-center rounded-xl border border-line text-fog"
              >
                <LinkedInIcon size={18} />
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
