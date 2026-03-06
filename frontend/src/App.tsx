import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import LoginPage from './pages/LoginPage'
import HRDashboard from './pages/HRDashboard'
import EmployeeDashboard from './pages/EmployeeDashboard'
import ExecutiveDashboardPage from './pages/ExecutiveDashboardPage'
import CoursesPage from './pages/CoursesPage'
import TestsPage from './pages/TestsPage'
import TestDetailPage from './pages/TestDetailPage'
import MonitoringPage from './pages/MonitoringPage'
import AnnouncementsPage from './pages/AnnouncementsPage'
import AppLayout from './components/layout/AppLayout'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />

        <Route
          path="/"
          element={
            <AppLayout>
              <EmployeeDashboard />
            </AppLayout>
          }
        />

        <Route
          path="/executive"
          element={
            <AppLayout>
              <ExecutiveDashboardPage />
            </AppLayout>
          }
        />

        <Route
          path="/hr"
          element={
            <AppLayout>
              <HRDashboard />
            </AppLayout>
          }
        />

        <Route
          path="/courses"
          element={
            <AppLayout>
              <CoursesPage />
            </AppLayout>
          }
        />

        <Route
          path="/tests"
          element={
            <AppLayout>
              <TestsPage />
            </AppLayout>
          }
        />

        <Route
          path="/tests/:id"
          element={
            <AppLayout>
              <TestDetailPage />
            </AppLayout>
          }
        />

        <Route
          path="/monitoring"
          element={
            <AppLayout>
              <MonitoringPage />
            </AppLayout>
          }
        />

        <Route
          path="/announcements"
          element={
            <AppLayout>
              <AnnouncementsPage />
            </AppLayout>
          }
        />

        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
