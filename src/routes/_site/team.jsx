import { createFileRoute } from "@tanstack/react-router";
import PageHero from "@/components/site/PageHero";
import TeamCard from "@/components/site/TeamCard";
import PartnerBand from "@/components/site/PartnerBand";
import { Reveal, SectionHeading } from "@/components/site/Reveal";
import SpotlightGrid from "@/components/site/SpotlightGrid";
import { additional, leadership, technical } from "@/lib/team";

export const Route = createFileRoute("/_site/team")({
  head: () => ({
    meta: [
      { title: "Team | Iron Strong Health Initiative" },
      {
        name: "description",
        content:
          "The clinical, technical, and operating team behind Iron Strong's research-stage conjunctival screening platform.",
      },
    ],
  }),
  component: TeamPage,
});

function TeamPage() {
  return (
    <>
      <PageHero
        eyebrow="The team"
        title={
          <>
            Clinical, technical, and operating talent
            <span className="text-gradient"> around one mission.</span>
          </>
        }
        description="Iron Strong is built by student-athletes, engineers, and researchers who have seen the problem from the inside — and are building the evidence base to address it."
      />

      <section className="bg-[#050C16] py-16 sm:py-20">
        <div className="shell">
          <p className="eyebrow">Leadership</p>
          <SpotlightGrid className="mt-8 grid gap-4 md:grid-cols-3">
            {leadership.map((person, i) => (
              <Reveal key={person.name} delay={i * 0.08}>
                <TeamCard person={person} />
              </Reveal>
            ))}
          </SpotlightGrid>
        </div>
      </section>

      <section className="border-t border-white/10 bg-[#040A12] py-16 sm:py-20">
        <div className="shell">
          <p className="eyebrow">Technical &amp; research</p>
          <SpotlightGrid className="mt-8 grid gap-4 md:grid-cols-2">
            {technical.map((person, i) => (
              <Reveal key={person.name} delay={i * 0.08}>
                <TeamCard person={person} />
              </Reveal>
            ))}
          </SpotlightGrid>
        </div>
      </section>

      <section className="border-t border-white/10 bg-[#050C16] py-16 sm:py-20">
        <div className="shell">
          <SectionHeading
            eyebrow="Additional team"
            title="The people behind outreach, finance, and engineering."
          />
          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {additional.map((person, i) => (
              <Reveal key={person.name} delay={i * 0.04}>
                <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.025] p-4 transition-colors duration-500 hover:border-brand-cyan/25">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/12 bg-white/[0.04] font-mono text-[10px] tracking-[0.08em] text-white/60">
                    {person.initials}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-[13px] font-medium text-white">{person.name}</p>
                    <p className="mt-0.5 truncate font-mono text-[8px] uppercase tracking-[0.14em] text-white/35">
                      {person.role}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <PartnerBand />
    </>
  );
}