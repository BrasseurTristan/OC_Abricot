import { AccountForm } from "@/features/account";
import type { User } from "@/types";
import styles from "./page.module.css";

const account: User = {
  id: "demo",
  email: "a.dupont@mail.com",
  name: "Amélie Dupont",
  createdAt: "2025-01-01T00:00:00.000Z",
};

export default function AccountPage() {
  return (
    <main className={`container ${styles.page}`}>
      <AccountForm account={account} />
    </main>
  );
}
