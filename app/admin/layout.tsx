import "./admin.css";
import { AdminShell } from "@/components/admin/AdminShell";
import { ThemeProvider } from "@/components/admin/ThemeProvider";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ThemeProvider defaultTheme="light">
      <AdminShell>{children}</AdminShell>
    </ThemeProvider>
  );
}
