import { redirect } from "next/navigation";
import { requireSession } from "@/lib/auth/require-session";
import { WeddingController } from "@/lib/controllers/wedding.controller";
import WeddingCards from "@/components/views/weddings/WeddingCards";

export default async function WeddingsPage() {
  const session = await requireSession();
  const weddings = await WeddingController.listForUser(session.userId);
  if (weddings.length === 0) redirect("/onboarding");
  return <WeddingCards weddings={weddings} userId={session.userId} />;
}
