import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import PageHero from "@/components/site/PageHero";
import PartnerBand from "@/components/site/PartnerBand";
import { Reveal, SectionHeading } from "@/components/site/Reveal";
import SpotlightGrid from "@/components/site/SpotlightGrid";
import ParallaxFrame from "@/components/site/ParallaxFrame";
import outreachEvent from "@/assets/outreach-event.svg";
import outreachTable from "@/assets/outreach-table.svg";
import outreachTeam from "@/assets/outreach-team.svg";

export const Route = createFileRoute("/_site/impact")({
  head: () => ({
    meta: [
      { title: "Impact | Iron Strong Health Initiative" },
      {
        name: "description",
        content:
          "Iron Strong's nonprofit mission: community outreach, screening education, and accessible technology at the point of need.",
      },
    ],
  }),
  component: ImpactPage,
});

const pillars = [
  {
    n: "01",
    title: "Technology",
    body: "Build low-friction AI tools designed to make health screening more accessible — smartphone capture, no specialized hardware, no initial blood draw.",
  },
  {
    n: "02",
    title: "Research",
    body: "Generate prospective evidence and develop the platform with scientific and clinical rigor, alongside clinical partners and a principal investigator.",
  },
  {
    n: "03",
    title: "Impact",
    body: "Keep education, outreach, and underserved populations central to how the technology scales — not as a marketing layer, but as part of the design brief.",
  },
];

const photos = [
  {
    src: outreachEvent,
    alt: "Iron Strong team at a community outreach event",
    caption: "Community outreach events",
    body: "Screening education with student-athletes, families, and local organizations.",
  },
  {
    src: outreachTable,
    alt: "Iron Strong community outreach table",
    caption: "Point-of-need conversations",
    body: "Explaining iron deficiency risk, symptoms, and when to ask for a blood test.",
  },
  {
    src: outreachTeam,
    alt: "Iron Strong team speaking with community members",
    caption: "Local partnerships",
    body: "Working with schools, teams, and community health groups in New Jersey.",
  },
];

const support = ["NSF I-Corps", "Seton Hall entrepreneurship programs", "Pirates Pitch finalist"];

function ImpactPage() {
  return (
    <>
      <PageHero
        eyebrow="Mission + impact"
        title={
          <>
            Advanced technology,
            <span className="text-gradient"> built around access.</span>
          </>
        }
        description="Iron Strong began as a nonprofit because the problem is bigger than one product. Our work sits at the intersection of technology, research, and community health."
      />

      <section className="bg-[#050C16] py-16 sm:py-20">
        <SpotlightGrid className="shell grid gap-4 lg:grid-cols-3">
          {pillars.map((pillar, i) => (
            <Reveal key={pillar.title} delay={i * 0.08}>
              <div data-spotlight className="card-surface spotlight h-full p-7">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] tracking-[0.2em] text-white/25">{pillar.n}</span>
                  <span className="h-1.5 w-1.5 rounded-full bg-brand-cyan" />
                </div>
                <h2 className="mt-8 font-heading text-[22px] font-medium tracking-[-0.025em] text-white">
                  {pillar.title}
                </h2>
                <p className="mt-3 text-[13.5px] leading-[1.7] text-white/50">{pillar.body}</p>
              </div>
            </Reveal>
          ))}
        </SpotlightGrid>
      </section>

      <section className="border-t border-white/10 bg-[#040A12] py-20 sm:py-24">
        <div className="shell">
          <SectionHeading
            eyebrow="In the community"
            title="Outreach is part of the product mission."
            description="Iron deficiency is common, under-recognized, and easy to normalize as fatigue. The community work exists to shorten the distance between symptoms and a blood test."
          />

          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {photos.map((photo, i) => (
              <Reveal key={photo.caption} delay={i * 0.08}>
                <figure className="group overflow-hidden rounded-[24px] border border-white/10 bg-white/[0.02]">
                  <div className="relative overflow-hidden">
                    <ParallaxFrame src={photo.src} alt={photo.alt} className="aspect-[4/3] w-full" amount={26} />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050C16]/70 via-transparent to-transparent" />
                  </div>
                  <figcaption className="p-5">
                    <p className="font-mono text-[8.5px] uppercase tracking-[0.18em] text-brand-cyan/80">
                      {photo.caption}
                    </p>
                    <p className="mt-2 text-[12.5px] leading-relaxed text-white/45">{photo.body}</p>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-white/10 bg-[#050C16] py-16 sm:py-20">
        <div className="shell grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <Reveal>
            <p className="eyebrow">Non-dilutive support</p>
            <h2 className="mt-5 font-heading text-[clamp(1.7rem,3vw,2.4rem)] font-medium leading-[1.05] tracking-[-0.04em] text-white">
              Supported by programs that back early-stage science.
            </h2>
            <div className="mt-7 flex flex-wrap gap-3">
              {support.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-white/12 bg-white/[0.04] px-4 py-2 text-[12.5px] text-white/65"
                >
                  {item}
                </span>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="rounded-[26px] border border-white/10 bg-white/[0.025] p-7">
              <p className="text-[14px] leading-[1.7] text-white/60">
                Iron Strong is a 501(c)(3) nonprofit. Philanthropic support funds research infrastructure, validation
                work, and community screening education &mdash; and keeps accessibility central as the platform scales.
              </p>
              <Link to="/donate" className="btn-primary group mt-6">
                Support the mission
                <ArrowUpRight
                  size={16}
                  className="transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <PartnerBand />
    </>
  );
}