"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense } from "react";
import styles from "./Header.module.css";

type NavLinkProps = {
  href: string;
  label: string;
  icon: "dashboard" | "folder";
};

function NavLinkView({ href, label, icon, isActive }: NavLinkProps & { isActive: boolean }) {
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

function ActiveNavLink(props: NavLinkProps) {
  const pathname = usePathname();
  const isActive = pathname === props.href || pathname.startsWith(`${props.href}/`);
  return <NavLinkView {...props} isActive={isActive} />;
}

export function NavLink(props: NavLinkProps) {
  return (
    <Suspense fallback={<NavLinkView {...props} isActive={false} />}>
      <ActiveNavLink {...props} />
    </Suspense>
  );
}
