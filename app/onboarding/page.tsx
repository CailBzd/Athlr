import type { Metadata } from "next";
import { OnboardingFlow } from "@/components/onboarding/OnboardingFlow";

export const metadata: Metadata = { title: "Bienvenue sur Athlr" };

export default function OnboardingPage() {
  return <OnboardingFlow />;
}
