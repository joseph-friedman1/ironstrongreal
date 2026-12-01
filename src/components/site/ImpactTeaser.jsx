import { Reveal, SectionHeading } from "./Reveal";
import SpotlightGrid from "./SpotlightGrid";
import ParallaxFrame from "./ParallaxFrame";
import outreachEvent from "@/assets/outreach-event.svg";
import outreachTable from "@/assets/outreach-table.svg";
import outreachTeam from "@/assets/outreach-team.svg";

const pillars = [
  {
    n: "01",
    title: "Technology",
    body: "Build low-friction AI tools designed to make health screening more accessible.",
  },
  {
    n: "02",
    title: "Research",
    body: "Generate prospective evidence and develop the platform with scientific and clinical rigor.",
  },
  {
    n: "03",
    title: "Impact",
    body: "Keep education, outreach, and underserved populations central to how the technology scales.",
  },
];

const photos = [
  { src: outreachEvent, alt: "Iron Strong team at a community outreach event", caption: "Community outreach" },
  { src: outreachTable, alt: "Iron Strong community outreach table", caption: "Screening education" },
  { src: outreachTeam, alt: "Iron Strong team speaking with community members", caption: "Local partnerships" },
];

const support = ["NSF I-Corps", "Seton Hall entrepreneurship programs", "Pirates Pitch finalist"];

export default function ImpactTeaser() {
  return (
    <section className="relative overflow-hidden bg-brand-mist py-20 sm:py-28">
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-grid-light opacity-60" />
      <div className="shell relative">
        <SectionHeading
          light
          eyebrow="Mission + impact"
          title={
            <>
              Advanced technology,
              <br className="hidden sm:block" /> built around access.
            </>
          }
          description="Iron Strong began as a nonprofit because the problem is bigger than one product. Our work sits at the intersection of technology, research, and community health."
        />

        <SpotlightGrid className="mt-12 grid gap-4 md:grid-cols-3">
          {pillars.map((pillar, i) => (
            <Reveal key={pillar.title} delay={i * 0.08}>
              <div data-spotlight className="spotlight group h-full rounded-[24px] border border-[#D9E5EE] bg-white p-6 transition-all duration-500 hover:-translate-y-1 hover:border-[#19B9F2]/50 hover:shadow-[0_30px_60px_-40px_rgba(7,20,33,.4)]">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] tracking-[0.2em] text-[#9BB0C0]">{pillar.n}</span>
                  <span className="h-1.5 w-1.5 rounded-full bg-brand-cyan transition-transform duration-500 group-hover:scale-150" />
                </div>
                <h3 className="mt-6 font-heading text-[19px] font-medium tracking-[-0.02em] text-brand-ink">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-[13px] leading-[1.65] text-[#4A5F73]">{pillar.body}</p>
              </div>
            </Reveal>
          ))}
        </SpotlightGrid>

        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {photos.map((photo, i) => (
            <Reveal key={photo.caption} delay={0.06 * i}>
              <figure className="relative overflow-hidden rounded-[24px] bg-brand-ink">
                <ParallaxFrame
                  src={photo.src}
                  alt={photo.alt}
                  className="aspect-[4/3] w-full"
                  amount={26}
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050C16]/80 via-transparent to-transparent" />
                <figcaption className="absolute bottom-4 left-4 font-mono text-[9px] uppercase tracking-[0.2em] text-white/85">
                  {photo.caption}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-10 flex flex-col gap-6 rounded-[24px] border border-[#D9E5EE] bg-white/70 p-7 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-md text-[14px] leading-[1.6] text-brand-ink">
              Community outreach is part of the product mission &mdash; not a side project.
            </p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-[#9BB0C0]">
                Non-dilutive support
              </span>
              {support.map((item) => (
                <span key={item} className="text-[12.5px] font-medium text-[#41566A]">
                  {item}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}