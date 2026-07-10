import AuthSplitLayout from "@/components/views/auth/AuthSplitLayout";
import AuthForm from "@/components/views/auth/AuthForm";

export default function SignupPage() {
  return (
    <AuthSplitLayout>
      <AuthForm mode="signup" />
    </AuthSplitLayout>
  );
}
