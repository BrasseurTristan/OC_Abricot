import type { Metadata } from "next";
import { Suspense } from "react";
import { CreateProjectButton } from "@/features/projects";
import { AssignedTasks, listAssignedTasks } from "@/features/tasks";
import { getCurrentUser } from "@/lib/auth/current-user";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Tableau de bord",
};

async function Greeting() {
  const user = await getCurrentUser();
  return (
    <p className={styles.subtitle}>
      Bonjour {user.name ?? user.email}, voici un aperçu de vos projets et tâches
    </p>
  );
}

async function MyTasks() {
  const tasks = await listAssignedTasks();
  return <AssignedTasks tasks={tasks} />;
}

export default function DashboardPage() {
  return (
    <main className={`container ${styles.page}`}>
      <header className={styles.header}>
        <div className={styles.heading}>
          <h1 className={styles.title}>Tableau de bord</h1>
          <Suspense fallback={<p className={styles.subtitle}>&nbsp;</p>}>
            <Greeting />
          </Suspense>
        </div>
        <CreateProjectButton />
      </header>

      <Suspense>
        <MyTasks />
      </Suspense>
    </main>
  );
}
