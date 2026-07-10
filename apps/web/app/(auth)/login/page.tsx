import { Suspense } from "react";
import { AuthForm } from "@/components/views/auth/AuthForm";

export default function LoginPage() {
  return (
    <Suspense>
      <AuthForm mode="login" />
    </Suspense>
  );
}
