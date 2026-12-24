import type { Metadata } from "next";
import { Suspense } from "react";
import { CreateProjectButton, listProjectSummaries, ProjectList } from "@/features/projects";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Mes projets",
};

async function CurrentProjects() {
  const projects = await listProjectSummaries();
  return <ProjectList projects={projects} />;
}

export default function ProjectsPage() {
  return (
    <main className={`container ${styles.page}`}>
      <header className={styles.header}>
        <div className={styles.heading}>
          <h1 className={styles.title}>Mes projets</h1>
          <p className={styles.subtitle}>Gérez vos projets</p>
        </div>
        <CreateProjectButton />
      </header>

      <Suspense>
        <CurrentProjects />
      </Suspense>
    </main>
  );
}
