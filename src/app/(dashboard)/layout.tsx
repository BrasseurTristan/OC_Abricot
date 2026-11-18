import { Header } from "@/components/layout/Header";

export default function DashboardLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <Header userInitials="AD" />
      {children}
    </>
  );
}
