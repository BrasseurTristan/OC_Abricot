"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./Header.module.css";

type NavLinkProps = {
  href: string;
  label: string;
  icon: "dashboard" | "folder";
};

export function NavLink({ href, label, icon }: NavLinkProps) {
  const pathname = usePathname();
  const isActive = pathname === href || pathname.startsWith(`${href}/`);

  return (
    <Link
      href={href}
      className={[styles.navLink, isActive && styles.active].filter(Boolean).join(" ")}
      aria-current={isActive ? "page" : undefined}
    >
      <span className={[styles.icon, styles[icon]].join(" ")} aria-hidden="true" />
      <span className={styles.label}>{label}</span>
    </Link>
  );
}
