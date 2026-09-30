// Type definitions matching backend DTOs

// Auth Types
export interface LoginRequest {
    email: string;
    password: string;
}

export interface RegisterRequest {
    email: string;
    password: string;
    firstName: string;
    lastName: string;
    role?: string;
}

export interface AuthResponse {
    accessToken: string;
    refreshToken: string;
    tokenType: string;
    expiresIn: number;
    user: UserResponse;
}

export interface UserResponse {
    id: number;
    email: string;
    firstName: string;
    lastName: string;
    role: string;
    enabled: boolean;
}

// Student Types
export interface StudentResponse {
    id: number;
    userId: number;
    email: string;
    firstName: string;
    lastName: string;
    admissionNo: string;
    classId: number | null;
    className: string | null;
    section: string | null;
    dob: string | null;
    parentContact: string | null;
    createdAt: string;
}

export interface StudentRequest {
    admissionNo: string;
    classId?: number;
    section?: string;
    dob?: string;
    parentContact?: string;
}

// Teacher Types
export interface TeacherResponse {
    id: number;
    userId: number;
    email: string;
    firstName: string;
    lastName: string;
    employeeNo: string;
    subjects: string[] | null;
    bio: string | null;
    contact: string | null;
    createdAt: string;
}

export interface TeacherRequest {
    employeeNo: string;
    subjects?: string[];
    bio?: string;
    contact?: string;
}

// Assignment Types
export interface AssignmentResponse {
    id: number;
    title: string;
    description: string | null;
    createdBy: number;
    teacherName: string;
    classId: number;
    className: string;
    dueDate: string | null;
    createdAt: string;
    updatedAt: string;
}

export interface AssignmentRequest {
    title: string;
    description?: string;
    classId: number;
    dueDate?: string;
}

// Submission Types
export interface SubmissionResponse {
    id: number;
    assignmentId: number;
    assignmentTitle: string;
    studentId: number;
    studentName: string;
    submissionText: string | null;
    submissionFileUrl: string | null;
    grade: number | null;
    feedback: string | null;
    submittedAt: string;
    gradedAt: string | null;
}

export interface SubmissionRequest {
    submissionText?: string;
    submissionFileUrl?: string;
}

export interface GradeRequest {
    grade: number;
    feedback?: string;
}

// Notice Types
export interface NoticeResponse {
    id: number;
    title: string;
    body: string;
    targetRole: string | null;
    publishDate: string;
    createdBy: number;
    creatorName: string;
    createdAt: string;
}

export interface NoticeRequest {
    title: string;
    body: string;
    targetRole?: string;
}

// Pagination Types
export interface PaginatedResponse<T> {
    content: T[];
    pageable: {
        pageNumber: number;
        pageSize: number;
        sort: {
            sorted: boolean;
            unsorted: boolean;
            empty: boolean;
        };
        offset: number;
        paged: boolean;
        unpaged: boolean;
    };
    totalPages: number;
    totalElements: number;
    last: boolean;
    size: number;
    number: number;
    sort: {
        sorted: boolean;
        unsorted: boolean;
        empty: boolean;
    };
    numberOfElements: number;
    first: boolean;
    empty: boolean;
}

// API Error Types
export interface ApiError {
    message: string;
    status?: number;
    errors?: Record<string, string[]>;
}
