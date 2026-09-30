import { Navigate } from 'react-router-dom';
import { useAuthStore } from '@/store/authStore';

interface ProtectedRouteProps {
    children: React.ReactNode;
    allowedRoles?: string[];
}

export default function ProtectedRoute({ children, allowedRoles }: ProtectedRouteProps) {
    const { isAuthenticated, getUserRole } = useAuthStore();
    const userRole = getUserRole();

    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    if (allowedRoles && userRole && !allowedRoles.includes(userRole)) {
        // Redirect to appropriate dashboard based on role
        if (userRole === 'ADMIN') {
            return <Navigate to="/admin/dashboard" replace />;
        } else if (userRole === 'TEACHER') {
            return <Navigate to="/teacher/dashboard" replace />;
        } else if (userRole === 'STUDENT') {
            return <Navigate to="/student/dashboard" replace />;
        }
        return <Navigate to="/" replace />;
    }

    return <>{children}</>;
}
