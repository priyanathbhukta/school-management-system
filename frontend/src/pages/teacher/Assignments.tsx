import { useState } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { teacherApi } from '@/api/endpoints';
import { Plus, Edit, Trash2, FileText } from 'lucide-react';
import { format } from 'date-fns';

export default function TeacherAssignments() {
    const [page, setPage] = useState(0);
    const queryClient = useQueryClient();

    const { data, isLoading } = useQuery({
        queryKey: ['teacher-assignments', page],
        queryFn: () => teacherApi.getMyAssignments(page, 20),
    });

    const deleteMutation = useMutation({
        mutationFn: (id: number) => teacherApi.deleteAssignment(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['teacher-assignments'] });
            alert('Assignment deleted successfully');
        },
    });

    return (
        <DashboardLayout>
            <div className="animate-fade-in">
                <div className="flex justify-between items-center mb-xl">
                    <div>
                        <h1>My Assignments</h1>
                        <p className="text-secondary">Create and manage assignments for your classes</p>
                    </div>
                    <a href="/teacher/assignments/new" className="btn btn-primary">
                        <Plus size={20} />
                        Create Assignment
                    </a>
                </div>

                {isLoading ? (
                    <div className="loading-state card">
                        <div className="spinner"></div>
                        <p>Loading assignments...</p>
                    </div>
                ) : (
                    <>
                        <div className="assignments-grid">
                            {data?.content.map((assignment) => (
                                <div key={assignment.id} className="assignment-card card card-glass">
                                    <div className="assignment-header">
                                        <h3>{assignment.title}</h3>
                                        <div className="action-buttons">
                                            <a
                                                href={`/teacher/assignments/${assignment.id}/edit`}
                                                className="btn btn-sm btn-secondary"
                                                title="Edit"
                                            >
                                                <Edit size={16} />
                                            </a>
                                            <button
                                                onClick={() => {
                                                    if (confirm('Are you sure you want to delete this assignment?')) {
                                                        deleteMutation.mutate(assignment.id);
                                                    }
                                                }}
                                                className="btn btn-sm btn-danger"
                                                title="Delete"
                                            >
                                                <Trash2 size={16} />
                                            </button>
                                        </div>
                                    </div>

                                    <p className="assignment-description">{assignment.description}</p>

                                    <div className="assignment-meta">
                                        <span className="class-badge">{assignment.className}</span>
                                        {assignment.dueDate && (
                                            <span className="due-date">
                                                Due: {format(new Date(assignment.dueDate), 'MMM dd, yyyy')}
                                            </span>
                                        )}
                                    </div>

                                    <div className="assignment-footer">
                                        <a
                                            href={`/teacher/assignments/${assignment.id}/submissions`}
                                            className="btn btn-primary btn-sm w-full"
                                        >
                                            <FileText size={16} />
                                            View Submissions
                                        </a>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {data?.content.length === 0 && (
                            <div className="empty-state card">
                                <Plus size={64} />
                                <h3>No assignments yet</h3>
                                <p>Create your first assignment to get started</p>
                                <a href="/teacher/assignments/new" className="btn btn-primary mt-lg">
                                    Create Assignment
                                </a>
                            </div>
                        )}

                        {/* Pagination */}
                        {data && data.totalPages > 1 && (
                            <div className="pagination mt-xl">
                                <button
                                    onClick={() => setPage(p => Math.max(0, p - 1))}
                                    disabled={page === 0}
                                    className="btn btn-secondary btn-sm"
                                >
                                    Previous
                                </button>
                                <span className="page-info">
                                    Page {page + 1} of {data.totalPages}
                                </span>
                                <button
                                    onClick={() => setPage(p => p + 1)}
                                    disabled={page >= data.totalPages - 1}
                                    className="btn btn-secondary btn-sm"
                                >
                                    Next
                                </button>
                            </div>
                        )}
                    </>
                )}
            </div>

            <style>{`
        .assignments-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
          gap: var(--space-lg);
        }

        .assignment-card {
          padding: var(--space-lg);
          display: flex;
          flex-direction: column;
        }

        .assignment-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: var(--space-md);
        }

        .assignment-header h3 {
          flex: 1;
          margin-bottom: 0;
        }

        .action-buttons {
          display: flex;
          gap: var(--space-sm);
        }

        .assignment-description {
          flex: 1;
          color: var(--color-text-secondary);
          margin-bottom: var(--space-md);
          line-height: 1.6;
        }

        .assignment-meta {
          display: flex;
          gap: var(--space-md);
          align-items: center;
          margin-bottom: var(--space-lg);
          padding-bottom: var(--space-md);
          border-bottom: 1px solid var(--color-border);
        }

        .class-badge {
          padding: var(--space-xs) var(--space-sm);
          background: var(--gradient-primary);
          border-radius: var(--radius-sm);
          font-size: var(--font-size-xs);
          font-weight: var(--font-weight-semibold);
          color: white;
        }

        .due-date {
          font-size: var(--font-size-sm);
          color: var(--color-accent);
          font-weight: var(--font-weight-medium);
        }

        .assignment-footer {
          margin-top: auto;
        }

        .w-full {
          width: 100%;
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

        .pagination {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: var(--space-lg);
        }

        .page-info {
          color: var(--color-text-secondary);
          font-size: var(--font-size-sm);
        }
      `}</style>
        </DashboardLayout>
    );
}
