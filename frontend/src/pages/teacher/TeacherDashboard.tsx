import DashboardLayout from '@/components/layout/DashboardLayout';
import { useQuery } from '@tanstack/react-query';
import { teacherApi } from '@/api/endpoints';
import { ClipboardList, FileCheck, Users } from 'lucide-react';

export default function TeacherDashboard() {
    const { data: assignments } = useQuery({
        queryKey: ['teacher-assignments', 0],
        queryFn: () => teacherApi.getMyAssignments(0, 5),
    });

    return (
        <DashboardLayout>
            <div className="animate-fade-in">
                <h1>Teacher Dashboard</h1>
                <p className="text-secondary mb-xl">Welcome back! Manage your classes and assignments</p>

                {/* Stats */}
                <div className="stats-grid">
                    <div className="stat-card card card-glass">
                        <div className="stat-icon" style={{ background: 'var(--gradient-primary)' }}>
                            <ClipboardList size={24} />
                        </div>
                        <div className="stat-content">
                            <div className="stat-label">Total Assignments</div>
                            <div className="stat-value">{assignments?.totalElements || 0}</div>
                        </div>
                    </div>

                    <div className="stat-card card card-glass">
                        <div className="stat-icon" style={{ background: 'var(--gradient-secondary)' }}>
                            <FileCheck size={24} />
                        </div>
                        <div className="stat-content">
                            <div className="stat-label">Active</div>
                            <div className="stat-value">{assignments?.content?.length || 0}</div>
                        </div>
                    </div>
                </div>

                {/* Quick Actions */}
                <div className="mt-xl">
                    <h2>Quick Actions</h2>
                    <div className="quick-actions-grid">
                        <a href="/teacher/profile" className="quick-action-card card card-glass">
                            <Users size={32} />
                            <h3>My Profile</h3>
                            <p>View and update your profile</p>
                        </a>
                        <a href="/teacher/assignments" className="quick-action-card card card-glass">
                            <ClipboardList size={32} />
                            <h3>Manage Assignments</h3>
                            <p>Create and manage assignments</p>
                        </a>
                    </div>
                </div>

                {/* Recent Assignments */}
                <div className="mt-xl">
                    <h2>Recent Assignments</h2>
                    <div className="assignments-list mt-lg">
                        {assignments?.content?.slice(0, 3).map((assignment) => (
                            <div key={assignment.id} className="assignment-item card card-glass">
                                <div>
                                    <h3>{assignment.title}</h3>
                                    <p className="text-secondary">{assignment.className}</p>
                                </div>
                                <a
                                    href={`/teacher/assignments/${assignment.id}/submissions`}
                                    className="btn btn-secondary btn-sm"
                                >
                                    View Submissions
                                </a>
                            </div>
                        ))}
                        {!assignments?.content?.length && (
                            <div className="empty-state">
                                <ClipboardList size={48} />
                                <p>No assignments created yet</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <style>{`
        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: var(--space-lg);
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
        }

        .stat-value {
          font-size: var(--font-size-3xl);
          font-weight: var(--font-weight-bold);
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
          color: var(--color-text-primary);
        }

        .quick-action-card svg {
          margin: 0 auto var(--space-md);
          color: var(--color-primary);
        }

        .quick-action-card:hover {
          transform: translateY(-4px);
        }

        .assignments-list {
          display: flex;
          flex-direction: column;
          gap: var(--space-md);
        }

        .assignment-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: var(--space-lg);
        }

        .assignment-item h3 {
          margin-bottom: var(--space-xs);
        }

        .empty-state {
          text-align: center;
          padding: var(--space-2xl);
          color: var(--color-text-muted);
        }

        .empty-state svg {
          margin: 0 auto var(--space-md);
          opacity: 0.3;
        }
      `}</style>
        </DashboardLayout>
    );
}
