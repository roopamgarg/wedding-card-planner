"use server";

import { redirect } from "next/navigation";
import { requireSession } from "@/lib/auth/require-session";
import { WeddingController } from "@/lib/controllers/wedding.controller";
import { DomainError } from "@/lib/errors/domain-error";

export type CreateWeddingFormState = { error: string | null };

export async function createWeddingAction(
  _prev: CreateWeddingFormState,
  formData: FormData
): Promise<CreateWeddingFormState> {
  const session = await requireSession();

  let slug: string;
  try {
    const result = await WeddingController.create(session.userId, {
      partner1: formData.get("partner1"),
      partner2: formData.get("partner2"),
      date: formData.get("date") || undefined,
      events: JSON.parse(String(formData.get("events") ?? "[]")),
      themeId: formData.get("themeId") || undefined,
    });
    slug = result.slug;
  } catch (error) {
    if (error instanceof DomainError) return { error: error.message };
    return { error: "Something went wrong creating your wedding." };
  }
  redirect(`/w/${slug}/dashboard`);
}
