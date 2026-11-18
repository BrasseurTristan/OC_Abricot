import Image from "next/image";
import Link from "next/link";
import { Avatar } from "@/components/ui/Avatar";
import { NavLink } from "./NavLink";
import styles from "./Header.module.css";

type HeaderProps = {
  userInitials: string;
};

export function Header({ userInitials }: HeaderProps) {
  return (
    <header className={styles.header}>
      <Link href="/dashboard" className={styles.logo}>
        <Image src="/images/logo.svg" alt="Abricot" width={147} height={19} priority />
      </Link>

      <nav aria-label="Navigation principale">
        <ul className={styles.navList}>
          <li>
            <NavLink href="/dashboard" label="Tableau de bord" icon="dashboard" />
          </li>
          <li>
            <NavLink href="/projects" label="Projets" icon="folder" />
          </li>
        </ul>
      </nav>

      <Link href="/account" className={styles.account} aria-label="Mon compte">
        <Avatar initials={userInitials} size="lg" />
      </Link>
    </header>
  );
}
