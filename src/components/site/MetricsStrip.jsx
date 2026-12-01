import Counter from "./Counter";
import { Reveal } from "./Reveal";

const metrics = [
  {
    key: "images",
    value: 6000,
    prefix: "~",
    label: "Blood-test-linked development images",
    note: "Paired with reference hemoglobin and ferritin",
  },
  { key: "beta", text: "Beta", label: "Smartphone + AI platform", note: "Working end-to-end pipeline" },
  { key: "next", text: "Next", label: "Prospective clinical validation", note: "IRB-reviewed study design" },
  {
    key: "funding",
    value: 5,
    prefix: "$",
    suffix: "K+",
    label: "Non-dilutive support received",
    note: "NSF I-Corps · Pirates Pitch finalist",
  },
];

export default function MetricsStrip() {
  return (
    <section className="relative border-y border-white/10 bg-[#050C16]">
      <div className="shell">
        <div className="grid divide-y divide-white/10 sm:grid-cols-2 sm:divide-x lg:grid-cols-4">
          {metrics.map((metric, i) => (
            <Reveal
              key={metric.key}
              delay={i * 0.08}
              className="group relative overflow-hidden px-1 py-9 sm:px-7 sm:py-11 lg:px-8"
            >
              <div className="relative">
                <div className="font-heading text-[clamp(2rem,3.4vw,2.7rem)] font-medium leading-none tracking-[-0.04em] text-white">
                  {metric.text ? (
                    <span className="text-white/90">{metric.text}</span>
                  ) : (
                    <Counter value={metric.value} prefix={metric.prefix} suffix={metric.suffix} />
                  )}
                </div>
                <p className="mt-4 text-[13px] font-medium leading-snug text-white/75">{metric.label}</p>
                <p className="mt-1.5 font-mono text-[9.5px] uppercase tracking-[0.14em] text-white/30">
                  {metric.note}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}