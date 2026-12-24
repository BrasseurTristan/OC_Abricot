import type { Metadata } from "next";
import { AuthPage, RegisterForm } from "@/features/auth";

export const metadata: Metadata = {
  title: "Inscription",
};

export default function RegisterPage() {
  return (
    <AuthPage illustration="/images/sign-in-illustration.jpg">
      <RegisterForm />
    </AuthPage>
  );
}
