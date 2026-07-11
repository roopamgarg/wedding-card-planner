import Link from "next/link";
import { notFound } from "next/navigation";
import InviteCard from "@/components/views/studio/InviteCard";
import { PublicController } from "@/lib/controllers/public.controller";
import { DomainError } from "@/lib/errors/domain-error";

export default async function PublicInvitePage({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  const { token } = await params;

  let context;
  try {
    context = await PublicController.getInvite(token);
  } catch (error) {
    if (error instanceof DomainError && error.code === "NOT_FOUND") notFound();
    throw error;
  }

  return (
    <main className="min-h-screen bg-ivory flex flex-col items-center justify-center px-4 py-12">
      <InviteCard content={context.content} config={context.config} />
      <Link
        href={`/rsvp/${token}`}
        className="mt-8 inline-block rounded-full bg-primary px-8 py-3 text-white font-semibold hover:bg-primary-dark transition-colors"
      >
        RSVP now →
      </Link>
    </main>
  );
}
