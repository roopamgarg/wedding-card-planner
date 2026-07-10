"use server";

import { redirect } from "next/navigation";
import { authService } from "@/lib/services/auth.service";
import { loginSchema, signupSchema } from "@/lib/validators/auth.schema";

export type AuthFormState = { error: string | null };

function safeRedirectTarget(raw: FormDataEntryValue | null): string {
  const target = typeof raw === "string" ? raw : "";
  return target.startsWith("/") && !target.startsWith("//") ? target : "/onboarding";
}

export async function signInAction(
  _prev: AuthFormState,
  formData: FormData
): Promise<AuthFormState> {
  const parsed = loginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });
  if (!parsed.success) {
    return { error: parsed.error.issues[0].message };
  }
  try {
    await authService.signIn(parsed.data);
  } catch {
    return { error: "Invalid email or password." };
  }
  redirect(safeRedirectTarget(formData.get("redirect")));
}

export async function signUpAction(
  _prev: AuthFormState,
  formData: FormData
): Promise<AuthFormState> {
  const parsed = signupSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    password: formData.get("password"),
  });
  if (!parsed.success) {
    return { error: parsed.error.issues[0].message };
  }
  try {
    await authService.signUp(parsed.data);
  } catch {
    return { error: "Could not create your account — is that email already registered?" };
  }
  redirect(safeRedirectTarget(formData.get("redirect")));
}
