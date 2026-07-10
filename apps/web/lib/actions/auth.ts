"use server";

import { authService } from "@/lib/services";

export async function signInAction(email: string, password: string) {
  return authService.signIn(email, password);
}

export async function signUpAction(name: string, email: string, password: string) {
  return authService.signUp(name, email, password);
}

export async function signOutAction() {
  return authService.signOut();
}

export async function getSessionAction() {
  return authService.getSession();
}
