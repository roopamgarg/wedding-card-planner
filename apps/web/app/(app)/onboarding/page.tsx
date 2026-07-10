import { OnboardingWizard } from "@/components/views/onboarding/OnboardingWizard";

export default function OnboardingPage() {
  return (
    <div className="invitee-page" style={{ padding: "48px 24px", minHeight: "100vh" }}>
      <OnboardingWizard />
    </div>
  );
}
