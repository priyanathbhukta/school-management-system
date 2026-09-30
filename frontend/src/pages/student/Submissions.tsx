import DashboardLayout from '@/components/layout/DashboardLayout';
import { useQuery } from '@tanstack/react-query';
import { studentApi } from '@/api/endpoints';
import { FileText, Award } from 'lucide-react';
import { format } from 'date-fns';

export default function StudentSubmissions() {
    const { data, isLoading } = useQuery({
        queryKey: ['student-submissions'],
        queryFn: () => studentApi.getMySubmissions(0, 50),
    });

    const gradedSubmissions = data?.content.filter(s => s.grade !== null) || [];
    const pendingSubmissions = data?.content.filter(s => s.grade === null) || [];

    return (
        <DashboardLayout>
            <div className="animate-fade-in">
                <h1>My Submissions</h1>
                <p className="text-secondary mb-xl">View all your submitted assignments and grades</p>

                {isLoading ? (
                    <div className="loading-state card">
                        <div className="spinner"></div>
                        <p>Loading submissions...</p>
                    </div>
                ) : (
                    <>
                        {/* Graded Submissions */}
                        {gradedSubmissions.length > 0 && (
                            <div className="mb-xl">
                                <h2 className="mb-lg">
                                    <Award size={24} className="inline-icon" />
                                    Graded Submissions
                                </h2>
                                <div className="submissions-list">
                                    {gradedSubmissions.map((submission) => (
                                        <div key={submission.id} className="submission-card card card-glass">
                                            <div className="submission-header">
                                                <div>
                                                    <h3>{submission.assignmentTitle}</h3>
                                                    <p className="text-secondary text-sm">
                                                        Submitted: {format(new Date(submission.submittedAt), 'MMM dd, yyyy')}
                                                    </p>
                                                </div>
                                                <div className="grade-badge">
                                                    <Award size={20} />
                                                    <span className="grade-value">{submission.grade}/100</span>
                                                </div>
                                            </div>

                                            {submission.feedback && (
                                                <div className="feedback-section">
                                                    <h4>Teacher Feedback:</h4>
                                                    <p>{submission.feedback}</p>
                                                </div>
                                            )}

                                            <div className="submission-content">
                                                <p><strong>Your Submission:</strong></p>
                                                <p className="text-secondary">{submission.submissionText}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Pending Submissions */}
                        {pendingSubmissions.length > 0 && (
                            <div className="mb-xl">
                                <h2 className="mb-lg">
                                    <FileText size={24} className="inline-icon" />
                                    Pending Grading
                                </h2>
                                <div className="submissions-list">
                                    {pendingSubmissions.map((submission) => (
                                        <div key={submission.id} className="submission-card card card-glass pending">
                                            <div className="submission-header">
                                                <div>
                                                    <h3>{submission.assignmentTitle}</h3>
                                                    <p className="text-secondary text-sm">
                                                        Submitted: {format(new Date(submission.submittedAt), 'MMM dd, yyyy')}
                                                    </p>
                                                </div>
                                                <span className="pending-badge">Pending</span>
                                            </div>

                                            <div className="submission-content">
                                                <p><strong>Your Submission:</strong></p>
                                                <p className="text-secondary">{submission.submissionText}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {data?.content.length === 0 && (
                            <div className="empty-state card">
                                <FileText size={64} />
                                <h3>No submissions yet</h3>
                                <p>Submit your assignments to see them here</p>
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

        .submissions-list {
          display: flex;
          flex-direction: column;
          gap: var(--space-md);
        }

        .submission-card {
          padding: var(--space-lg);
        }

        .submission-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: var(--space-lg);
          padding-bottom: var(--space-md);
          border-bottom: 1px solid var(--color-border);
        }

        .submission-header h3 {
          margin-bottom: var(--space-xs);
        }

        .grade-badge {
          display: flex;
          align-items: center;
          gap: var(--space-sm);
          padding: var(--space-md);
          background: var(--gradient-primary);
          border-radius: var(--radius-lg);
          color: white;
        }

        .grade-value {
          font-size: var(--font-size-xl);
          font-weight: var(--font-weight-bold);
        }

        .pending-badge {
          padding: var(--space-sm) var(--space-md);
          background: rgba(251, 191, 36, 0.1);
          border: 1px solid var(--color-warning);
          border-radius: var(--radius-sm);
          color: var(--color-warning);
          font-weight: var(--font-weight-semibold);
          font-size: var(--font-size-sm);
        }

        .feedback-section {
          margin-bottom: var(--space-lg);
          padding: var(--space-md);
          background: rgba(34, 197, 94, 0.05);
          border-left: 3px solid var(--color-success);
          border-radius: var(--radius-sm);
        }

        .feedback-section h4 {
          margin-bottom: var(--space-sm);
          color: var(--color-success);
          font-size: var(--font-size-sm);
          text-transform: uppercase;
        }

        .submission-content {
          margin-top: var(--space-md);
        }

        .submission-content p {
          margin-bottom: var(--space-sm);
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
