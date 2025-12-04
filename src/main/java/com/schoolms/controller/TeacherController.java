package com.schoolms.controller;

import com.schoolms.dto.request.AssignmentRequest;
import com.schoolms.dto.request.GradeRequest;
import com.schoolms.dto.request.TeacherRequest;
import com.schoolms.dto.response.AssignmentResponse;
import com.schoolms.dto.response.SubmissionResponse;
import com.schoolms.dto.response.TeacherResponse;
import com.schoolms.security.CustomUserDetailsService;
import com.schoolms.service.TeacherService;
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
 * Teacher-specific endpoints
 */
@RestController
@RequestMapping("/api/teachers")
@RequiredArgsConstructor
@Tag(name = "Teachers", description = "Teacher operations (profile, assignments, grading)")
@SecurityRequirement(name = "Bearer Authentication")
public class TeacherController {

    private final TeacherService teacherService;
    private final CustomUserDetailsService userDetailsService;

    @GetMapping("/profile")
    @PreAuthorize("hasRole('TEACHER')")
    @Operation(summary = "Get teacher profile", description = "Get logged-in teacher's profile")
    public ResponseEntity<TeacherResponse> getProfile(Authentication authentication) {
        Long userId = userDetailsService.loadUserEntityByEmail(authentication.getName()).getId();
        return ResponseEntity.ok(teacherService.getProfile(userId));
    }

    @PutMapping("/profile")
    @PreAuthorize("hasRole('TEACHER')")
    @Operation(summary = "Update teacher profile", description = "Update logged-in teacher's profile")
    public ResponseEntity<TeacherResponse> updateProfile(
            Authentication authentication,
            @Valid @RequestBody TeacherRequest request) {
        Long userId = userDetailsService.loadUserEntityByEmail(authentication.getName()).getId();
        return ResponseEntity.ok(teacherService.updateProfile(userId, request));
    }

    @PostMapping("/assignments")
    @PreAuthorize("hasRole('TEACHER')")
    @Operation(summary = "Create assignment", description = "Create a new assignment for a class")
    public ResponseEntity<AssignmentResponse> createAssignment(
            Authentication authentication,
            @Valid @RequestBody AssignmentRequest request) {
        Long userId = userDetailsService.loadUserEntityByEmail(authentication.getName()).getId();
        return ResponseEntity.status(HttpStatus.CREATED).body(teacherService.createAssignment(userId, request));
    }

    @PutMapping("/assignments/{assignmentId}")
    @PreAuthorize("hasRole('TEACHER')")
    @Operation(summary = "Update assignment", description = "Update an existing assignment")
    public ResponseEntity<AssignmentResponse> updateAssignment(
            Authentication authentication,
            @PathVariable Long assignmentId,
            @Valid @RequestBody AssignmentRequest request) {
        Long userId = userDetailsService.loadUserEntityByEmail(authentication.getName()).getId();
        return ResponseEntity.ok(teacherService.updateAssignment(userId, assignmentId, request));
    }

    @DeleteMapping("/assignments/{assignmentId}")
    @PreAuthorize("hasRole('TEACHER')")
    @Operation(summary = "Delete assignment", description = "Delete an assignment (soft delete)")
    public ResponseEntity<Void> deleteAssignment(
            Authentication authentication,
            @PathVariable Long assignmentId) {
        Long userId = userDetailsService.loadUserEntityByEmail(authentication.getName()).getId();
        teacherService.deleteAssignment(userId, assignmentId);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/assignments")
    @PreAuthorize("hasRole('TEACHER')")
    @Operation(summary = "Get my assignments", description = "Get all assignments created by me")
    public ResponseEntity<Page<AssignmentResponse>> getMyAssignments(
            Authentication authentication,
            @PageableDefault(size = 20, sort = "createdAt", direction = Sort.Direction.DESC) Pageable pageable) {
        Long userId = userDetailsService.loadUserEntityByEmail(authentication.getName()).getId();
        return ResponseEntity.ok(teacherService.getMyAssignments(userId, pageable));
    }

    @GetMapping("/assignments/{assignmentId}/submissions")
    @PreAuthorize("hasRole('TEACHER')")
    @Operation(summary = "Get assignment submissions", description = "Get all submissions for an assignment")
    public ResponseEntity<Page<SubmissionResponse>> getAssignmentSubmissions(
            Authentication authentication,
            @PathVariable Long assignmentId,
            @PageableDefault(size = 20, sort = "submittedAt", direction = Sort.Direction.DESC) Pageable pageable) {
        Long userId = userDetailsService.loadUserEntityByEmail(authentication.getName()).getId();
        return ResponseEntity.ok(teacherService.getAssignmentSubmissions(userId, assignmentId, pageable));
    }

    @PutMapping("/submissions/{submissionId}/grade")
    @PreAuthorize("hasRole('TEACHER')")
    @Operation(summary = "Grade submission", description = "Grade a student's assignment submission")
    public ResponseEntity<SubmissionResponse> gradeSubmission(
            Authentication authentication,
            @PathVariable Long submissionId,
            @Valid @RequestBody GradeRequest request) {
        Long userId = userDetailsService.loadUserEntityByEmail(authentication.getName()).getId();
        return ResponseEntity.ok(teacherService.gradeSubmission(userId, submissionId, request));
    }
}
