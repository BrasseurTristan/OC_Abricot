import type { Metadata } from "next";
import { AuthPage, LoginForm } from "@/features/auth";

export const metadata: Metadata = {
  title: "Connexion",
};

export default function LoginPage() {
  return (
    <AuthPage illustration="/images/login-illustration.jpg">
      <LoginForm />
    </AuthPage>
  );
}
