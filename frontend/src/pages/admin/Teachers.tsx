import { useState } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { adminApi } from '@/api/endpoints';
import { Plus, Edit, Trash2, Search } from 'lucide-react';

export default function Teachers() {
    const [page, setPage] = useState(0);
    const [searchTerm, setSearchTerm] = useState('');
    const queryClient = useQueryClient();

    const { data, isLoading } = useQuery({
        queryKey: ['admin-teachers', page],
        queryFn: () => adminApi.getAllTeachers(page, 20),
    });

    const deleteMutation = useMutation({
        mutationFn: (id: number) => adminApi.deleteTeacher(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['admin-teachers'] });
            alert('Teacher deleted successfully');
        },
    });

    const filteredTeachers = data?.content.filter(t =>
        t.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        t.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        t.email.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <DashboardLayout>
            <div className="animate-fade-in">
                <div className="flex justify-between items-center mb-xl">
                    <div>
                        <h1>Teachers Management</h1>
                        <p className="text-secondary">Manage all teacher records</p>
                    </div>
                    <a href="/admin/teachers/new" className="btn btn-primary">
                        <Plus size={20} />
                        Add Teacher
                    </a>
                </div>

                {/* Search */}
                <div className="card mb-lg p-md">
                    <div className="search-box">
                        <Search size={20} />
                        <input
                            type="text"
                            placeholder="Search teachers..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="search-input"
                        />
                    </div>
                </div>

                {/* Table */}
                <div className="card">
                    {isLoading ? (
                        <div className="loading-state">
                            <div className="spinner"></div>
                            <p>Loading teachers...</p>
                        </div>
                    ) : (
                        <div className="table-container">
                            <table className="data-table">
                                <thead>
                                    <tr>
                                        <th>Name</th>
                                        <th>Email</th>
                                        <th>Employee No</th>
                                        <th>Subjects</th>
                                        <th>Contact</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {filteredTeachers?.map((teacher) => (
                                        <tr key={teacher.id}>
                                            <td>{teacher.firstName} {teacher.lastName}</td>
                                            <td>{teacher.email}</td>
                                            <td>{teacher.employeeNo}</td>
                                            <td>{teacher.subjects?.join(', ') || 'N/A'}</td>
                                            <td>{teacher.contact || 'N/A'}</td>
                                            <td>
                                                <div className="action-buttons">
                                                    <a
                                                        href={`/admin/teachers/${teacher.id}/edit`}
                                                        className="btn btn-sm btn-secondary"
                                                    >
                                                        <Edit size={16} />
                                                    </a>
                                                    <button
                                                        onClick={() => {
                                                            if (confirm('Are you sure you want to delete this teacher?')) {
                                                                deleteMutation.mutate(teacher.id);
                                                            }
                                                        }}
                                                        className="btn btn-sm btn-danger"
                                                    >
                                                        <Trash2 size={16} />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}

                    {/* Pagination */}
                    {data && data.totalPages > 1 && (
                        <div className="pagination">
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
                </div>
            </div>

            <style>{`
        .search-box {
          display: flex;
          align-items: center;
          gap: var(--space-md);
          max-width: 500px;
        }

        .search-input {
          flex: 1;
          background: transparent;
          border: none;
          outline: none;
          color: var(--color-text-primary);
          font-size: var(--font-size-base);
        }

        .table-container {
          overflow-x: auto;
        }

        .data-table {
          width: 100%;
          border-collapse: collapse;
        }

        .data-table th {
          text-align: left;
          padding: var(--space-md);
          border-bottom: 2px solid var(--color-border);
          font-weight: var(--font-weight-semibold);
          color: var(--color-text-secondary);
          font-size: var(--font-size-sm);
          text-transform: uppercase;
        }

        .data-table td {
          padding: var(--space-md);
          border-bottom: 1px solid var(--color-border);
        }

        .data-table tbody tr:hover {
          background: var(--color-bg-tertiary);
        }

        .action-buttons {
          display: flex;
          gap: var(--space-sm);
        }

        .pagination {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: var(--space-lg);
          padding: var(--space-lg);
          border-top: 1px solid var(--color-border);
        }

        .page-info {
          color: var(--color-text-secondary);
          font-size: var(--font-size-sm);
        }

        .loading-state {
          text-align: center;
          padding: var(--space-2xl);
          color: var(--color-text-muted);
        }

        .loading-state .spinner {
          margin: 0 auto var(--space-md);
        }
      `}</style>
        </DashboardLayout>
    );
}
