import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import ResetPasswordPage from "./pages/ResetPasswordPage";
import DashboardPage from "./pages/DashboardPage";
import PrivateRoute from "./components/PrivateRoute";
import SettingsPage from "./pages/SettingsPage";
import SavedReportsPage from "./pages/SavedReportsPage";
import CompetitorComparisonPage from "./pages/CompetitorComparisonPage";
import CompetitorAnalysisPage from "./pages/CompetitorAnalysisPage";
import SimilarBusinessesPage from "./pages/SimilarBusinessesPage";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/reset-password" element={<ResetPasswordPage />} />
          <Route 
            path="/dashboard" 
            element={
              <PrivateRoute>
                <DashboardPage />
              </PrivateRoute>
            }
          />
          <Route 
            path="/settings" 
            element={
              <PrivateRoute>
                <SettingsPage />
              </PrivateRoute>
            }
          />
          <Route 
            path="/saved-reports" 
            element={
              <PrivateRoute>
                <SavedReportsPage />
              </PrivateRoute>
            }
          />
          <Route 
            path="/competitor-comparison" 
            element={
              <PrivateRoute>
                <CompetitorComparisonPage />
              </PrivateRoute>
            }
          />
          <Route 
            path="/competitor-analysis" 
            element={
              <PrivateRoute>
                <CompetitorAnalysisPage />
              </PrivateRoute>
            }
          />
          <Route 
            path="/similar-businesses" 
            element={
              <PrivateRoute>
                <SimilarBusinessesPage />
              </PrivateRoute>
            }
          />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
