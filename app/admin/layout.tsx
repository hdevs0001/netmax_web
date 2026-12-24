import type { Metadata } from "next";
import "./admin.css";
import { AdminShell } from "@/components/admin/AdminShell";
import { ThemeProvider } from "@/components/admin/ThemeProvider";
import { requireAdminPage } from "@/lib/server/auth";

export const metadata: Metadata = { robots: { index: false, follow: false } };

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  await requireAdminPage();
  return (
    <ThemeProvider defaultTheme="light">
      <AdminShell>{children}</AdminShell>
    </ThemeProvider>
  );
}
