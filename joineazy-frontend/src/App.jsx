import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { isAuthenticated } from './utils/auth';
import ProtectedRoute from './utils/ProtectedRoute';

// Pages
import LoginPage from './pages/LoginPage';
import RegistrationPage from './pages/RegistrationPage';
import DashboardPage from './pages/DashboardPage';
import ProjectsPage from './pages/ProjectsPage';
import ProjectDetailsPage from './pages/ProjectDetailsPage';
import ManageGroupsPage from './pages/ManageGroupPage';
import SubmitProjectPage from './pages/SubmitProjectPage';
import SubmissionsPage from './pages/SubmissionsPage';
import SubmissionDetailsPage from './pages/SubmissionDetailsPage';
import GradeSubmissionPage from './pages/GradeSubmissionPage';
import ResultsPage from './pages/ResultsPage';

// Project Components for routing
import CreateProject from './components/Projects/CreateProject';
import EditProject from './components/Projects/EditProject';

function App() {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route 
          path="/login" 
          element={isAuthenticated() ? <Navigate to="/dashboard" /> : <LoginPage />} 
        />
        <Route 
          path="/register" 
          element={isAuthenticated() ? <Navigate to="/dashboard" /> : <RegistrationPage />} 
        />

        {/* Protected Routes - Both Roles */}
        <Route 
          path="/dashboard" 
          element={
            <ProtectedRoute>
              <DashboardPage />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/projects" 
          element={
            <ProtectedRoute>
              <ProjectsPage />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/projects/:id" 
          element={
            <ProtectedRoute>
              <ProjectDetailsPage />
            </ProtectedRoute>
          } 
        />

        {/* Protected Routes - Professor Only */}
        <Route 
          path="/projects/create" 
          element={
            <ProtectedRoute allowedRoles={['professor']}>
              <div className="min-h-screen bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                  <CreateProject />
                </div>
              </div>
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/projects/edit/:id" 
          element={
            <ProtectedRoute allowedRoles={['professor']}>
              <div className="min-h-screen bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                  <EditProject />
                </div>
              </div>
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/projects/:projectId/groups/:groupId/manage" 
          element={
            <ProtectedRoute allowedRoles={['professor']}>
              <ManageGroupsPage />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/submissions" 
          element={
            <ProtectedRoute allowedRoles={['professor']}>
              <SubmissionsPage />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/submissions/:id" 
          element={
            <ProtectedRoute>
              <SubmissionDetailsPage />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/submissions/:id/grade" 
          element={
            <ProtectedRoute allowedRoles={['professor']}>
              <GradeSubmissionPage />
            </ProtectedRoute>
          } 
        />

        {/* Protected Routes - Student Only */}
        <Route 
          path="/projects/:id/submit" 
          element={
            <ProtectedRoute allowedRoles={['student']}>
              <SubmitProjectPage />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/results" 
          element={
            <ProtectedRoute allowedRoles={['student']}>
              <ResultsPage />
            </ProtectedRoute>
          } 
        />

        {/* Default Route */}
        <Route 
          path="/" 
          element={<Navigate to={isAuthenticated() ? "/dashboard" : "/login"} />} 
        />

        {/* 404 Route */}
        <Route 
          path="*" 
          element={<Navigate to={isAuthenticated() ? "/dashboard" : "/login"} />} 
        />
      </Routes>
    </Router>
  );
}

export default App;