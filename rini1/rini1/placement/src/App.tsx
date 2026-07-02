import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import { ThemeProvider } from "next-themes";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider } from "@/contexts/AuthContext";
import { DataProvider } from "@/contexts/DataContext";
import ProtectedRoute from "@/components/ProtectedRoute";
import DashboardLayout from "@/components/DashboardLayout";
import LoginPage from "@/pages/LoginPage";
import AdminDashboard from "@/pages/admin/AdminDashboard";
import StudentManagement from "@/pages/admin/StudentManagement";
import AdvancedAnalytics from "@/pages/admin/AdvancedAnalytics";
import StudentInterests from "@/pages/admin/StudentInterests";
import StudentProfile from "@/pages/student/StudentProfile";
import CompanyDashboard from "@/pages/student/CompanyDashboard";
import StudentProgress from "@/pages/student/StudentProgress";
import NotFound from "./pages/NotFound.tsx";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <TooltipProvider>
        <AuthProvider>
          <DataProvider>
            <Toaster />
            <Sonner />
            <BrowserRouter
              future={{
                v7_startTransition: true,
                v7_relativeSplatPath: true,
              }}
            >
              <Routes>
                <Route path="/" element={<Navigate to="/login" replace />} />
                <Route path="/login" element={<LoginPage />} />

                <Route path="/admin" element={<ProtectedRoute requiredRole="admin"><DashboardLayout /></ProtectedRoute>}>
                  <Route index element={<AdminDashboard />} />
                  <Route path="students" element={<StudentManagement />} />
                  <Route path="analytics" element={<AdvancedAnalytics />} />
                  <Route path="interests" element={<StudentInterests />} />
                </Route>

                <Route path="/student" element={<ProtectedRoute requiredRole="student"><DashboardLayout /></ProtectedRoute>}>
                  <Route index element={<StudentProfile />} />
                  <Route path="companies" element={<CompanyDashboard />} />
                  <Route path="progress" element={<StudentProgress />} />
                </Route>

                <Route path="*" element={<NotFound />} />
              </Routes>
            </BrowserRouter>
          </DataProvider>
        </AuthProvider>
      </TooltipProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
