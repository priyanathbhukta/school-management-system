package com.schoolms.controller;

import com.schoolms.dto.request.StudentRequest;
import com.schoolms.dto.request.SubmissionRequest;
import com.schoolms.dto.response.AssignmentResponse;
import com.schoolms.dto.response.NoticeResponse;
import com.schoolms.dto.response.StudentResponse;
import com.schoolms.dto.response.SubmissionResponse;
import com.schoolms.security.CustomUserDetailsService;
import com.schoolms.service.StudentService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

/**
 * Student-specific endpoints
 */
@RestController
@RequestMapping("/api/students")
@RequiredArgsConstructor
@Tag(name = "Students", description = "Student operations (profile, assignments, submissions)")
@SecurityRequirement(name = "Bearer Authentication")
public class StudentController {

    private final StudentService studentService;
    private final CustomUserDetailsService userDetailsService;

    @GetMapping("/profile")
    @PreAuthorize("hasRole('STUDENT')")
    @Operation(summary = "Get student profile", description = "Get logged-in student's profile")
    public ResponseEntity<StudentResponse> getProfile(Authentication authentication) {
        Long userId = userDetailsService.loadUserEntityByEmail(authentication.getName()).getId();
        return ResponseEntity.ok(studentService.getProfile(userId));
    }

    @PutMapping("/profile")
    @PreAuthorize("hasRole('STUDENT')")
    @Operation(summary = "Update student profile", description = "Update logged-in student's profile")
    public ResponseEntity<StudentResponse> updateProfile(
            Authentication authentication,
            @Valid @RequestBody StudentRequest request) {
        Long userId = userDetailsService.loadUserEntityByEmail(authentication.getName()).getId();
        return ResponseEntity.ok(studentService.updateProfile(userId, request));
    }

    @GetMapping("/assignments")
    @PreAuthorize("hasRole('STUDENT')")
    @Operation(summary = "Get assignments", description = "Get all assignments for student's class")
    public ResponseEntity<Page<AssignmentResponse>> getAssignments(
            Authentication authentication,
            @PageableDefault(size = 20, sort = "dueDate", direction = Sort.Direction.ASC) Pageable pageable) {
        Long userId = userDetailsService.loadUserEntityByEmail(authentication.getName()).getId();
        return ResponseEntity.ok(studentService.getAssignments(userId, pageable));
    }

    @PostMapping("/assignments/{assignmentId}/submit")
    @PreAuthorize("hasRole('STUDENT')")
    @Operation(summary = "Submit assignment", description = "Submit homework for an assignment")
    public ResponseEntity<SubmissionResponse> submitAssignment(
            Authentication authentication,
            @PathVariable Long assignmentId,
            @Valid @RequestBody SubmissionRequest request) {
        Long userId = userDetailsService.loadUserEntityByEmail(authentication.getName()).getId();
        return ResponseEntity.ok(studentService.submitAssignment(userId, assignmentId, request));
    }

    @GetMapping("/submissions")
    @PreAuthorize("hasRole('STUDENT')")
    @Operation(summary = "Get my submissions", description = "Get all my assignment submissions")
    public ResponseEntity<Page<SubmissionResponse>> getMySubmissions(
            Authentication authentication,
            @PageableDefault(size = 20, sort = "submittedAt", direction = Sort.Direction.DESC) Pageable pageable) {
        Long userId = userDetailsService.loadUserEntityByEmail(authentication.getName()).getId();
        return ResponseEntity.ok(studentService.getMySubmissions(userId, pageable));
    }

    @GetMapping("/notices")
    @PreAuthorize("hasRole('STUDENT')")
    @Operation(summary = "Get notices", description = "Get all announcements")
    public ResponseEntity<Page<NoticeResponse>> getNotices(
            @PageableDefault(size = 20, sort = "publishDate", direction = Sort.Direction.DESC) Pageable pageable) {
        return ResponseEntity.ok(studentService.getNotices(pageable));
    }
}
