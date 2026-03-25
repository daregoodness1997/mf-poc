import { lazy, Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from '../components/Layout/Layout';
import HomePage from '../pages/HomePage';
import { useAuth } from '../context/AuthContext';
import LoadingSpinner from '../components/LoadingSpinner';

/* ── React remotes — safe to use with React.lazy() ─────────────────────── */
const LoginPage      = lazy(() => import('auth/LoginPage'));
const RegisterPage   = lazy(() => import('auth/RegisterPage'));
const ComponentsDemo = lazy(() => import('components/ComponentsDemo'));
const SalesDashboard = lazy(() => import('sales/SalesDashboard'));

/* ── Cross-framework pages (Vue / Angular — MUST use MountWrapper) ───────── */
// These pages use MountWrapper + the remote's mount() helper.
// Do NOT use React.lazy() directly on Vue/Angular components.
const DashboardPage     = lazy(() => import('../pages/DashboardPage'));
const ChartsPage        = lazy(() => import('../pages/ChartsPage'));
const VueComponentsPage = lazy(() => import('../pages/VueComponentsPage'));
const NgComponentsPage  = lazy(() => import('../pages/NgComponentsPage'));

/* ── Auth guard ─────────────────────────────────────────────────────────── */
function RequireAuth({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? <>{children}</> : <Navigate to="/login" replace />;
}

export default function AppRouter() {
  return (
    <Suspense fallback={<LoadingSpinner />}>
      <Routes>
        {/* Public routes */}
        <Route path="/login"    element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        {/* Protected routes inside Layout */}
        <Route element={<RequireAuth><Layout /></RequireAuth>}>
          <Route index                   element={<HomePage />} />
          <Route path="/dashboard"       element={<DashboardPage />} />
          <Route path="/sales"           element={<SalesDashboard />} />
          <Route path="/components"      element={<ComponentsDemo />} />
          <Route path="/charts"          element={<ChartsPage />} />
          <Route path="/vue-components"  element={<VueComponentsPage />} />
          <Route path="/ng-components"   element={<NgComponentsPage />} />
        </Route>

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Suspense>
  );
}
