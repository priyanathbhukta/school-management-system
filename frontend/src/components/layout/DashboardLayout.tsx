import { ReactNode } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '@/store/authStore';
import {
    LayoutDashboard,
    Users,
    GraduationCap,
    ClipboardList,
    Bell,
    User,
    LogOut,
    Menu,
    X,
    BookOpen,
    FileText,
} from 'lucide-react';
import { useState } from 'react';
import './DashboardLayout.css';

interface DashboardLayoutProps {
    children: ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
    const navigate = useNavigate();
    const location = useLocation();
    const { user, logout, getUserRole } = useAuthStore();
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const userRole = getUserRole();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const getNavigationItems = () => {
        if (userRole === 'ADMIN') {
            return [
                { path: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
                { path: '/admin/students', label: 'Students', icon: GraduationCap },
                { path: '/admin/teachers', label: 'Teachers', icon: Users },
                { path: '/admin/notices', label: 'Notices', icon: Bell },
            ];
        } else if (userRole === 'TEACHER') {
            return [
                { path: '/teacher/dashboard', label: 'Dashboard', icon: LayoutDashboard },
                { path: '/teacher/profile', label: 'Profile', icon: User },
                { path: '/teacher/assignments', label: 'Assignments', icon: ClipboardList },
            ];
        } else if (userRole === 'STUDENT') {
            return [
                { path: '/student/dashboard', label: 'Dashboard', icon: LayoutDashboard },
                { path: '/student/profile', label: 'Profile', icon: User },
                { path: '/student/assignments', label: 'Assignments', icon: BookOpen },
                { path: '/student/submissions', label: 'My Submissions', icon: FileText },
                { path: '/student/notices', label: 'Notices', icon: Bell },
            ];
        }
        return [];
    };

    const navItems = getNavigationItems();

    return (
        <div className="dashboard-container">
            {/* Sidebar */}
            <aside className={`sidebar ${isSidebarOpen ? 'sidebar-open' : ''}`}>
                <div className="sidebar-header">
                    <h2 className="sidebar-title">
                        <GraduationCap size={28} />
                        SMS
                    </h2>
                    <button
                        className="sidebar-toggle"
                        onClick={() => setIsSidebarOpen(false)}
                    >
                        <X size={24} />
                    </button>
                </div>

                <nav className="sidebar-nav">
                    {navItems.map((item) => {
                        const Icon = item.icon;
                        const isActive = location.pathname === item.path;
                        return (
                            <Link
                                key={item.path}
                                to={item.path}
                                className={`nav-item ${isActive ? 'nav-item-active' : ''}`}
                                onClick={() => setIsSidebarOpen(false)}
                            >
                                <Icon size={20} />
                                <span>{item.label}</span>
                            </Link>
                        );
                    })}
                </nav>

                <div className="sidebar-footer">
                    <div className="user-info">
                        <div className="user-avatar">
                            {user?.firstName?.charAt(0)}{user?.lastName?.charAt(0)}
                        </div>
                        <div className="user-details">
                            <div className="user-name">
                                {user?.firstName} {user?.lastName}
                            </div>
                            <div className="user-role">{userRole}</div>
                        </div>
                    </div>
                    <button className="btn btn-secondary btn-sm" onClick={handleLogout}>
                        <LogOut size={16} />
                        Logout
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <div className="main-content">
                {/* Header */}
                <header className="dashboard-header">
                    <button
                        className="mobile-menu-btn"
                        onClick={() => setIsSidebarOpen(true)}
                    >
                        <Menu size={24} />
                    </button>
                    <div className="header-title">
                        <h1>School Management System</h1>
                    </div>
                    <div className="header-actions">
                        <div className="user-badge">
                            <User size={18} />
                            <span>{user?.firstName}</span>
                        </div>
                    </div>
                </header>

                {/* Page Content */}
                <main className="page-content">{children}</main>
            </div>

            {/* Mobile Sidebar Overlay */}
            {isSidebarOpen && (
                <div
                    className="sidebar-overlay"
                    onClick={() => setIsSidebarOpen(false)}
                />
            )}
        </div>
    );
}
