package com.schoolms.controller;

import com.schoolms.dto.request.NoticeRequest;
import com.schoolms.dto.request.StudentRequest;
import com.schoolms.dto.request.TeacherRequest;
import com.schoolms.dto.response.NoticeResponse;
import com.schoolms.dto.response.StudentResponse;
import com.schoolms.dto.response.TeacherResponse;
import com.schoolms.dto.response.UserResponse;
import com.schoolms.security.CustomUserDetailsService;
import com.schoolms.service.AdminService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

/**
 * Admin-specific endpoints for managing users, students, teachers, and notices
 */
@RestController
@RequestMapping("/api/admin")
@RequiredArgsConstructor
@Tag(name = "Admin", description = "Admin operations (user/student/teacher/notice management)")
@SecurityRequirement(name = "Bearer Authentication")
@PreAuthorize("hasRole('ADMIN')")
public class AdminController {

    private final AdminService adminService;
    private final CustomUserDetailsService userDetailsService;

    // =================== User Management ===================

    @GetMapping("/users")
    @Operation(summary = "Get all users", description = "Get paginated list of all users")
    public ResponseEntity<Page<UserResponse>> getAllUsers(
            @PageableDefault(size = 20, sort = "createdAt", direction = Sort.Direction.DESC) Pageable pageable) {
        return ResponseEntity.ok(adminService.getAllUsers(pageable));
    }

    @GetMapping("/users/{userId}")
    @Operation(summary = "Get user by ID", description = "Get user details by user ID")
    public ResponseEntity<UserResponse> getUser(@PathVariable Long userId) {
        return ResponseEntity.ok(adminService.getUser(userId));
    }

    @DeleteMapping("/users/{userId}")
    @Operation(summary = "Delete user", description = "Soft delete a user")
    public ResponseEntity<Void> deleteUser(@PathVariable Long userId) {
        adminService.deleteUser(userId);
        return ResponseEntity.noContent().build();
    }

    @PatchMapping("/users/{userId}/toggle-status")
    @Operation(summary = "Toggle user status", description = "Enable or disable a user account")
    public ResponseEntity<UserResponse> toggleUserStatus(@PathVariable Long userId) {
        return ResponseEntity.ok(adminService.toggleUserStatus(userId));
    }

    // =================== Student Management ===================

    @GetMapping("/students")
    @Operation(summary = "Get all students", description = "Get paginated list of all students")
    public ResponseEntity<Page<StudentResponse>> getAllStudents(
            @PageableDefault(size = 20, sort = "createdAt", direction = Sort.Direction.DESC) Pageable pageable) {
        return ResponseEntity.ok(adminService.getAllStudents(pageable));
    }

    @GetMapping("/students/{studentId}")
    @Operation(summary = "Get student by ID", description = "Get student details by student ID")
    public ResponseEntity<StudentResponse> getStudent(@PathVariable Long studentId) {
        return ResponseEntity.ok(adminService.getStudent(studentId));
    }

    @PostMapping("/students")
    @Operation(summary = "Create student", description = "Create a new student with user account")
    public ResponseEntity<StudentResponse> createStudent(
            @RequestParam String email,
            @RequestParam String password,
            @RequestParam String firstName,
            @RequestParam String lastName,
            @Valid @RequestBody StudentRequest studentRequest) {
        return ResponseEntity.status(HttpStatus.CREATED).body(
                adminService.createStudent(email, password, firstName, lastName, studentRequest));
    }

    @PutMapping("/students/{studentId}")
    @Operation(summary = "Update student", description = "Update student details")
    public ResponseEntity<StudentResponse> updateStudent(
            @PathVariable Long studentId,
            @Valid @RequestBody StudentRequest request) {
        return ResponseEntity.ok(adminService.updateStudent(studentId, request));
    }

    @DeleteMapping("/students/{studentId}")
    @Operation(summary = "Delete student", description = "Soft delete a student")
    public ResponseEntity<Void> deleteStudent(@PathVariable Long studentId) {
        adminService.deleteStudent(studentId);
        return ResponseEntity.noContent().build();
    }

    // =================== Teacher Management ===================

    @GetMapping("/teachers")
    @Operation(summary = "Get all teachers", description = "Get paginated list of all teachers")
    public ResponseEntity<Page<TeacherResponse>> getAllTeachers(
            @PageableDefault(size = 20, sort = "createdAt", direction = Sort.Direction.DESC) Pageable pageable) {
        return ResponseEntity.ok(adminService.getAllTeachers(pageable));
    }

    @GetMapping("/teachers/{teacherId}")
    @Operation(summary = "Get teacher by ID", description = "Get teacher details by teacher ID")
    public ResponseEntity<TeacherResponse> getTeacher(@PathVariable Long teacherId) {
        return ResponseEntity.ok(adminService.getTeacher(teacherId));
    }

    @PostMapping("/teachers")
    @Operation(summary = "Create teacher", description = "Create a new teacher with user account")
    public ResponseEntity<TeacherResponse> createTeacher(
            @RequestParam String email,
            @RequestParam String password,
            @RequestParam String firstName,
            @RequestParam String lastName,
            @Valid @RequestBody TeacherRequest teacherRequest) {
        return ResponseEntity.status(HttpStatus.CREATED).body(
                adminService.createTeacher(email, password, firstName, lastName, teacherRequest));
    }

    @PutMapping("/teachers/{teacherId}")
    @Operation(summary = "Update teacher", description = "Update teacher details")
    public ResponseEntity<TeacherResponse> updateTeacher(
            @PathVariable Long teacherId,
            @Valid @RequestBody TeacherRequest request) {
        return ResponseEntity.ok(adminService.updateTeacher(teacherId, request));
    }

    @DeleteMapping("/teachers/{teacherId}")
    @Operation(summary = "Delete teacher", description = "Soft delete a teacher")
    public ResponseEntity<Void> deleteTeacher(@PathVariable Long teacherId) {
        adminService.deleteTeacher(teacherId);
        return ResponseEntity.noContent().build();
    }

    // =================== Notice Management ===================

    @PostMapping("/notices")
    @Operation(summary = "Create notice", description = "Create a new announcement/notice")
    public ResponseEntity<NoticeResponse> createNotice(
            Authentication authentication,
            @Valid @RequestBody NoticeRequest request) {
        Long adminUserId = userDetailsService.loadUserEntityByEmail(authentication.getName()).getId();
        return ResponseEntity.status(HttpStatus.CREATED).body(adminService.createNotice(adminUserId, request));
    }

    @GetMapping("/notices")
    @Operation(summary = "Get all notices", description = "Get paginated list of all notices")
    public ResponseEntity<Page<NoticeResponse>> getAllNotices(
            @PageableDefault(size = 20, sort = "publishDate", direction = Sort.Direction.DESC) Pageable pageable) {
        return ResponseEntity.ok(adminService.getAllNotices(pageable));
    }

    @DeleteMapping("/notices/{noticeId}")
    @Operation(summary = "Delete notice", description = "Soft delete a notice")
    public ResponseEntity<Void> deleteNotice(@PathVariable Long noticeId) {
        adminService.deleteNotice(noticeId);
        return ResponseEntity.noContent().build();
    }
}
