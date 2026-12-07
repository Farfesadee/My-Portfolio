import React from "react";

export default function SectionHeading({
  eyebrow,
  title,
  description,
  action,
  align = "left",
  className = "",
}) {
  const centered = align === "center";

  return (
    <div
      className={`flex flex-col gap-6 ${
        centered ? "items-center text-center" : "md:flex-row md:items-end md:justify-between"
      } ${className}`}
    >
      <div className={centered ? "max-w-2xl" : "max-w-2xl"}>
        {eyebrow && (
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-mint/80">
            {eyebrow}
          </p>
        )}
        <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-chalk sm:text-4xl">
          {title}
        </h2>
        {description && (
          <p className="mt-4 text-[15px] leading-relaxed text-fog">{description}</p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
