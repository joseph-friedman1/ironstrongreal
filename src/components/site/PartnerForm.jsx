import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";

const interests = [
  "Clinical validation",
  "Technical / regulatory mentorship",
  "Institutional pilot",
  "Funding / philanthropic support",
  "Other",
];

const empty = { name: "", email: "", organization: "", role: "", interest: "", message: "" };

const inputClass =
  "w-full rounded-xl border border-white/12 bg-white/[0.04] px-4 py-3 text-[13.5px] text-white placeholder:text-white/25 transition-colors duration-300 focus:border-brand-cyan/60 focus:outline-none focus:ring-1 focus:ring-brand-cyan/40";

function Field({ label, required, children }) {
  return (
    <label className="block">
      <span className="mb-2 block font-mono text-[9px] uppercase tracking-[0.2em] text-white/40">
        {label}
        {required ? <span className="text-brand-flare"> *</span> : null}
      </span>
      {children}
    </label>
  );
}

export default function PartnerForm() {
  const [form, setForm] = useState(empty);
  const [status, setStatus] = useState("idle");

  const update = (key) => (event) => setForm((prev) => ({ ...prev, [key]: event.target.value }));

  async function handleSubmit(event) {
    event.preventDefault();
    const endpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT;
    if (!endpoint) {
      setStatus("not-configured");
      return;
    }

    setStatus("sending");
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(event.currentTarget),
      });
      if (!response.ok) throw new Error(`Form submission failed with status ${response.status}`);
      setStatus("sent");
      setForm(empty);
    } catch (error) {
      console.error("Partner inquiry submission failed", error);
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="rounded-[26px] border border-brand-cyan/30 bg-brand-cyan/[0.06] p-8 text-center sm:p-12">
        <span className="mx-auto grid h-12 w-12 place-items-center rounded-full border border-brand-cyan/40 bg-brand-cyan/15 text-brand-cyan">
          <Check size={20} />
        </span>
        <h3 className="mt-5 font-heading text-[22px] font-medium tracking-[-0.02em] text-white">
          Thanks &mdash; your message is in.
        </h3>
        <p className="mx-auto mt-3 max-w-sm text-[13.5px] leading-relaxed text-white/55">
          A member of the Iron Strong team will follow up from contactus@ironstronginitiative.com.
        </p>
        <button type="button" onClick={() => setStatus("idle")} className="btn-ghost mt-7">
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-[26px] border border-white/10 bg-white/[0.025] p-6 sm:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Full name" required>
          <input name="name" className={inputClass} value={form.name} onChange={update("name")} required maxLength={120} placeholder="Dr. Jane Doe" />
        </Field>
        <Field label="Email" required>
          <input name="email" type="email" className={inputClass} value={form.email} onChange={update("email")} required maxLength={160} placeholder="jane@university.edu" />
        </Field>
        <Field label="Organization">
          <input name="organization" className={inputClass} value={form.organization} onChange={update("organization")} maxLength={160} placeholder="University, health system, lab" />
        </Field>
        <Field label="Role">
          <input name="role" className={inputClass} value={form.role} onChange={update("role")} maxLength={120} placeholder="PI, clinician, investor" />
        </Field>
      </div>

      <div className="mt-4">
        <Field label="Partnership interest">
          <select name="interest" className={inputClass} value={form.interest} onChange={update("interest")}>
            <option value="" className="bg-brand-ink">
              Select an area
            </option>
            {interests.map((interest) => (
              <option key={interest} value={interest} className="bg-brand-ink">
                {interest}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <div className="mt-4">
        <Field label="How would you like to work with us?" required>
          <textarea
            name="message"
            className={`${inputClass} min-h-[130px] resize-y`}
            value={form.message}
            onChange={update("message")}
            required
            maxLength={2000}
            placeholder="Tell us about your study site, lab, or collaboration idea."
          />
        </Field>
      </div>

      {status === "not-configured" ? (
        <p role="alert" className="mt-4 rounded-xl border border-brand-flare/30 bg-brand-flare/10 px-4 py-3 text-[12.5px] text-brand-flare">
          The contact form is not configured yet. Please email contactus@ironstronginitiative.com.
        </p>
      ) : null}
      {status === "error" ? (
        <p role="alert" className="mt-4 rounded-xl border border-brand-flare/30 bg-brand-flare/10 px-4 py-3 text-[12.5px] text-brand-flare">
          Something went wrong sending your message. Please try again or email contactus@ironstronginitiative.com.
        </p>
      ) : null}

      <button type="submit" disabled={status === "sending"} className="btn-primary group mt-6 w-full disabled:opacity-60 sm:w-auto">
        {status === "sending" ? "Sending…" : "Send message"}
        {status === "sending" ? null : (
          <ArrowRight size={16} className="transition-transform duration-500 group-hover:translate-x-1" />
        )}
      </button>

      <p className="mt-4 text-[10.5px] leading-relaxed text-white/30">
        We use your details only to respond to this inquiry. See our{" "}
        <Link to="/privacy" className="underline decoration-white/20 underline-offset-2 hover:text-white/60">
          privacy policy
        </Link>
        .
      </p>
    </form>
  );
}