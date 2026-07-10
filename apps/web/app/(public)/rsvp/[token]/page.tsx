// Placeholder — public RSVP form lands in INV-047 (gated on INV-056 wireframes).
export default async function PublicRsvpPage({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  await params;
  return (
    <main className="flex min-h-screen items-center justify-center bg-ivory">
      <h1 className="font-serif text-3xl text-primary">RSVP</h1>
    </main>
  );
}
