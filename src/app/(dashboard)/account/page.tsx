import { Suspense } from "react";
import { AccountForm } from "@/features/account";
import { getCurrentUser } from "@/lib/auth/current-user";
import styles from "./page.module.css";

async function CurrentAccountForm() {
  const account = await getCurrentUser();
  return <AccountForm account={account} />;
}

export default function AccountPage() {
  return (
    <main className={`container ${styles.page}`}>
      <Suspense>
        <CurrentAccountForm />
      </Suspense>
    </main>
  );
}
