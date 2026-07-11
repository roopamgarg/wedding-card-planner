"use client";

// Client-side Better Auth — the import stays inside lib/services/ per the
// SDK-quarantine rule. No prisma here (browser bundle).
import { createAuthClient } from "better-auth/react";

const client = createAuthClient();

export function signInWithGoogle(callbackURL: string) {
  return client.signIn.social({ provider: "google", callbackURL });
}
