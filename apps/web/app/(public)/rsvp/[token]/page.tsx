import { notFound } from "next/navigation";
import { PublicController } from "@/lib/controllers/public.controller";
import { DomainError } from "@/lib/errors/domain-error";
import RsvpForm from "@/components/views/public/RsvpForm";

export default async function PublicRsvpPage({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  const { token } = await params;

  let context;
  try {
    context = await PublicController.getRsvpContext(token);
  } catch (error) {
    if (error instanceof DomainError && error.code === "NOT_FOUND") notFound();
    throw error;
  }

  return (
    <main className="min-h-screen bg-ivory flex items-center justify-center px-4 py-12">
      <RsvpForm token={token} context={context} />
    </main>
  );
}
