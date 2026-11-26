import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { NavLink } from "./NavLink";
import styles from "./Header.module.css";

type HeaderProps = {
  userMenu: ReactNode;
};

export function Header({ userMenu }: HeaderProps) {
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

      {userMenu}
    </header>
  );
}
