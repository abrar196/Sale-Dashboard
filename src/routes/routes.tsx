import { lazy, Suspense } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import DashboardLayout from "../layouts/DahboardLayout";
import Loading from "../components/loading";
import ProtectedRoute from "./protectedRoute";

const Login = lazy(() => import("../pages/login"))
const Dashboard = lazy(() => import("../pages/dashboard"));
const Customers = lazy(() => import("../pages/customers"));
const Leads = lazy(() => import("../pages/leads"));
const Bookings = lazy(() => import("../pages/bookings"));
const Reports = lazy(() => import("../pages/Reports"));
const Settings = lazy(() => import("../pages/settings"));
const NotFound = lazy(() => import("../pages/notFound"));

export default function AppRoutes() {
  return (
    <Suspense fallback={<Loading />}>
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/login" element={<Login />} />
        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<DashboardLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="customers" element={<Customers />} />
            <Route path="leads" element={<Leads />} />
            <Route path="bookings" element={<Bookings />} />
            <Route path="reports" element={<Reports />} />
            <Route path="settings" element={<Settings />} />
          </Route>
        </Route>
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  );
}