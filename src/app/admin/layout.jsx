// file: app/admin/layout.jsx
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export default function AdminLayout({ children }) {
  const cookieStore = cookies();
  const auth = cookieStore.get("admin_auth");

  // اگر لاگین نشده، به صفحه login ریدایرکت شود
  if (!auth) redirect("/admin/login");

  return <>{children}</>;
}
