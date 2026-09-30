import DashboardLayout from '@/components/layout/DashboardLayout';
import { useQuery } from '@tanstack/react-query';
import { studentApi } from '@/api/endpoints';
import { BookOpen, Calendar, CheckCircle } from 'lucide-react';
import { format } from 'date-fns';

export default function StudentAssignments() {
    const { data, isLoading } = useQuery({
        queryKey: ['student-assignments'],
        queryFn: () => studentApi.getAssignments(0, 50),
    });

    const upcomingAssignments = data?.content.filter(
        (a) => a.dueDate && new Date(a.dueDate) > new Date()
    ) || [];

    const overdueAssignments = data?.content.filter(
        (a) => a.dueDate && new Date(a.dueDate) < new Date()
    ) || [];

    return (
        <DashboardLayout>
            <div className="animate-fade-in">
                <h1>My Assignments</h1>
                <p className="text-secondary mb-xl">View and submit your assignments</p>

                {isLoading ? (
                    <div className="loading-state card">
                        <div className="spinner"></div>
                        <p>Loading assignments...</p>
                    </div>
                ) : (
                    <>
                        {/* Upcoming Assignments */}
                        {upcomingAssignments.length > 0 && (
                            <div className="mb-xl">
                                <h2 className="mb-lg">
                                    <Calendar size={24} className="inline-icon" />
                                    Upcoming Assignments
                                </h2>
                                <div className="assignments-list">
                                    {upcomingAssignments.map((assignment) => (
                                        <a
                                            key={assignment.id}
                                            href={`/student/assignments/${assignment.id}`}
                                            className="assignment-card card card-glass"
                                        >
                                            <div className="assignment-content">
                                                <h3>{assignment.title}</h3>
                                                <p className="text-secondary">{assignment.description}</p>
                                                <div className="assignment-meta">
                                                    <span className="class-badge">{assignment.className}</span>
                                                    <span className="teacher-name">by {assignment.teacherName}</span>
                                                </div>
                                            </div>
                                            {assignment.dueDate && (
                                                <div className="assignment-due">
                                                    <Calendar size={16} />
                                                    <span>Due: {format(new Date(assignment.dueDate), 'MMM dd, yyyy')}</span>
                                                </div>
                                            )}
                                        </a>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Overdue Assignments */}
                        {overdueAssignments.length > 0 && (
                            <div className="mb-xl">
                                <h2 className="mb-lg text-error">
                                    <CheckCircle size={24} className="inline-icon" />
                                    Overdue Assignments
                                </h2>
                                <div className="assignments-list">
                                    {overdueAssignments.map((assignment) => (
                                        <a
                                            key={assignment.id}
                                            href={`/student/assignments/${assignment.id}`}
                                            className="assignment-card card card-glass overdue"
                                        >
                                            <div className="assignment-content">
                                                <h3>{assignment.title}</h3>
                                                <p className="text-secondary">{assignment.description}</p>
                                                <div className="assignment-meta">
                                                    <span className="class-badge">{assignment.className}</span>
                                                </div>
                                            </div>
                                            {assignment.dueDate && (
                                                <div className="assignment-due overdue">
                                                    <Calendar size={16} />
                                                    <span>Was due: {format(new Date(assignment.dueDate), 'MMM dd, yyyy')}</span>
                                                </div>
                                            )}
                                        </a>
                                    ))}
                                </div>
                            </div>
                        )}

                        {data?.content.length === 0 && (
                            <div className="empty-state card">
                                <BookOpen size={64} />
                                <h3>No assignments yet</h3>
                                <p>Check back later for new assignments</p>
                            </div>
                        )}
                    </>
                )}
            </div>

            <style>{`
        .inline-icon {
          display: inline;
          vertical-align: middle;
          margin-right: var(--space-sm);
        }

        .assignments-list {
          display: flex;
          flex-direction: column;
          gap: var(--space-md);
        }

        .assignment-card {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: var(--space-lg);
          transition: all var(--transition-base);
          color: var(--color-text-primary);
          border-left: 3px solid var(--color-primary);
        }

        .assignment-card.overdue {
          border-left-color: var(--color-error);
        }

        .assignment-card:hover {
          transform: translateX(4px);
        }

        .assignment-content {
          flex: 1;
        }

        .assignment-content h3 {
          margin-bottom: var(--space-sm);
        }

        .assignment-content p {
          margin-bottom: var(--space-md);
        }

        .assignment-meta {
          display: flex;
          gap: var(--space-md);
          align-items: center;
        }

        .class-badge {
          padding: var(--space-xs) var(--space-sm);
          background: var(--gradient-primary);
          border-radius: var(--radius-sm);
          font-size: var(--font-size-xs);
          font-weight: var(--font-weight-semibold);
          color: white;
        }

        .teacher-name {
          font-size: var(--font-size-sm);
          color: var(--color-text-muted);
        }

        .assignment-due {
          display: flex;
          align-items: center;
          gap: var(--space-xs);
          padding: var(--space-sm) var(--space-md);
          background: var(--color-bg-elevated);
          border-radius: var(--radius-md);
          color: var(--color-accent);
          font-weight: var(--font-weight-medium);
          font-size: var(--font-size-sm);
        }

        .assignment-due.overdue {
          color: var(--color-error);
          background: rgba(239, 68, 68, 0.1);
        }

        .text-error {
          color: var(--color-error);
        }

        .empty-state {
          text-align: center;
          padding: var(--space-2xl);
          color: var(--color-text-muted);
        }

        .empty-state svg {
          margin: 0 auto var(--space-lg);
          opacity: 0.3;
        }

        .loading-state {
          text-align: center;
          padding: var(--space-2xl);
        }
      `}</style>
        </DashboardLayout>
    );
}
