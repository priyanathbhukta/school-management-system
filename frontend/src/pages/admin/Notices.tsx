// src/pages/admin/Notices.tsx
import React, { useState } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { adminApi } from '@/api/endpoints';
import { Plus, Trash2, Bell } from 'lucide-react';
import { format } from 'date-fns';

export default function Notices() {
  const [page, setPage] = useState<number>(0);
  const [showModal, setShowModal] = useState<boolean>(false);
  const [formData, setFormData] = useState({
    title: '',
    body: '',
    targetRole: 'ALL',
  });

  const queryClient = useQueryClient();

  // Use object syntax for TanStack Query v5
  const { data, isLoading } = useQuery({
    queryKey: ['admin-notices', page],
    queryFn: () => adminApi.getAllNotices(page, 20),
  });

  const createMutation = useMutation({
    mutationFn: (payload: { title: string; body: string; targetRole?: string }) =>
      adminApi.createNotice(payload),
    onSuccess: () => {
      // explicitly ignore returned promise to silence the linter/ts warning
      void queryClient.invalidateQueries({ queryKey: ['admin-notices'] });
      setShowModal(false);
      setFormData({ title: '', body: '', targetRole: 'ALL' });
      alert('Notice created successfully');
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: number) => adminApi.deleteNotice(id),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['admin-notices'] });
      alert('Notice deleted successfully');
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createMutation.mutate(formData);
  };

  return (
    <DashboardLayout>
      <div className="animate-fade-in">
        <div className="flex justify-between items-center mb-xl">
          <div>
            <h1>Notices Management</h1>
            <p className="text-secondary">Create and manage announcements</p>
          </div>

          <button onClick={() => setShowModal(true)} className="btn btn-primary">
            <Plus size={20} />
            Create Notice
          </button>
        </div>

        {/* Notices List */}
        <div className="notices-grid">
          {isLoading ? (
            <div className="loading-state card">
              <div className="spinner" />
              <p>Loading notices...</p>
            </div>
          ) : (
            data?.content?.map((notice) => (
              <div key={notice.id} className="notice-card card card-glass">
                <div className="notice-header">
                  <Bell size={20} className="notice-icon" />
                  <span className="notice-badge">{notice.targetRole ?? 'ALL'}</span>
                </div>

                <h3>{notice.title}</h3>
                <p className="notice-body">{notice.body}</p>

                <div className="notice-footer">
                  <span className="text-muted text-sm">
                    {notice.publishDate ? format(new Date(notice.publishDate), 'MMM dd, yyyy') : 'No Date'}
                  </span>

                  <button
                    onClick={() => {
                      if (confirm('Are you sure you want to delete this notice?')) {
                        deleteMutation.mutate(notice.id);
                      }
                    }}
                    className="btn btn-sm btn-danger"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Pagination */}
        {data && data.totalPages > 1 && (
          <div className="pagination mt-xl">
            <button
              onClick={() => setPage((p) => Math.max(0, p - 1))}
              disabled={page === 0}
              className="btn btn-secondary btn-sm"
            >
              Previous
            </button>

            <span className="page-info">
              Page {page + 1} of {data.totalPages}
            </span>

            <button
              onClick={() => setPage((p) => Math.min(p + 1, data.totalPages - 1))}
              disabled={page >= data.totalPages - 1}
              className="btn btn-secondary btn-sm"
            >
              Next
            </button>
          </div>
        )}
      </div>

      {/* Create Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content card" onClick={(e) => e.stopPropagation()}>
            <h2>Create Notice</h2>

            <form onSubmit={handleSubmit} className="mt-lg">
              <div className="form-group">
                <label className="form-label">Title</label>
                <input
                  type="text"
                  className="form-input"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Message</label>
                <textarea
                  className="form-textarea"
                  value={formData.body}
                  onChange={(e) => setFormData({ ...formData, body: e.target.value })}
                  rows={5}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Target Audience</label>
                <select
                  className="form-select"
                  value={formData.targetRole}
                  onChange={(e) => setFormData({ ...formData, targetRole: e.target.value })}
                >
                  <option value="ALL">All Users</option>
                  <option value="STUDENT">Students Only</option>
                  <option value="TEACHER">Teachers Only</option>
                  <option value="ADMIN">Admins Only</option>
                </select>
              </div>

              <div className="flex gap-md mt-lg">
                <button type="submit" className="btn btn-primary" disabled={(createMutation as any).isPending}>
                  {(createMutation as any).isPending ? 'Creating...' : 'Create Notice'}
                </button>

                <button type="button" onClick={() => setShowModal(false)} className="btn btn-secondary">
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <style>{`
        .notices-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
          gap: var(--space-lg);
        }

        .notice-card {
          padding: var(--space-lg);
        }

        .notice-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: var(--space-md);
        }

        .notice-icon {
          color: var(--color-primary);
        }

        .notice-badge {
          padding: var(--space-xs) var(--space-sm);
          background: var(--color-bg-elevated);
          border-radius: var(--radius-sm);
          font-size: var(--font-size-xs);
          font-weight: var(--font-weight-semibold);
          color: var(--color-accent);
        }

        .notice-card h3 {
          margin-bottom: var(--space-sm);
        }

        .notice-body {
          margin-bottom: var(--space-md);
          color: var(--color-text-secondary);
          line-height: 1.6;
        }

        .notice-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-top: var(--space-md);
          border-top: 1px solid var(--color-border);
        }

        .modal-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.7);
          backdrop-filter: blur(4px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
          padding: var(--space-lg);
        }

        .modal-content {
          max-width: 600px;
          width: 100%;
          max-height: 90vh;
          overflow-y: auto;
          animation: slideInUp 0.3s ease-out;
        }

        @keyframes slideInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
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
