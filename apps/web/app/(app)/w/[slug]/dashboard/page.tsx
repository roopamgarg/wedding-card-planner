// Placeholder — command center lands in INV-050.
export default async function DashboardPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return (
    <main className="flex min-h-screen items-center justify-center">
      <h1 className="font-serif text-3xl text-primary">Dashboard — {slug}</h1>
    </main>
  );
}
