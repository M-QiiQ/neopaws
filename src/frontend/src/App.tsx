import { LoadingSpinner } from "@/components/LoadingSpinner";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import {
  Navigate,
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import { type ReactNode, Suspense, lazy } from "react";

const LoginPage = lazy(() => import("@/pages/LoginPage"));
const DashboardPage = lazy(() => import("@/pages/DashboardPage"));
const PetsPage = lazy(() => import("@/pages/PetsPage"));
const InventoryPage = lazy(() => import("@/pages/InventoryPage"));
const GamesPage = lazy(() => import("@/pages/GamesPage"));

function PageLoader() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <LoadingSpinner size="lg" text="Loading..." />
    </div>
  );
}

function ProtectedRoute({ children }: { children: ReactNode }) {
  const { isAuthenticated, isInitializing } = useInternetIdentity();
  if (isInitializing) return <PageLoader />;
  if (!isAuthenticated) return <Navigate to="/" />;
  return <>{children}</>;
}

const rootRoute = createRootRoute({
  component: () => <Outlet />,
});

const loginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <LoginPage />
    </Suspense>
  ),
});

const dashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/dashboard",
  component: () => (
    <ProtectedRoute>
      <Suspense fallback={<PageLoader />}>
        <DashboardPage />
      </Suspense>
    </ProtectedRoute>
  ),
});

const petsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/pets",
  component: () => (
    <ProtectedRoute>
      <Suspense fallback={<PageLoader />}>
        <PetsPage />
      </Suspense>
    </ProtectedRoute>
  ),
});

const inventoryRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/inventory",
  component: () => (
    <ProtectedRoute>
      <Suspense fallback={<PageLoader />}>
        <InventoryPage />
      </Suspense>
    </ProtectedRoute>
  ),
});

const gamesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/games",
  component: () => (
    <ProtectedRoute>
      <Suspense fallback={<PageLoader />}>
        <GamesPage />
      </Suspense>
    </ProtectedRoute>
  ),
});

const routeTree = rootRoute.addChildren([
  loginRoute,
  dashboardRoute,
  petsRoute,
  inventoryRoute,
  gamesRoute,
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
