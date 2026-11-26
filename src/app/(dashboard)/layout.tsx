import { Suspense } from "react";
import { Footer } from "@/components/layout/Footer";
import { Header, UserMenu, UserMenuPlaceholder } from "@/components/layout/Header";
import { logout } from "@/features/auth";
import { getCurrentUser } from "@/lib/auth/current-user";
import { getInitials } from "@/lib/user/initials";
import styles from "./layout.module.css";

async function CurrentUserMenu() {
  const user = await getCurrentUser();
  return <UserMenu initials={getInitials(user)} logoutAction={logout} />;
}

export default function DashboardLayout({ children }: LayoutProps<"/">) {
  return (
    <div className={styles.shell}>
      <Header
        userMenu={
          <Suspense fallback={<UserMenuPlaceholder />}>
            <CurrentUserMenu />
          </Suspense>
        }
      />
      <div className={styles.content}>{children}</div>
      <Footer />
    </div>
  );
}
