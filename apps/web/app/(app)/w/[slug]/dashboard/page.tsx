import { requireSession } from "@/lib/auth/require-session";
import { DashboardController } from "@/lib/controllers/dashboard.controller";
import DashboardView from "@/components/views/dashboard/DashboardView";

export default async function DashboardPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const session = await requireSession();
  const overview = await DashboardController.overview(session.userId, slug);
  return <DashboardView slug={slug} overview={overview} />;
}
