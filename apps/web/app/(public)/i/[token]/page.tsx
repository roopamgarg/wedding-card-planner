// Placeholder — public invite view lands in INV-046 (gated on INV-056 wireframes).
export default async function PublicInvitePage({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  await params;
  return (
    <main className="flex min-h-screen items-center justify-center bg-ivory">
      <h1 className="font-serif text-3xl text-primary">You’re invited</h1>
    </main>
  );
}
