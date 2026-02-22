import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import { useAuth } from "./context/AuthContext";
import type { JSX } from "react";
import TransactionList from "./components/TransactionList";
import Layout from "./components/Layout";
import NewTransaction from "./pages/NewTransaction";

import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminUsers from "./pages/admin/AdminUsers";
import AdminLayout from "./components/AdminLayout";
import AdminUserDetails from "./pages/admin/AdminUserDetails";





// import Reports from "./pages/Reports";
/* ============================= */
/*      USER PROTECTED ROUTE     */
/* ============================= */

function UserRoute({ children }: { children: JSX.Element }) {
  const { user } = useAuth();

  if (!user || user.role !== "user") {
    return <Navigate to="/login" replace />;
  }

  return children;
}

/* ============================= */
/*      ADMIN PROTECTED ROUTE    */
/* ============================= */

function AdminRoute({ children }: { children: JSX.Element }) {
  const { user } = useAuth();

  if (!user || user.role !== "admin") {
    return <Navigate to="/login" replace />;
  }

  return children;
}

/* ============================= */
/*            APP                */
/* ============================= */

export default function App() {
  const { user } = useAuth();

  return (
    <BrowserRouter>
      <Routes>

        {/* ✅ Default Route (Role Based Redirect) */}
        <Route
          path="/"
          element={
            !user ? (
              <Navigate to="/login" />
            ) : user.role === "admin" ? (
              <Navigate to="/admin/dashboard" />
            ) : (
              <Navigate to="/dashboard" />
            )
          }
        />

        {/* ============================= */}
        {/*        PUBLIC ROUTES          */}
        {/* ============================= */}

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* ============================= */}
        {/*        USER ROUTES            */}
        {/* ============================= */}

        <Route
          path="/dashboard"
          element={
            <UserRoute>
              <Layout>
                <Dashboard />
              </Layout>
            </UserRoute>
          }
        />

        <Route
          path="/transactions"
          element={
            <UserRoute>
              <Layout>
                <TransactionList />
              </Layout>
            </UserRoute>
          }
        />

        <Route
          path="/newTransaction"
          element={
            <UserRoute>
              <Layout>
                <NewTransaction />
              </Layout>
            </UserRoute>
          }
        />

        {/* ============================= */}
        {/*        ADMIN ROUTES           */}
        {/* ============================= */}

        <Route
          path="/admin/dashboard"
          element={
            <AdminRoute>
              <AdminLayout>
                <AdminDashboard />
              </AdminLayout>
            </AdminRoute>
          }
        />

        <Route
          path="/admin/users"
          element={
            <AdminRoute>
              <AdminLayout>
                <AdminUsers />
              </AdminLayout>
            </AdminRoute>
          }
        />
        <Route
        path="/admin/users/:userId"
        element={
          <AdminRoute>
            <AdminLayout>
              <AdminUserDetails />
            </AdminLayout>
          </AdminRoute>
        }
      />




      </Routes>
    </BrowserRouter>
  );
}
