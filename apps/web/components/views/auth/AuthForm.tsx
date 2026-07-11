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
import { signInWithGoogle } from "@/lib/services/auth.client";

function safeCallback(target?: string): string {
  return target && target.startsWith("/") && !target.startsWith("//")
    ? target
    : "/weddings";
}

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
  googleEnabled = false,
}: {
  mode: "login" | "signup";
  redirectTo?: string;
  googleEnabled?: boolean;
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

      {googleEnabled && (
        <>
          <Button
            size="large"
            block
            onClick={() => signInWithGoogle(safeCallback(redirectTo))}
            icon={
              <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden>
                <path fill="#4285F4" d="M23.5 12.3c0-.9-.1-1.5-.3-2.2H12v4.1h6.5c-.1 1.1-.8 2.7-2.4 3.8l3.7 2.9c2.3-2.1 3.7-5.1 3.7-8.6z"/>
                <path fill="#34A853" d="M12 24c3.2 0 5.9-1.1 7.9-2.9l-3.7-2.9c-1 .7-2.4 1.2-4.2 1.2-3.2 0-5.9-2.1-6.8-5.1L1.3 17.2C3.3 21.2 7.3 24 12 24z"/>
                <path fill="#FBBC05" d="M5.2 14.3c-.2-.7-.4-1.5-.4-2.3s.1-1.6.4-2.3L1.3 6.8C.5 8.4 0 10.1 0 12s.5 3.6 1.3 5.2l3.9-2.9z"/>
                <path fill="#EA4335" d="M12 4.7c1.8 0 3 .8 3.7 1.4l3.3-3.2C17.9 1.1 15.2 0 12 0 7.3 0 3.3 2.8 1.3 6.8l3.9 2.9c.9-3 3.6-5 6.8-5z"/>
              </svg>
            }
          >
            Continue with Google
          </Button>
          <div className="flex items-center gap-3 my-4" aria-hidden>
            <span className="h-px flex-1 bg-border-warm" />
            <span className="text-xs uppercase tracking-wider text-charcoal-muted">or</span>
            <span className="h-px flex-1 bg-border-warm" />
          </div>
        </>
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
