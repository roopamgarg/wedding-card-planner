import { getWeddingBySlugAction } from "@/lib/actions/weddings";
import { WeddingShell } from "@/components/app/WeddingShell";

export default async function WeddingLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const wedding = await getWeddingBySlugAction(slug);
  const weddingName = `${wedding.partner1} & ${wedding.partner2}`;

  return (
    <WeddingShell slug={slug} weddingName={weddingName}>
      {children}
    </WeddingShell>
  );
}
