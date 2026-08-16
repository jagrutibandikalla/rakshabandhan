import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Hero, GiftReveal } from "@/components/gift/Hero";
import {
  UsSection,
  ChaosSection,
  HardTimesSection,
  StrengthSection,
  ParentsGiftSection,
} from "@/components/gift/Bond";
import { JourneySection } from "@/components/gift/Journey";
import {
  UnsaidSection,
  LetterSection,
  LoveCardsSection,
  PromiseSection,
} from "@/components/gift/Letter";
import {
  RakhiCeremony,
  WishesSection,
  BrotherResponseSection,
  HugSection,
  FinaleSection,
  PersonalisationBar,
} from "@/components/gift/Ceremony";
import { Navigation, FloatingControls } from "@/components/gift/Chrome";
import { PreloaderScreen } from "@/components/gift/PreloaderScreen";

const title = "Happy Rakshabandhan ❤️";
const description =
  "A special Rakshabandhan celebration created with love.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [customizeOpen, setCustomizeOpen] = useState(false);
  const [preloaderComplete, setPreloaderComplete] = useState(false);

  return (
    <main className="relative w-full overflow-x-hidden bg-midnight">
      <PreloaderScreen onComplete={() => setPreloaderComplete(true)} />
      <Navigation onOpenCustomize={() => setCustomizeOpen(true)} />
      <Hero />
      <GiftReveal />
      <UsSection />
      <ChaosSection />
      <HardTimesSection />
      <StrengthSection />
      <ParentsGiftSection />
      <JourneySection />
      <UnsaidSection />
      <LetterSection />
      <LoveCardsSection />
      <PromiseSection />
      <RakhiCeremony />
      <WishesSection />
      <BrotherResponseSection />
      <HugSection />
      <FinaleSection />
      <FloatingControls
        customizeOpen={customizeOpen}
        setCustomizeOpen={setCustomizeOpen}
        readyToPlayMusic={preloaderComplete}
      />
    </main>
  );
}
