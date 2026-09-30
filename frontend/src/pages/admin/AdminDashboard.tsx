import DashboardLayout from '@/components/layout/DashboardLayout';
import { useQuery } from '@tanstack/react-query';
import { adminApi } from '@/api/endpoints';
import { Users, GraduationCap, Bell } from 'lucide-react';

export default function AdminDashboard() {
    const { data: students } = useQuery({
        queryKey: ['admin-students', 0],
        queryFn: () => adminApi.getAllStudents(0, 5),
    });

    const { data: teachers } = useQuery({
        queryKey: ['admin-teachers', 0],
        queryFn: () => adminApi.getAllTeachers(0, 5),
    });

    const { data: notices } = useQuery({
        queryKey: ['admin-notices', 0],
        queryFn: () => adminApi.getAllNotices(0, 5),
    });

    return (
        <DashboardLayout>
            <div className="animate-fade-in">
                <h1>Admin Dashboard</h1>
                <p className="text-secondary mb-xl">Welcome to the admin panel</p>

                {/* Stats Cards */}
                <div className="stats-grid">
                    <div className="stat-card card card-glass">
                        <div className="stat-icon" style={{ background: 'var(--gradient-primary)' }}>
                            <GraduationCap size={24} />
                        </div>
                        <div className="stat-content">
                            <div className="stat-label">Total Students</div>
                            <div className="stat-value">{students?.totalElements || 0}</div>
                        </div>
                    </div>

                    <div className="stat-card card card-glass">
                        <div className="stat-icon" style={{ background: 'var(--gradient-secondary)' }}>
                            <Users size={24} />
                        </div>
                        <div className="stat-content">
                            <div className="stat-label">Total Teachers</div>
                            <div className="stat-value">{teachers?.totalElements || 0}</div>
                        </div>
                    </div>

                    <div className="stat-card card card-glass">
                        <div className="stat-icon" style={{ background: 'linear-gradient(135deg, var(--color-accent) 0%, var(--color-secondary) 100%)' }}>
                            <Bell size={24} />
                        </div>
                        <div className="stat-content">
                            <div className="stat-label">Active Notices</div>
                            <div className="stat-value">{notices?.totalElements || 0}</div>
                        </div>
                    </div>
                </div>

                {/* Quick Actions */}
                <div className="mt-xl">
                    <h2>Quick Actions</h2>
                    <div className="quick-actions-grid">
                        <a href="/admin/students" className="quick-action-card card card-glass">
                            <GraduationCap size={32} />
                            <h3>Manage Students</h3>
                            <p>Add, edit, or remove student records</p>
                        </a>
                        <a href="/admin/teachers" className="quick-action-card card card-glass">
                            <Users size={32} />
                            <h3>Manage Teachers</h3>
                            <p>Add, edit, or remove teacher profiles</p>
                        </a>
                        <a href="/admin/notices" className="quick-action-card card card-glass">
                            <Bell size={32} />
                            <h3>Post Notices</h3>
                            <p>Create and manage announcements</p>
                        </a>
                    </div>
                </div>
            </div>

            <style>{`
        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: var(--space-lg);
          margin-bottom: var(--space-xl);
        }

        .stat-card {
          display: flex;
          align-items: center;
          gap: var(--space-lg);
          padding: var(--space-xl);
        }

        .stat-icon {
          width: 60px;
          height: 60px;
          border-radius: var(--radius-lg);
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
        }

        .stat-content {
          flex: 1;
        }

        .stat-label {
          font-size: var(--font-size-sm);
          color: var(--color-text-muted);
          margin-bottom: var(--space-xs);
        }

        .stat-value {
          font-size: var(--font-size-3xl);
          font-weight: var(--font-weight-bold);
          color: var(--color-text-primary);
        }

        .quick-actions-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: var(--space-lg);
          margin-top: var(--space-lg);
        }

        .quick-action-card {
          padding: var(--space-xl);
          text-align: center;
          transition: all var(--transition-base);
          color: var(--color-text-primary);
        }

        .quick-action-card svg {
          margin: 0 auto var(--space-md);
          color: var(--color-primary);
        }

        .quick-action-card h3 {
          margin-bottom: var(--space-sm);
        }

        .quick-action-card p {
          font-size: var(--font-size-sm);
          margin: 0;
        }

        .quick-action-card:hover {
          transform: translateY(-4px);
        }
      `}</style>
        </DashboardLayout>
    );
}
