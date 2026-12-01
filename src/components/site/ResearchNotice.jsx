import { ShieldAlert } from "lucide-react";

export default function ResearchNotice({ text }) {
  return (
    <div className="border-y border-white/10 bg-[#040A12] py-7">
      <div className="shell flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
        <span className="inline-flex w-fit items-center gap-2 rounded-full border border-brand-flare/30 bg-brand-flare/10 px-3 py-1.5 font-mono text-[8.5px] uppercase tracking-[0.18em] text-brand-flare">
          <ShieldAlert size={12} />
          Research-stage
        </span>
        <p className="max-w-4xl text-[11.5px] leading-[1.7] text-white/40">
          {text ??
            "Research-stage technology. Not FDA-cleared and not currently intended to diagnose, treat, or guide medical decisions. Our screening platform is under development and does not replace professional medical advice or confirmatory laboratory testing."}
        </p>
      </div>
    </div>
  );
}