"use client";

import { MessagePage } from "@/components/layout/MessagePage";
import { Button } from "@/components/ui/Button";

type ErrorPageProps = {
  error: unknown;
  retry: () => void;
};

export default function ErrorPage({ retry }: ErrorPageProps) {
  return (
    <MessagePage
      fullPage
      title="Une erreur est survenue"
      description="La page n'a pas pu être chargée. Réessayez dans un instant."
    >
      <Button type="button" onClick={() => retry()}>
        Réessayer
      </Button>
    </MessagePage>
  );
}
