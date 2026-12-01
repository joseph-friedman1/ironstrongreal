import { Check, Minus } from "lucide-react";
import { Reveal } from "./Reveal";

const columns = ["Traditional blood test", "Dedicated non-invasive hardware", "Iron Strong*"];

const rows = [
  { label: "Initial needle / blood draw", values: ["Required", "Not always", "No"] },
  { label: "Specialized hardware", values: ["Lab / analyzer", "Required", "Smartphone"] },
  { label: "At-home / field potential", values: ["Limited", "Device dependent", "Designed for it"] },
  { label: "Current status", values: ["Established", "Varies", "Research-stage"] },
];

export default function ComparisonTable() {
  return (
    <Reveal>
      <div className="overflow-hidden rounded-[26px] border border-white/10 bg-white/[0.025]">
        <div className="hidden grid-cols-4 border-b border-white/10 bg-white/[0.03] md:grid">
          <div className="p-5 font-mono text-[9px] uppercase tracking-[0.2em] text-white/30">Approach</div>
          {columns.map((column, i) => (
            <div
              key={column}
              className={`p-5 font-mono text-[10px] uppercase tracking-[0.16em] ${
                i === 2 ? "bg-brand-cyan/10 text-brand-aqua" : "text-white/45"
              }`}
            >
              {column}
            </div>
          ))}
        </div>

        {rows.map((row) => (
          <div
            key={row.label}
            className="grid border-b border-white/8 transition-colors duration-300 last:border-0 hover:bg-white/[0.025] md:grid-cols-4"
          >
            <div className="p-4 text-[13px] font-medium text-white/75 sm:p-5">{row.label}</div>
            {row.values.map((value, i) => (
              <div
                key={`${row.label}-${i}`}
                className={`flex items-center gap-2 px-4 pb-4 text-[13px] sm:px-5 md:py-5 ${
                  i === 2 ? "bg-brand-cyan/[0.07] font-medium text-white" : "text-white/50"
                }`}
              >
                {i === 2 ? (
                  <Check size={13} className="shrink-0 text-brand-cyan" />
                ) : (
                  <Minus size={13} className="shrink-0 text-white/20" />
                )}
                {value}
              </div>
            ))}
          </div>
        ))}
      </div>
      <p className="mt-4 text-[10.5px] leading-relaxed text-white/30">
        *Iron Strong is research-stage technology. It is not FDA-cleared and is not currently intended to diagnose,
        treat, or guide medical decisions.
      </p>
    </Reveal>
  );
}