import { db } from "@wedding-card-planner/db";
import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { nextCookies } from "better-auth/next-js";
import { headers } from "next/headers";

export const auth = betterAuth({
  database: prismaAdapter(db, { provider: "postgresql" }),
  emailAndPassword: { enabled: true },
  plugins: [nextCookies()],
  secret: process.env.BETTER_AUTH_SECRET ?? "dev-only-secret-change-in-production",
  baseURL: process.env.BETTER_AUTH_URL ?? process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000",
});

async function requestHeaders() {
  return await headers();
}

export async function getSession() {
  return auth.api.getSession({ headers: await requestHeaders() });
}

export async function signIn(email: string, password: string) {
  return auth.api.signInEmail({
    body: { email, password },
    headers: await requestHeaders(),
  });
}

export async function signUp(name: string, email: string, password: string) {
  return auth.api.signUpEmail({
    body: { name, email, password },
    headers: await requestHeaders(),
  });
}

export async function signOut() {
  return auth.api.signOut({ headers: await requestHeaders() });
}

export const authService = { auth, getSession, signIn, signUp, signOut };
