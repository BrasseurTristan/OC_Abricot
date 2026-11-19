import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import styles from "./layout.module.css";

export default function DashboardLayout({ children }: LayoutProps<"/">) {
  return (
    <div className={styles.shell}>
      <Header userInitials="AD" />
      <div className={styles.content}>{children}</div>
      <Footer />
    </div>
  );
}
