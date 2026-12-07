import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "../components/icons";

export default function NotFound() {
  return (
    <section className="container-page flex min-h-[70vh] flex-col justify-center py-24">
      <p className="eyebrow">404</p>
      <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight text-chalk sm:text-5xl">
        This page does not exist.
      </h1>
      <p className="mt-4 max-w-md text-[15px] leading-relaxed text-fog">
        The link may be outdated. Start from the work, or head back home.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-xl bg-mint px-5 py-3 text-sm font-semibold text-ink transition-colors hover:bg-[#7ff0c6]"
        >
          Back home
          <ArrowRight size={15} />
        </Link>
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 rounded-xl border border-line px-5 py-3 text-sm font-medium text-chalk transition-colors hover:border-line-strong"
        >
          View work
        </Link>
      </div>
    </section>
  );
}
