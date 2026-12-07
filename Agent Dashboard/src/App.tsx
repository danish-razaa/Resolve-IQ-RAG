import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import AppLayout from "./components/AppLayout";
import HomePage from "./pages/HomePage";
import ManagerDashboard from "./pages/ManagerDashboard";
import ComplaintsPage from "./pages/ComplaintsPage";
import ComplaintDetail from "./pages/ComplaintDetail";
import DuplicatesPage from "./pages/DuplicatesPage";
import ClusterDetail from "./pages/ClusterDetail";
import LoginPage from "./pages/LoginPage";
import NotFound from "./pages/NotFound";
import { getAuthSession, UserRole } from "./lib/auth";

const queryClient = new QueryClient();

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { isLoggedIn } = getAuthSession();
  if (!isLoggedIn) return <Navigate to="/login" replace />;
  return <>{children}</>;
};

const RoleRoute = ({
  allowedRoles,
  children,
}: {
  allowedRoles: UserRole[];
  children: React.ReactNode;
}) => {
  const { isLoggedIn, role } = getAuthSession();
  if (!isLoggedIn) return <Navigate to="/login" replace />;
  if (!allowedRoles.includes(role)) {
    return <Navigate to={role === "manager" ? "/manager" : "/"} replace />;
  }
  return <>{children}</>;
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route element={<ProtectedRoute><AppLayout /></ProtectedRoute>}>
            <Route
              path="/"
              element={
                <RoleRoute allowedRoles={["agent"]}>
                  <HomePage />
                </RoleRoute>
              }
            />
            <Route
              path="/manager"
              element={
                <RoleRoute allowedRoles={["manager"]}>
                  <ManagerDashboard />
                </RoleRoute>
              }
            />
            <Route path="/complaints" element={<ComplaintsPage />} />
            <Route path="/complaints/:id" element={<ComplaintDetail />} />
            <Route path="/duplicates" element={<DuplicatesPage />} />
            <Route path="/duplicates/:clusterId" element={<ClusterDetail />} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
