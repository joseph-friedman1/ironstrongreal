import { createFileRoute } from "@tanstack/react-router";
import PageHero from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/_site/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy | Iron Strong Health Initiative" },
      {
        name: "description",
        content:
          "How Iron Strong Health Initiative handles information submitted through this website and the Iron Strong research-stage app.",
      },
    ],
  }),
  component: PrivacyPage,
});

const sections = [
  {
    title: "Overview",
    body: "Iron Strong Health Initiative, Inc. is a 501(c)(3) nonprofit based in South Orange, New Jersey. This policy explains what information we collect through this website and our research-stage app, how we use it, and the choices you have.",
  },
  {
    title: "Information you provide",
    body: "If you contact us through a partnership form or by email, we collect the details you choose to share — such as your name, email address, organization, role, and message. If you use the Iron Strong app, you may provide images and session information as part of the screening workflow.",
  },
  {
    title: "How we use information",
    body: "We use contact information to respond to inquiries, discuss partnerships, and share updates you request. Research data submitted through the app is used to develop and evaluate the screening platform, subject to the study procedures that apply to that use.",
  },
  {
    title: "Research-stage imagery",
    body: "The app produces a research-stage risk signal and is not a diagnostic device. Images submitted through research workflows are handled according to the applicable study protocol and consent, including de-identification where required. Do not submit images or health details you are not comfortable sharing for research purposes.",
  },
  {
    title: "Sharing",
    body: "We do not sell personal information. We share information only with team members and collaborators who need it to operate the organization or conduct approved research, with service providers that host our systems or process partnership inquiries (including Formspree when the form is configured), or when required by law. Formspree's privacy practices may apply to information submitted through the hosted form.",
  },
  {
    title: "Retention",
    body: "We keep inquiry and research records only as long as needed for the purpose they were collected, to meet research or legal obligations, or as described in an applicable study protocol.",
  },
  {
    title: "Your choices",
    body: "You can ask us to access, correct, or delete the information you have shared with us by emailing contactus@ironstronginitiative.com. You can opt out of updates at any time using the unsubscribe link in those messages.",
  },
  {
    title: "Children",
    body: "This website is not directed to children. Research involving minors is conducted only through protocols with appropriate consent and oversight.",
  },
  {
    title: "Changes",
    body: "We may update this policy as the organization and platform develop. Material changes will be reflected on this page with a new effective date.",
  },
  {
    title: "Contact",
    body: "Questions about this policy can be sent to contactus@ironstronginitiative.com or to Iron Strong Health Initiative, Inc., South Orange, New Jersey.",
  },
];

function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Privacy policy"
        title="How we handle your information."
        description="Effective November 2026. This policy covers this website and the Iron Strong research-stage app."
      />

      <section className="bg-[#050C16] py-16 sm:py-20">
        <div className="shell max-w-3xl">
          <div className="space-y-10">
            {sections.map((section, i) => (
              <Reveal key={section.title} delay={i * 0.03}>
                <div className="border-b border-white/8 pb-8 last:border-0 last:pb-0">
                  <h2 className="font-heading text-[19px] font-medium tracking-[-0.02em] text-white">
                    {section.title}
                  </h2>
                  <p className="mt-3 text-[13.5px] leading-[1.8] text-white/50">{section.body}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-12 rounded-[24px] border border-white/10 bg-white/[0.025] p-6">
            <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-brand-flare/80">
              Research / medical disclaimer
            </p>
            <p className="mt-3 text-[12.5px] leading-[1.75] text-white/45">
              Iron Strong&rsquo;s screening technology is research-stage and under development. It has not been cleared
              or approved by the U.S. Food and Drug Administration and is not currently intended to diagnose, treat,
              cure, or prevent disease, or to replace professional medical advice or confirmatory laboratory testing.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}