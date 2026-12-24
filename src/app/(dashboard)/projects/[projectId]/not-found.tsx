import type { Metadata } from "next";
import { MessagePage } from "@/components/layout/MessagePage";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Projet introuvable",
};

export default function ProjectNotFound() {
  return (
    <MessagePage
      code="404"
      title="Projet introuvable"
      description="Ce projet n'existe pas ou vous n'y avez pas accès."
    >
      <ButtonLink href="/projects">Retour aux projets</ButtonLink>
    </MessagePage>
  );
}
