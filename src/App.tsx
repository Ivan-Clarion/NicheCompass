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
import GeneratingReportPage from "./pages/GeneratingReportPage";
import ReportDetailsPage from "./pages/ReportDetailsPage";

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
            path="/competitor-comparison/:reportId" 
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
            path="/similar-businesses/:reportId" 
            element={
              <PrivateRoute>
                <SimilarBusinessesPage />
              </PrivateRoute>
            }
          />
          <Route 
            path="/generating-report" 
            element={
              <PrivateRoute>
                <GeneratingReportPage />
              </PrivateRoute>
            }
          />
          <Route 
            path="/report/:reportId" 
            element={
              <PrivateRoute>
                <ReportDetailsPage />
              </PrivateRoute>
            }
          />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
