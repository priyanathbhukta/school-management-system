import DashboardLayout from '@/components/layout/DashboardLayout';
import { useQuery } from '@tanstack/react-query';
import { studentApi } from '@/api/endpoints';
import { BookOpen, FileCheck, Bell, Calendar } from 'lucide-react';
import { format } from 'date-fns';

export default function StudentDashboard() {
    const { data: assignments } = useQuery({
        queryKey: ['student-assignments', 0],
        queryFn: () => studentApi.getAssignments(0, 5),
    });

    const { data: submissions } = useQuery({
        queryKey: ['student-submissions', 0],
        queryFn: () => studentApi.getMySubmissions(0, 5),
    });

    const { data: notices } = useQuery({
        queryKey: ['student-notices', 0],
        queryFn: () => studentApi.getNotices(0, 3),
    });

    const upcomingAssignments = assignments?.content?.filter(
        (a) => a.dueDate && new Date(a.dueDate) > new Date()
    ) || [];

    const gradedSubmissions = submissions?.content?.filter(
        (s) => s.grade !== null
    ) || [];

    return (
        <DashboardLayout>
            <div className="animate-fade-in">
                <h1>Student Dashboard</h1>
                <p className="text-secondary mb-xl">Welcome back! Here's your overview</p>

                {/* Stats */}
                <div className="stats-grid">
                    <div className="stat-card card card-glass">
                        <div className="stat-icon" style={{ background: 'var(--gradient-primary)' }}>
                            <BookOpen size={24} />
                        </div>
                        <div className="stat-content">
                            <div className="stat-label">Upcoming Assignments</div>
                            <div className="stat-value">{upcomingAssignments.length}</div>
                        </div>
                    </div>

                    <div className="stat-card card card-glass">
                        <div className="stat-icon" style={{ background: 'var(--gradient-secondary)' }}>
                            <FileCheck size={24} />
                        </div>
                        <div className="stat-content">
                            <div className="stat-label">Graded Submissions</div>
                            <div className="stat-value">{gradedSubmissions.length}</div>
                        </div>
                    </div>
                </div>

                {/* Upcoming Assignments */}
                <div className="mt-xl">
                    <div className="flex justify-between items-center mb-lg">
                        <h2>Upcoming Assignments</h2>
                        <a href="/student/assignments" className="btn btn-secondary btn-sm">
                            View All
                        </a>
                    </div>
                    <div className="assignments-list">
                        {upcomingAssignments.slice(0, 3).map((assignment) => (
                            <div key={assignment.id} className="assignment-item card card-glass">
                                <div>
                                    <h3>{assignment.title}</h3>
                                    <p className="text-secondary">{assignment.className}</p>
                                </div>
                                <div className="assignment-meta">
                                    {assignment.dueDate && (
                                        <div className="due-date">
                                            <Calendar size={16} />
                                            Due: {format(new Date(assignment.dueDate), 'MMM dd, yyyy')}
                                        </div>
                                    )}
                                    <a
                                        href={`/student/assignments/${assignment.id}`}
                                        className="btn btn-primary btn-sm"
                                    >
                                        View
                                    </a>
                                </div>
                            </div>
                        ))}
                        {upcomingAssignments.length === 0 && (
                            <div className="empty-state">
                                <BookOpen size={48} />
                                <p>No upcoming assignments</p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Recent Notices */}
                <div className="mt-xl">
                    <div className="flex justify-between items-center mb-lg">
                        <h2>Recent Notices</h2>
                        <a href="/student/notices" className="btn btn-secondary btn-sm">
                            View All
                        </a>
                    </div>
                    <div className="notices-list">
                        {notices?.content?.map((notice) => (
                            <div key={notice.id} className="notice-item card card-glass">
                                <Bell size={20} className="notice-icon" />
                                <div className="notice-content">
                                    <h4>{notice.title}</h4>
                                    <p className="text-secondary text-sm"  >{notice.body.substring(0, 100)}...</p>
                                    <span className="text-muted text-sm">
                                        {format(new Date(notice.publishDate), 'MMM dd, yyyy')}
                                    </span>
                                </div>
                            </div>
                        ))}
                        {!notices?.content?.length && (
                            <div className="empty-state">
                                <Bell size={48} />
                                <p>No notices available</p>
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

        .assignments-list, .notices-list {
          display: flex;
          flex-direction: column;
          gap: var(--space-md);
        }

        .assignment-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: var(--space-lg);
          gap: var(--space-lg);
        }

        .assignment-item h3 {
          margin-bottom: var(--space-xs);
        }

        .assignment-meta {
          display: flex;
          align-items: center;
          gap: var(--space-md);
        }

        .due-date {
          display: flex;
          align-items: center;
          gap: var(--space-xs);
          color: var(--color-accent);
          font-size: var(--font-size-sm);
          font-weight: var(--font-weight-medium);
        }

        .notice-item {
          display: flex;
          gap: var(--space-md);
          padding: var(--space-lg);
        }

        .notice-icon {
          color: var(--color-primary);
          flex-shrink: 0;
        }

        .notice-content {
          flex: 1;
        }

        .notice-content h4 {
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
