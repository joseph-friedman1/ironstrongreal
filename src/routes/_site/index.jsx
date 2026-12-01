import { createFileRoute } from "@tanstack/react-router";
import Hero from "@/components/site/Hero";
import MetricsStrip from "@/components/site/MetricsStrip";
import PipelineStrip from "@/components/site/PipelineStrip";
import FounderStory from "@/components/site/FounderStory";
import StepsGrid from "@/components/site/StepsGrid";
import ScrollStatement from "@/components/site/ScrollStatement";
import ValidationTeaser from "@/components/site/ValidationTeaser";
import ImpactTeaser from "@/components/site/ImpactTeaser";
import TeamTeaser from "@/components/site/TeamTeaser";
import PartnerBand from "@/components/site/PartnerBand";

export const Route = createFileRoute("/_site/")({
  head: () => ({
    meta: [
      { title: "Iron Strong Health Initiative | AI-Powered Conjunctival Screening" },
      {
        name: "description",
        content:
          "Iron Strong is developing a research-stage AI platform that analyzes lower-eyelid conjunctiva images to identify risk of iron deficiency and anemia.",
      },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <>
      <Hero />
      <MetricsStrip />
      <PipelineStrip />
      <FounderStory />
      <StepsGrid />
      <ScrollStatement />
      <ValidationTeaser />
      <ImpactTeaser />
      <TeamTeaser />
      <PartnerBand />
    </>
  );
}