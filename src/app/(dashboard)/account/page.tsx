import { AccountForm, type Account } from "@/features/account";
import styles from "./page.module.css";

const account: Account = {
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
