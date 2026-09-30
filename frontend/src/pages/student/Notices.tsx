import DashboardLayout from '@/components/layout/DashboardLayout';
import { useQuery } from '@tanstack/react-query';
import { studentApi } from '@/api/endpoints';
import { Bell } from 'lucide-react';
import { format } from 'date-fns';

export default function StudentNotices() {
  const { data, isLoading } = useQuery({
    queryKey: ['student-notices'],
    queryFn: () => studentApi.getNotices(0, 50),
  });

  return (
    <DashboardLayout>
      <div className="animate-fade-in">
        <h1>Notices & Announcements</h1>
        <p className="text-secondary mb-xl">Stay updated with important announcements</p>

        {isLoading ? (
          <div className="loading-state card">
            <div className="spinner"></div>
            <p>Loading notices...</p>
          </div>
        ) : (
          <>
            <div className="notices-list">
              {data?.content.map((notice) => (
                <div key={notice.id} className="notice-card card card-glass">
                  <div className="notice-header">
                    <Bell size={24} className="notice-icon" />
                    <div className="notice-meta">
                      <span className="text-muted text-sm">
                        {format(new Date(notice.publishDate), 'MMMM dd, yyyy')}
                      </span>
                      {notice.targetRole && (
                        <span className="target-badge">{notice.targetRole}</span>
                      )}
                    </div>
                  </div>
                  <h2>{notice.title}</h2>
                  <p className="notice-body">{notice.body}</p>
                  <div className="notice-footer">
                    <span className="text-muted text-sm">
                      Posted by {notice.creatorName}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {data?.content.length === 0 && (
              <div className="empty-state card">
                <Bell size={64} />
                <h3>No notices available</h3>
                <p>Check back later for new announcements</p>
              </div>
            )}
          </>
        )}
      </div>

      <style>{`
        .notices-list {
          display: flex;
          flex-direction: column;
          gap: var(--space-lg);
        }

        .notice-card {
          padding: var(--space-xl);
        }

        .notice-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: var(--space-lg);
        }

        .notice-icon {
          color: var(--color-primary);
        }

        .notice-meta {
          display: flex;
          gap: var(--space-md);
          align-items: center;
        }

        .target-badge {
          padding: var(--space-xs) var(--space-sm);
          background: var(--color-bg-elevated);
          border-radius: var(--radius-sm);
          font-size: var(--font-size-xs);
          font-weight: var(--font-weight-semibold);
          color: var(--color-accent);
          text-transform: uppercase;
        }

        .notice-card h2 {
          margin-bottom: var(--space-md);
          color: var(--color-text-primary);
        }

        .notice-body {
          color: var(--color-text-secondary);
          line-height: 1.7;
          margin-bottom: var(--space-lg);
          white-space: pre-wrap;
        }

        .notice-footer {
          padding-top: var(--space-md);
          border-top: 1px solid var(--color-border);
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
