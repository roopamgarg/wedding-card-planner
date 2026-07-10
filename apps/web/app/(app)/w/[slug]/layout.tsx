import AppShell from "@/components/app/AppShell";

export default async function WeddingLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ slug: string }>;
}>) {
  const { slug } = await params;
  return <AppShell slug={slug}>{children}</AppShell>;
}
