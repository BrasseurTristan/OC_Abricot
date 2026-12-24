import type { Metadata } from "next";
import { MessagePage } from "@/components/layout/MessagePage";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Page introuvable",
};

export default function NotFound() {
  return (
    <MessagePage
      fullPage
      code="404"
      title="Page introuvable"
      description="La page que vous cherchez n'existe pas ou a été déplacée."
    >
      <ButtonLink href="/">Retour à l&apos;accueil</ButtonLink>
    </MessagePage>
  );
}
