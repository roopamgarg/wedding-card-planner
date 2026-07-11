import AuthSplitLayout from "@/components/views/auth/AuthSplitLayout";
import AuthForm from "@/components/views/auth/AuthForm";
import { isGoogleAuthEnabled } from "@/lib/services/auth.service";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ redirect?: string }>;
}) {
  const { redirect } = await searchParams;
  return (
    <AuthSplitLayout>
      <AuthForm mode="login" redirectTo={redirect} googleEnabled={isGoogleAuthEnabled()} />
    </AuthSplitLayout>
  );
}
