import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { leadership, technical } from "@/lib/team";
import { Reveal, SectionHeading } from "./Reveal";
import SpotlightGrid from "./SpotlightGrid";

const people = [...leadership, ...technical];

export default function TeamTeaser() {
  return (
    <section className="relative overflow-hidden border-t border-white/10 bg-[#050C16] py-20 sm:py-28">
      <div className="shell relative">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="The team"
            title={
              <>
                Clinical, technical, and operating talent
                <span className="text-gradient"> around one mission.</span>
              </>
            }
          />
          <Reveal delay={0.1}>
            <Link
              to="/team"
              className="group inline-flex items-center gap-2 text-[13px] font-medium text-white/70 transition-colors hover:text-white"
            >
              Meet the full team
              <ArrowUpRight
                size={15}
                className="transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          </Reveal>
        </div>

        <SpotlightGrid className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {people.map((person, i) => (
            <Reveal key={person.name} delay={i * 0.06}>
              <Link
                to="/team"
                data-spotlight
                className="spotlight group flex h-full flex-col overflow-hidden rounded-[22px] border border-white/10 bg-white/[0.03] transition-all duration-500 hover:-translate-y-1 hover:border-brand-cyan/35"
              >
                <div className="relative flex h-[150px] items-center justify-center overflow-hidden border-b border-white/8 bg-[radial-gradient(circle_at_50%_20%,rgba(25,185,242,.16),transparent_65%)]">
                  <div className="absolute inset-0 bg-grid opacity-40" />
                  <span className="relative grid h-16 w-16 place-items-center rounded-full border border-brand-cyan/30 bg-brand-navy/70 font-heading text-[19px] font-medium tracking-[0.02em] text-white/85 backdrop-blur transition-transform duration-500 group-hover:scale-105">
                    {person.initials}
                  </span>
                </div>
                <div className="p-5">
                  <p className="font-heading text-[14.5px] font-medium tracking-[-0.01em] text-white">
                    {person.name}
                  </p>
                  <p className="mt-1 font-mono text-[8.5px] uppercase tracking-[0.16em] text-brand-cyan/80">
                    {person.role}
                  </p>
                </div>
              </Link>
            </Reveal>
          ))}
        </SpotlightGrid>
      </div>
    </section>
  );
}