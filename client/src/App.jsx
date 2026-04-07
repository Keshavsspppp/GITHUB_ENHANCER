import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import AppShell from './components/layout/AppShell';
import LandingPage from './pages/LandingPage';
import DashboardPage from './pages/DashboardPage';
import ReposPage from './pages/ReposPage';
import ReadmePage from './pages/ReadmePage';
import CareerPage from './pages/CareerPage';
import RecruiterPage from './pages/RecruiterPage';
import AssistantPage from './pages/AssistantPage';
import AuthCallbackPage from './pages/AuthCallbackPage';
import NotFoundPage from './pages/NotFoundPage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/auth/github/callback" element={<AuthCallbackPage />} />
        <Route element={<AppShell />}>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/repositories" element={<ReposPage />} />
          <Route path="/readme" element={<ReadmePage />} />
          <Route path="/career" element={<CareerPage />} />
          <Route path="/recruiter" element={<RecruiterPage />} />
          <Route path="/assistant" element={<AssistantPage />} />
          <Route path="/app" element={<Navigate to="/dashboard" replace />} />
        </Route>
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}
