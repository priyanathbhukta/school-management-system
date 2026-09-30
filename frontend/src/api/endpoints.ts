import apiClient from './client';
import {
    LoginRequest,
    RegisterRequest,
    AuthResponse,
    StudentResponse,
    StudentRequest,
    TeacherResponse,
    TeacherRequest,
    AssignmentResponse,
    AssignmentRequest,
    SubmissionResponse,
    SubmissionRequest,
    GradeRequest,
    NoticeResponse,
    NoticeRequest,
    PaginatedResponse,
    UserResponse,
} from '@/types';

// ==================== Auth Endpoints ====================
export const authApi = {
    login: (data: LoginRequest) =>
        apiClient.post<AuthResponse>('/auth/login', data).then((res) => res.data),

    register: (data: RegisterRequest) =>
        apiClient.post<AuthResponse>('/auth/register', data).then((res) => res.data),

    refreshToken: (refreshToken: string) =>
        apiClient
            .post<AuthResponse>('/auth/refresh', {}, {
                headers: { 'Refresh-Token': refreshToken },
            })
            .then((res) => res.data),

    logout: (userId: number) =>
        apiClient.post<void>(`/auth/logout?userId=${userId}`).then((res) => res.data),
};

// ==================== Admin Endpoints ====================
export const adminApi = {
    // Users
    getAllUsers: (page = 0, size = 20) =>
        apiClient
            .get<PaginatedResponse<UserResponse>>(`/admin/users?page=${page}&size=${size}`)
            .then((res) => res.data),

    getUser: (userId: number) =>
        apiClient.get<UserResponse>(`/admin/users/${userId}`).then((res) => res.data),

    deleteUser: (userId: number) =>
        apiClient.delete<void>(`/admin/users/${userId}`).then((res) => res.data),

    toggleUserStatus: (userId: number) =>
        apiClient.patch<UserResponse>(`/admin/users/${userId}/toggle-status`).then((res) => res.data),

    // Students
    getAllStudents: (page = 0, size = 20) =>
        apiClient
            .get<PaginatedResponse<StudentResponse>>(`/admin/students?page=${page}&size=${size}`)
            .then((res) => res.data),

    getStudent: (studentId: number) =>
        apiClient.get<StudentResponse>(`/admin/students/${studentId}`).then((res) => res.data),

    createStudent: (
        email: string,
        password: string,
        firstName: string,
        lastName: string,
        studentData: StudentRequest
    ) =>
        apiClient
            .post<StudentResponse>(
                `/admin/students?email=${email}&password=${password}&firstName=${firstName}&lastName=${lastName}`,
                studentData
            )
            .then((res) => res.data),

    updateStudent: (studentId: number, data: StudentRequest) =>
        apiClient.put<StudentResponse>(`/admin/students/${studentId}`, data).then((res) => res.data),

    deleteStudent: (studentId: number) =>
        apiClient.delete<void>(`/admin/students/${studentId}`).then((res) => res.data),

    // Teachers
    getAllTeachers: (page = 0, size = 20) =>
        apiClient
            .get<PaginatedResponse<TeacherResponse>>(`/admin/teachers?page=${page}&size=${size}`)
            .then((res) => res.data),

    getTeacher: (teacherId: number) =>
        apiClient.get<TeacherResponse>(`/admin/teachers/${teacherId}`).then((res) => res.data),

    createTeacher: (
        email: string,
        password: string,
        firstName: string,
        lastName: string,
        teacherData: TeacherRequest
    ) =>
        apiClient
            .post<TeacherResponse>(
                `/admin/teachers?email=${email}&password=${password}&firstName=${firstName}&lastName=${lastName}`,
                teacherData
            )
            .then((res) => res.data),

    updateTeacher: (teacherId: number, data: TeacherRequest) =>
        apiClient.put<TeacherResponse>(`/admin/teachers/${teacherId}`, data).then((res) => res.data),

    deleteTeacher: (teacherId: number) =>
        apiClient.delete<void>(`/admin/teachers/${teacherId}`).then((res) => res.data),

    // Notices
    getAllNotices: (page = 0, size = 20) =>
        apiClient
            .get<PaginatedResponse<NoticeResponse>>(`/admin/notices?page=${page}&size=${size}`)
            .then((res) => res.data),

    createNotice: (data: NoticeRequest) =>
        apiClient.post<NoticeResponse>('/admin/notices', data).then((res) => res.data),

    deleteNotice: (noticeId: number) =>
        apiClient.delete<void>(`/admin/notices/${noticeId}`).then((res) => res.data),
};

// ==================== Student Endpoints ====================
export const studentApi = {
    getProfile: () =>
        apiClient.get<StudentResponse>('/students/profile').then((res) => res.data),

    updateProfile: (data: StudentRequest) =>
        apiClient.put<StudentResponse>('/students/profile', data).then((res) => res.data),

    getAssignments: (page = 0, size = 20) =>
        apiClient
            .get<PaginatedResponse<AssignmentResponse>>(`/students/assignments?page=${page}&size=${size}`)
            .then((res) => res.data),

    submitAssignment: (assignmentId: number, data: SubmissionRequest) =>
        apiClient
            .post<SubmissionResponse>(`/students/assignments/${assignmentId}/submit`, data)
            .then((res) => res.data),

    getMySubmissions: (page = 0, size = 20) =>
        apiClient
            .get<PaginatedResponse<SubmissionResponse>>(`/students/submissions?page=${page}&size=${size}`)
            .then((res) => res.data),

    getNotices: (page = 0, size = 20) =>
        apiClient
            .get<PaginatedResponse<NoticeResponse>>(`/students/notices?page=${page}&size=${size}`)
            .then((res) => res.data),
};

// ==================== Teacher Endpoints ====================
export const teacherApi = {
    getProfile: () =>
        apiClient.get<TeacherResponse>('/teachers/profile').then((res) => res.data),

    updateProfile: (data: TeacherRequest) =>
        apiClient.put<TeacherResponse>('/teachers/profile', data).then((res) => res.data),

    getMyAssignments: (page = 0, size = 20) =>
        apiClient
            .get<PaginatedResponse<AssignmentResponse>>(`/teachers/assignments?page=${page}&size=${size}`)
            .then((res) => res.data),

    createAssignment: (data: AssignmentRequest) =>
        apiClient.post<AssignmentResponse>('/teachers/assignments', data).then((res) => res.data),

    updateAssignment: (assignmentId: number, data: AssignmentRequest) =>
        apiClient
            .put<AssignmentResponse>(`/teachers/assignments/${assignmentId}`, data)
            .then((res) => res.data),

    deleteAssignment: (assignmentId: number) =>
        apiClient.delete<void>(`/teachers/assignments/${assignmentId}`).then((res) => res.data),

    getAssignmentSubmissions: (assignmentId: number, page = 0, size = 20) =>
        apiClient
            .get<PaginatedResponse<SubmissionResponse>>(
                `/teachers/assignments/${assignmentId}/submissions?page=${page}&size=${size}`
            )
            .then((res) => res.data),

    gradeSubmission: (submissionId: number, data: GradeRequest) =>
        apiClient
            .put<SubmissionResponse>(`/teachers/submissions/${submissionId}/grade`, data)
            .then((res) => res.data),
};
