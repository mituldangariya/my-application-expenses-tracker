import AdminSidebar from "./AdminSidebar";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="layout">
      <AdminSidebar />
      <div className="content">
        {children}
      </div>
    </div>
  );
}
