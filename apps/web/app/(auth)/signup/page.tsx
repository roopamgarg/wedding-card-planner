import { Suspense } from "react";
import { AuthForm } from "@/components/views/auth/AuthForm";

export default function SignupPage() {
  return (
    <Suspense>
      <AuthForm mode="signup" />
    </Suspense>
  );
}
