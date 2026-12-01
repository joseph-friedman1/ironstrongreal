import { Linkedin } from "lucide-react";

export default function TeamCard({ person }) {
  return (
    <div
      data-spotlight
      className="spotlight group relative flex h-full flex-col overflow-hidden rounded-[24px] border border-white/10 bg-white/[0.03] transition-all duration-500 hover:-translate-y-1 hover:border-brand-cyan/30"
    >
      <div className="relative h-[168px] overflow-hidden border-b border-white/8 bg-[radial-gradient(circle_at_50%_15%,rgba(25,185,242,.18),transparent_62%)]">
        <div className="absolute inset-0 bg-grid opacity-40" />
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="grid h-[78px] w-[78px] place-items-center rounded-full border border-brand-cyan/30 bg-brand-navy/70 font-heading text-[22px] font-medium tracking-[0.02em] text-white/85 backdrop-blur transition-transform duration-500 group-hover:scale-105">
            {person.initials}
          </span>
        </div>
        <span className="absolute left-4 top-4 font-mono text-[8px] uppercase tracking-[0.2em] text-white/25">
          photo placeholder
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="font-heading text-[16.5px] font-medium tracking-[-0.015em] text-white">{person.name}</h3>
            <p className="mt-1.5 font-mono text-[8.5px] uppercase tracking-[0.16em] text-brand-cyan/80">
              {person.role}
            </p>
          </div>
          {person.linkedin ? (
            <a
              href={person.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label={`${person.name} on LinkedIn`}
              className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/12 text-white/45 transition-colors duration-300 hover:border-brand-cyan/50 hover:text-brand-cyan"
            >
              <Linkedin size={14} />
            </a>
          ) : null}
        </div>
        {person.bio ? (
          <p className="mt-4 text-[12.5px] leading-[1.65] text-white/45">{person.bio}</p>
        ) : null}
      </div>
    </div>
  );
}