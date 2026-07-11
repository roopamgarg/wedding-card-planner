import AuthSplitLayout from "@/components/views/auth/AuthSplitLayout";
import AuthForm from "@/components/views/auth/AuthForm";
import { isGoogleAuthEnabled } from "@/lib/services/auth.service";

export default function SignupPage() {
  return (
    <AuthSplitLayout>
      <AuthForm mode="signup" googleEnabled={isGoogleAuthEnabled()} />
    </AuthSplitLayout>
  );
}
