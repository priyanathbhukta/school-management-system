import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useAuthStore } from './store/authStore';
import ProtectedRoute from './components/auth/ProtectedRoute';

// Auth Pages
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';

// Admin Pages
import AdminDashboard from './pages/admin/AdminDashboard';
import Students from './pages/admin/Students';
import Teachers from './pages/admin/Teachers';
import Notices from './pages/admin/Notices';

// Teacher Pages
import TeacherDashboard from './pages/teacher/TeacherDashboard';
import TeacherProfile from './pages/teacher/Profile';
import TeacherAssignments from './pages/teacher/Assignments';

// Student Pages
import StudentDashboard from './pages/student/StudentDashboard';
import StudentAssignments from './pages/student/Assignments';
import StudentSubmissions from './pages/student/Submissions';
import StudentNotices from './pages/student/Notices';

import './index.css';

const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            refetchOnWindowFocus: false,
            retry: 1,
        },
    },
});

function App() {
    const { isAuthenticated, getUserRole } = useAuthStore();

    const getDefaultRoute = () => {
        if (!isAuthenticated) return '/login';
        const role = getUserRole();
        if (role === 'ADMIN') return '/admin/dashboard';
        if (role === 'TEACHER') return '/teacher/dashboard';
        if (role === 'STUDENT') return '/student/dashboard';
        return '/login';
    };

    return (
        <QueryClientProvider client={queryClient}>
            <BrowserRouter>
                <Routes>
                    {/* Public Routes */}
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />

                    {/* Admin Routes */}
                    <Route
                        path="/admin/dashboard"
                        element={
                            <ProtectedRoute allowedRoles={['ADMIN']}>
                                <AdminDashboard />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/admin/students"
                        element={
                            <ProtectedRoute allowedRoles={['ADMIN']}>
                                <Students />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/admin/teachers"
                        element={
                            <ProtectedRoute allowedRoles={['ADMIN']}>
                                <Teachers />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/admin/notices"
                        element={
                            <ProtectedRoute allowedRoles={['ADMIN']}>
                                <Notices />
                            </ProtectedRoute>
                        }
                    />

                    {/* Teacher Routes */}
                    <Route
                        path="/teacher/dashboard"
                        element={
                            <ProtectedRoute allowedRoles={['TEACHER']}>
                                <TeacherDashboard />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/teacher/profile"
                        element={
                            <ProtectedRoute allowedRoles={['TEACHER']}>
                                <TeacherProfile />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/teacher/assignments"
                        element={
                            <ProtectedRoute allowedRoles={['TEACHER']}>
                                <TeacherAssignments />
                            </ProtectedRoute>
                        }
                    />

                    {/* Student Routes */}
                    <Route
                        path="/student/dashboard"
                        element={
                            <ProtectedRoute allowedRoles={['STUDENT']}>
                                <StudentDashboard />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/student/assignments"
                        element={
                            <ProtectedRoute allowedRoles={['STUDENT']}>
                                <StudentAssignments />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/student/submissions"
                        element={
                            <ProtectedRoute allowedRoles={['STUDENT']}>
                                <StudentSubmissions />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/student/notices"
                        element={
                            <ProtectedRoute allowedRoles={['STUDENT']}>
                                <StudentNotices />
                            </ProtectedRoute>
                        }
                    />

                    {/* Default Route */}
                    <Route path="/" element={<Navigate to={getDefaultRoute()} replace />} />

                    {/* 404 Not Found */}
                    <Route path="*" element={<NotFound />} />
                </Routes>
            </BrowserRouter>
        </QueryClientProvider>
    );
}

function NotFound() {
    return (
        <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: '100vh',
            gap: '1rem',
        }}>
            <h1 style={{ fontSize: '4rem', margin: 0 }}>404</h1>
            <p style={{ color: 'var(--color-text-secondary)' }}>Page not found</p>
            <a href="/" className="btn btn-primary">Go Home</a>
        </div>
    );
}

ReactDOM.createRoot(document.getElementById('root')!).render(
    <React.StrictMode>
        <App />
    </React.StrictMode>
);
