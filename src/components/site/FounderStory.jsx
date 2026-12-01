import { Reveal, Eyebrow } from "./Reveal";
import huddle from "@/assets/team-huddle.svg";

export default function FounderStory() {
  return (
    <section className="relative overflow-hidden bg-brand-mist py-20 sm:py-28">
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-grid-light opacity-70" />
      <div className="shell relative grid items-center gap-14 lg:grid-cols-[1.02fr_1fr] lg:gap-16">
        <Reveal>
          <div className="group relative overflow-hidden rounded-[30px] bg-brand-ink shadow-[0_40px_90px_-45px_rgba(7,20,33,.55)]">
            <img
              src={huddle}
              alt="Seton Hall cross-country athletes in a team huddle"
              className="aspect-[4/3] w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.03]"
              loading="lazy"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050C16]/85 via-[#050C16]/10 to-transparent" />
            <div className="absolute inset-x-5 bottom-5 flex flex-wrap items-center gap-2">
              {["Division I athletes", "Diagnosed after symptoms", "Built for early risk"].map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-white/85 backdrop-blur"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <Eyebrow tone="ink">Founder origin</Eyebrow>
            <h2 className="mt-5 font-heading text-[clamp(2rem,3.6vw,3.1rem)] font-medium leading-[1.02] tracking-[-0.042em] text-brand-ink">
              Built from a problem we lived through.
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="mt-6 text-[15.5px] leading-[1.72] text-[#41566A]">
              We experienced firsthand what happens when iron deficiency is discovered too late. Aakash and Aidan
              founded Iron Strong after both dealing with anemia and iron deficiency as Division I athletes &mdash;
              race collapses, severe fatigue, performance decline, and stress-fracture setbacks.
            </p>
            <p className="mt-4 text-[15.5px] leading-[1.72] text-[#41566A]">
              Then they saw the same pattern in other athletes: symptoms normalized, performance falling, and answers
              arriving only after blood testing. Iron Strong began with a simple question &mdash; can we recognize risk
              earlier?
            </p>
          </Reveal>

          <Reveal delay={0.18}>
            <blockquote className="mt-8 border-l-2 border-brand-cyan pl-5">
              <p className="font-heading text-[19px] font-medium leading-[1.45] tracking-[-0.02em] text-brand-ink">
                &ldquo;We are building the tool we wish we had before the problem became impossible to ignore.&rdquo;
              </p>
              <footer className="mt-4 font-mono text-[9.5px] uppercase tracking-[0.2em] text-brand-slate">
                Aakash Arumugam &amp; Aidan Griffin · Co-founders
              </footer>
            </blockquote>
          </Reveal>
        </div>
      </div>
    </section>
  );
}