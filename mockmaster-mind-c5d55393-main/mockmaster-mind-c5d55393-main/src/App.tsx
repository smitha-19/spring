import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useAuth } from "@/hooks/useAuth";
import { AppSidebar } from "@/components/AppSidebar";
import { MobileNav } from "@/components/MobileNav";
import AuthPage from "@/pages/AuthPage";
import DashboardPage from "@/pages/DashboardPage";
import InterviewPage from "@/pages/InterviewPage";
import FeedbackPage from "@/pages/FeedbackPage";
import HistoryPage from "@/pages/HistoryPage";
import ProfilePage from "@/pages/ProfilePage";

const queryClient = new QueryClient();

function AuthenticatedApp() {
  const { user, logout } = useAuth();
  if (!user) return null;

  return (
    <div className="flex min-h-screen">
      <AppSidebar userName={user.name} onLogout={logout} />
      <main className="flex-1 pb-16 md:pb-0">
        <Routes>
          <Route path="/dashboard" element={<DashboardPage userId={user.id} />} />
          <Route path="/interview" element={<InterviewPage userId={user.id} />} />
          <Route path="/feedback/:sessionId" element={<FeedbackPage />} />
          <Route path="/history" element={<HistoryPage userId={user.id} />} />
          <Route path="/profile" element={<ProfilePage user={user} onLogout={logout} />} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </main>
      <MobileNav />
    </div>
  );
}

function AppRoutes() {
  const { user, loading, login, register, logout } = useAuth();

  if (loading) return null;

  if (!user) {
    return (
      <Routes>
        <Route path="*" element={<AuthPage onLogin={login} onRegister={register} />} />
      </Routes>
    );
  }

  return <AuthenticatedApp />;
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Sonner />
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
