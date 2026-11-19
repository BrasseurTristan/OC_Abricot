import { AccountForm } from "@/features/account";
import type { User } from "@/types";
import styles from "./page.module.css";

const account: User = {
  firstName: "Amélie",
  lastName: "Dupont",
  email: "a.dupont@mail.com",
};

export default function AccountPage() {
  return (
    <main className={`container ${styles.page}`}>
      <AccountForm account={account} />
    </main>
  );
}
