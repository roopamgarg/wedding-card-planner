"use client";

import { useActionState } from "react";
import Link from "next/link";
import { Alert, Button, Input } from "antd";
import { Heart } from "lucide-react";
import {
  signInAction,
  signUpAction,
  type AuthFormState,
} from "@/lib/actions/auth";

const COPY = {
  login: {
    heading: "Welcome back",
    sub: "Log in to keep planning your celebration.",
    submit: "Log in with email",
    switchText: "New to Invitee?",
    switchHref: "/signup",
    switchLabel: "Create an account",
  },
  signup: {
    heading: "Welcome to Invitee",
    sub: "Create, personalize and manage every wedding invitation from one place.",
    submit: "Create account",
    switchText: "Already have an account?",
    switchHref: "/login",
    switchLabel: "Log in",
  },
} as const;

export default function AuthForm({
  mode,
  redirectTo,
}: {
  mode: "login" | "signup";
  redirectTo?: string;
}) {
  const action = mode === "login" ? signInAction : signUpAction;
  const [state, formAction, pending] = useActionState<AuthFormState, FormData>(
    action,
    { error: null }
  );
  const copy = COPY[mode];

  return (
    <div className="w-full max-w-sm mx-auto text-center">
      <Heart className="mx-auto h-10 w-10 text-primary fill-primary" aria-hidden />
      <p className="font-serif text-2xl text-primary mt-3">Invitee</p>

      <h1 className="font-serif text-2xl text-charcoal mt-10">{copy.heading}</h1>
      <p className="text-charcoal-muted mt-2 mb-8">{copy.sub}</p>

      {state.error && (
        <Alert type="error" message={state.error} showIcon className="!mb-4 text-left" />
      )}

      <form action={formAction} className="flex flex-col gap-3 text-left">
        <input type="hidden" name="redirect" value={redirectTo ?? ""} />
        {mode === "signup" && (
          <Input name="name" placeholder="Your name" size="large" aria-label="Your name" />
        )}
        <Input
          name="email"
          type="email"
          placeholder="Email"
          size="large"
          aria-label="Email"
        />
        <Input.Password
          name="password"
          placeholder="Password"
          size="large"
          aria-label="Password"
        />
        <Button type="primary" htmlType="submit" size="large" loading={pending} block>
          {copy.submit}
        </Button>
      </form>

      <p className="text-sm text-charcoal-muted mt-6">
        {copy.switchText}{" "}
        <Link href={copy.switchHref} className="text-primary font-medium">
          {copy.switchLabel}
        </Link>
      </p>
    </div>
  );
}
