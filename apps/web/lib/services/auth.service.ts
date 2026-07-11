import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { nextCookies, toNextJsHandler } from "better-auth/next-js";
// ponytail: repositories own domain data access; the auth adapter needs the
// raw client for Better Auth's own tables (User/Session/Account/Verification).
// Upgrade path: none needed unless auth tables gain domain logic.
import { prisma } from "@wedding-card-planner/db";

// Google OAuth (INV-066) is registered only when credentials exist, so
// local dev without a Google Cloud app keeps working.
export function isGoogleAuthEnabled(): boolean {
  return Boolean(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET);
}

export const auth = betterAuth({
  database: prismaAdapter(prisma, { provider: "postgresql" }),
  emailAndPassword: { enabled: true },
  socialProviders: isGoogleAuthEnabled()
    ? {
        google: {
          clientId: process.env.GOOGLE_CLIENT_ID!,
          clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
        },
      }
    : undefined,
  plugins: [nextCookies()],
});

// Next.js route handlers for app/api/auth/[...all] — kept here so the
// better-auth import never leaves lib/services/.
export const authApiHandlers = toNextJsHandler(auth);

export type AuthSession = {
  userId: string;
  email: string;
  name: string;
};

function toSession(
  raw: Awaited<ReturnType<typeof auth.api.getSession>>
): AuthSession | null {
  if (!raw) return null;
  return {
    userId: raw.user.id,
    email: raw.user.email,
    name: raw.user.name,
  };
}

export const authService = {
  async getSession(headers: Headers): Promise<AuthSession | null> {
    return toSession(await auth.api.getSession({ headers }));
  },

  async signIn(input: { email: string; password: string }) {
    return auth.api.signInEmail({
      body: { email: input.email, password: input.password },
    });
  },

  async signUp(input: { name: string; email: string; password: string }) {
    return auth.api.signUpEmail({
      body: { name: input.name, email: input.email, password: input.password },
    });
  },

  async signOut(headers: Headers) {
    return auth.api.signOut({ headers });
  },
};
