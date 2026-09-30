import { useState } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { adminApi } from '@/api/endpoints';
import { Plus, Edit, Trash2, Search } from 'lucide-react';

export default function Students() {
    const [page, setPage] = useState(0);
    const [searchTerm, setSearchTerm] = useState('');
    const queryClient = useQueryClient();

    const { data, isLoading } = useQuery({
        queryKey: ['admin-students', page],
        queryFn: () => adminApi.getAllStudents(page, 20),
    });

    const deleteMutation = useMutation({
        mutationFn: (id: number) => adminApi.deleteStudent(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['admin-students'] });
            alert('Student deleted successfully');
        },
    });

    const filteredStudents = data?.content.filter(s =>
        s.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        s.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        s.email.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <DashboardLayout>
            <div className="animate-fade-in">
                <div className="flex justify-between items-center mb-xl">
                    <div>
                        <h1>Students Management</h1>
                        <p className="text-secondary">Manage all student records</p>
                    </div>
                    <a href="/admin/students/new" className="btn btn-primary">
                        <Plus size={20} />
                        Add Student
                    </a>
                </div>

                {/* Search */}
                <div className="card mb-lg p-md">
                    <div className="search-box">
                        <Search size={20} />
                        <input
                            type="text"
                            placeholder="Search students..."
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
                            <p>Loading students...</p>
                        </div>
                    ) : (
                        <div className="table-container">
                            <table className="data-table">
                                <thead>
                                    <tr>
                                        <th>Name</th>
                                        <th>Email</th>
                                        <th>Admission No</th>
                                        <th>Class</th>
                                        <th>Section</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {filteredStudents?.map((student) => (
                                        <tr key={student.id}>
                                            <td>{student.firstName} {student.lastName}</td>
                                            <td>{student.email}</td>
                                            <td>{student.admissionNo}</td>
                                            <td>{student.className || 'N/A'}</td>
                                            <td>{student.section || 'N/A'}</td>
                                            <td>
                                                <div className="action-buttons">
                                                    <a
                                                        href={`/admin/students/${student.id}/edit`}
                                                        className="btn btn-sm btn-secondary"
                                                    >
                                                        <Edit size={16} />
                                                    </a>
                                                    <button
                                                        onClick={() => {
                                                            if (confirm('Are you sure you want to delete this student?')) {
                                                                deleteMutation.mutate(student.id);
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
