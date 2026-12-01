import { createFileRoute } from "@tanstack/react-router";
import PageHero from "@/components/site/PageHero";
import FounderStory from "@/components/site/FounderStory";
import PartnerBand from "@/components/site/PartnerBand";
import { Reveal } from "@/components/site/Reveal";
import SpotlightGrid from "@/components/site/SpotlightGrid";

export const Route = createFileRoute("/_site/about")({
  head: () => ({
    meta: [
      { title: "About | Iron Strong Health Initiative" },
      {
        name: "description",
        content:
          "Iron Strong Health Initiative is a 501(c)(3) nonprofit in South Orange, New Jersey, building a research-stage AI platform for iron deficiency and anemia screening.",
      },
    ],
  }),
  component: AboutPage,
});

const facts = [
  { label: "Organization", value: "Iron Strong Health Initiative, Inc." },
  { label: "Status", value: "501(c)(3) nonprofit" },
  { label: "Based in", value: "South Orange, New Jersey" },
  { label: "Founded by", value: "Division I student-athletes" },
  { label: "Focus", value: "Conjunctival imaging + machine learning" },
  { label: "Stage", value: "Working beta · research-stage" },
];

const pillars = [
  { title: "Technology", body: "A smartphone-first screening platform designed for the point of need." },
  { title: "Research", body: "Prospective, IRB-reviewed validation as the next major milestone." },
  { title: "Impact", body: "Outreach and education kept central to how the technology scales." },
];

function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Iron Strong"
        title={
          <>
            A health-tech organization
            <span className="text-gradient"> built on a nonprofit mission.</span>
          </>
        }
        description="We started Iron Strong after experiencing iron deficiency ourselves as Division I athletes. The organization has grown into a research-stage medtech program — with the same mission it began with."
      />

      <FounderStory />

      <section className="relative overflow-hidden bg-[#050C16] py-20 sm:py-28">
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div className="absolute left-1/2 top-0 h-[320px] w-[700px] -translate-x-1/2 rounded-full bg-brand-cyan/8 blur-[130px]" />
        </div>
        <div className="shell relative grid gap-14 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal>
            <p className="eyebrow">Our mission</p>
            <h2 className="mt-6 font-heading text-[clamp(1.9rem,3.4vw,2.9rem)] font-medium leading-[1.04] tracking-[-0.04em] text-white">
              Make the first screen for iron deficiency dramatically easier to reach.
            </h2>
            <p className="mt-6 max-w-xl text-[15px] leading-[1.75] text-white/55">
              Iron deficiency and anemia are common, frequently missed, and easy to explain away as fatigue. We are
              exploring whether the smartphone camera can become a new type of health sensor &mdash; one that produces a
              research-stage risk signal and points people toward confirmatory blood testing.
            </p>
            <p className="mt-4 max-w-xl text-[15px] leading-[1.75] text-white/55">
              The technology is still under development. The commitment behind it is not: screening should not depend on
              specialized hardware, a lab visit, or already knowing what to ask for.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <SpotlightGrid className="grid gap-3 sm:grid-cols-2">
              {facts.map((fact) => (
                <div
                  key={fact.label}
                  data-spotlight
                  className="spotlight rounded-2xl border border-white/10 bg-white/[0.025] p-5"
                >
                  <p className="font-mono text-[8.5px] uppercase tracking-[0.2em] text-white/30">{fact.label}</p>
                  <p className="mt-2.5 text-[13px] leading-snug text-white/75">{fact.value}</p>
                </div>
              ))}
            </SpotlightGrid>
          </Reveal>
        </div>
      </section>

      <section className="border-t border-white/10 bg-[#040A12] py-16 sm:py-20">
        <SpotlightGrid className="shell grid gap-4 md:grid-cols-3">
          {pillars.map((pillar, i) => (
            <Reveal key={pillar.title} delay={i * 0.08}>
              <div data-spotlight className="card-surface spotlight h-full p-6">
                <span className="font-mono text-[10px] tracking-[0.2em] text-brand-cyan/70">0{i + 1}</span>
                <h3 className="mt-5 font-heading text-[19px] font-medium tracking-[-0.02em] text-white">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-[13px] leading-[1.65] text-white/45">{pillar.body}</p>
              </div>
            </Reveal>
          ))}
        </SpotlightGrid>
      </section>

      <PartnerBand />
    </>
  );
}