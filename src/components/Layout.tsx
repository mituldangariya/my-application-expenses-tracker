import Sidebar from "./Sidebar";
import "./Layout.css";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="layout">
      <Sidebar />

      <div className="content">
        {children}
      </div>
    </div>
  );
}
