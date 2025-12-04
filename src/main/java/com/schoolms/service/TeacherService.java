package com.schoolms.service;

import com.schoolms.dto.request.AssignmentRequest;
import com.schoolms.dto.request.GradeRequest;
import com.schoolms.dto.request.TeacherRequest;
import com.schoolms.dto.response.AssignmentResponse;
import com.schoolms.dto.response.SubmissionResponse;
import com.schoolms.dto.response.TeacherResponse;
import com.schoolms.entity.*;
import com.schoolms.exception.BadRequestException;
import com.schoolms.exception.ResourceNotFoundException;
import com.schoolms.repository.*;
import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

/**
 * Service for teacher-specific operations.
 */
@Service
@RequiredArgsConstructor
@Slf4j
public class TeacherService {

    private final TeacherRepository teacherRepository;
    private final UserRepository userRepository;
    private final AssignmentRepository assignmentRepository;
    private final AssignmentSubmissionRepository submissionRepository;
    private final StudentRepository studentRepository;
    private final ObjectMapper objectMapper;

    /**
     * Get teacher profile by user ID
     */
    @Transactional(readOnly = true)
    public TeacherResponse getProfile(Long userId) {
        Teacher teacher = teacherRepository.findByUserId(userId)
                .orElseThrow(() -> new ResourceNotFoundException("Teacher not found"));

        return mapToResponse(teacher);
    }

    /**
     * Update teacher profile
     */
    @Transactional
    public TeacherResponse updateProfile(Long userId, TeacherRequest request) {
        Teacher teacher = teacherRepository.findByUserId(userId)
                .orElseThrow(() -> new ResourceNotFoundException("Teacher not found"));

        if (request.getSubjects() != null) {
            try {
                teacher.setSubjects(objectMapper.writeValueAsString(request.getSubjects()));
            } catch (JsonProcessingException e) {
                throw new BadRequestException("Invalid subjects format");
            }
        }
        if (request.getBio() != null) {
            teacher.setBio(request.getBio());
        }
        if (request.getContact() != null) {
            teacher.setContact(request.getContact());
        }

        teacher = teacherRepository.save(teacher);
        log.info("Teacher profile updated: {}", teacher.getId());

        return mapToResponse(teacher);
    }

    /**
     * Create assignment
     */
    @Transactional
    public AssignmentResponse createAssignment(Long userId, AssignmentRequest request) {
        Teacher teacher = teacherRepository.findByUserId(userId)
                .orElseThrow(() -> new ResourceNotFoundException("Teacher not found"));

        Assignment assignment = Assignment.builder()
                .title(request.getTitle())
                .description(request.getDescription())
                .createdBy(teacher.getId())
                .classId(request.getClassId())
                .dueDate(request.getDueDate())
                .build();

        assignment = assignmentRepository.save(assignment);
        log.info("Assignment created: {} by teacher {}", assignment.getId(), teacher.getId());

        return mapToAssignmentResponse(assignment);
    }

    /**
     * Update assignment
     */
    @Transactional
    public AssignmentResponse updateAssignment(Long userId, Long assignmentId, AssignmentRequest request) {
        Teacher teacher = teacherRepository.findByUserId(userId)
                .orElseThrow(() -> new ResourceNotFoundException("Teacher not found"));

        Assignment assignment = assignmentRepository.findById(assignmentId)
                .orElseThrow(() -> new ResourceNotFoundException("Assignment not found"));

        // Verify ownership
        if (!assignment.getCreatedBy().equals(teacher.getId())) {
            throw new BadRequestException("You can only update your own assignments");
        }

        if (request.getTitle() != null) {
            assignment.setTitle(request.getTitle());
        }
        if (request.getDescription() != null) {
            assignment.setDescription(request.getDescription());
        }
        if (request.getDueDate() != null) {
            assignment.setDueDate(request.getDueDate());
        }

        assignment = assignmentRepository.save(assignment);
        log.info("Assignment updated: {}", assignment.getId());

        return mapToAssignmentResponse(assignment);
    }

    /**
     * Delete assignment
     */
    @Transactional
    public void deleteAssignment(Long userId, Long assignmentId) {
        Teacher teacher = teacherRepository.findByUserId(userId)
                .orElseThrow(() -> new ResourceNotFoundException("Teacher not found"));

        Assignment assignment = assignmentRepository.findById(assignmentId)
                .orElseThrow(() -> new ResourceNotFoundException("Assignment not found"));

        // Verify ownership
        if (!assignment.getCreatedBy().equals(teacher.getId())) {
            throw new BadRequestException("You can only delete your own assignments");
        }

        assignmentRepository.delete(assignment); // Soft delete via @SQLDelete
        log.info("Assignment deleted: {}", assignmentId);
    }

    /**
     * Get teacher's assignments
     */
    @Transactional(readOnly = true)
    public Page<AssignmentResponse> getMyAssignments(Long userId, Pageable pageable) {
        Teacher teacher = teacherRepository.findByUserId(userId)
                .orElseThrow(() -> new ResourceNotFoundException("Teacher not found"));

        return assignmentRepository.findByCreatedBy(teacher.getId(), pageable)
                .map(this::mapToAssignmentResponse);
    }

    /**
     * Get submissions for an assignment
     */
    @Transactional(readOnly = true)
    public Page<SubmissionResponse> getAssignmentSubmissions(Long userId, Long assignmentId, Pageable pageable) {
        Teacher teacher = teacherRepository.findByUserId(userId)
                .orElseThrow(() -> new ResourceNotFoundException("Teacher not found"));

        Assignment assignment = assignmentRepository.findById(assignmentId)
                .orElseThrow(() -> new ResourceNotFoundException("Assignment not found"));

        // Verify ownership
        if (!assignment.getCreatedBy().equals(teacher.getId())) {
            throw new BadRequestException("You can only view submissions for your own assignments");
        }

        return submissionRepository.findByAssignmentId(assignmentId, pageable)
                .map(this::mapToSubmissionResponse);
    }

    /**
     * Grade submission
     */
    @Transactional
    public SubmissionResponse gradeSubmission(Long userId, Long submissionId, GradeRequest request) {
        Teacher teacher = teacherRepository.findByUserId(userId)
                .orElseThrow(() -> new ResourceNotFoundException("Teacher not found"));

        AssignmentSubmission submission = submissionRepository.findById(submissionId)
                .orElseThrow(() -> new ResourceNotFoundException("Submission not found"));

        // Verify assignment ownership
        Assignment assignment = assignmentRepository.findById(submission.getAssignmentId())
                .orElseThrow(() -> new ResourceNotFoundException("Assignment not found"));

        if (!assignment.getCreatedBy().equals(teacher.getId())) {
            throw new BadRequestException("You can only grade submissions for your own assignments");
        }

        submission.setGrade(request.getGrade());
        submission.setFeedback(request.getFeedback());
        submission.setGradedBy(teacher.getId());
        submission.setGradedAt(LocalDateTime.now());

        submission = submissionRepository.save(submission);
        log.info("Submission graded: {} by teacher {}", submissionId, teacher.getId());

        return mapToSubmissionResponse(submission);
    }

    // Mapping methods
    private TeacherResponse mapToResponse(Teacher teacher) {
        User user = userRepository.findById(teacher.getUserId()).orElse(null);

        List<String> subjects = null;
        if (teacher.getSubjects() != null) {
            try {
                subjects = objectMapper.readValue(teacher.getSubjects(),
                        objectMapper.getTypeFactory().constructCollectionType(List.class, String.class));
            } catch (JsonProcessingException e) {
                log.warn("Failed to parse subjects JSON for teacher {}", teacher.getId());
            }
        }

        return TeacherResponse.builder()
                .id(teacher.getId())
                .userId(teacher.getUserId())
                .email(user != null ? user.getEmail() : null)
                .firstName(user != null ? user.getFirstName() : null)
                .lastName(user != null ? user.getLastName() : null)
                .employeeNo(teacher.getEmployeeNo())
                .subjects(subjects)
                .bio(teacher.getBio())
                .contact(teacher.getContact())
                .createdAt(teacher.getCreatedAt())
                .build();
    }

    private AssignmentResponse mapToAssignmentResponse(Assignment assignment) {
        Teacher teacher = assignment.getCreatedBy() != null
                ? teacherRepository.findById(assignment.getCreatedBy()).orElse(null)
                : null;
        User teacherUser = teacher != null && teacher.getUserId() != null
                ? userRepository.findById(teacher.getUserId()).orElse(null)
                : null;

        return AssignmentResponse.builder()
                .id(assignment.getId())
                .title(assignment.getTitle())
                .description(assignment.getDescription())
                .createdBy(assignment.getCreatedBy())
                .teacherName(teacherUser != null ? teacherUser.getFirstName() + " " + teacherUser.getLastName() : null)
                .classId(assignment.getClassId())
                .dueDate(assignment.getDueDate())
                .createdAt(assignment.getCreatedAt())
                .updatedAt(assignment.getUpdatedAt())
                .build();
    }

    private SubmissionResponse mapToSubmissionResponse(AssignmentSubmission submission) {
        Assignment assignment = submission.getAssignmentId() != null
                ? assignmentRepository.findById(submission.getAssignmentId()).orElse(null)
                : null;
        Student student = submission.getStudentId() != null
                ? studentRepository.findById(submission.getStudentId()).orElse(null)
                : null;
        User studentUser = student != null && student.getUserId() != null
                ? userRepository.findById(student.getUserId()).orElse(null)
                : null;
        Teacher grader = submission.getGradedBy() != null
                ? teacherRepository.findById(submission.getGradedBy()).orElse(null)
                : null;
        User graderUser = grader != null && grader.getUserId() != null
                ? userRepository.findById(grader.getUserId()).orElse(null)
                : null;

        return SubmissionResponse.builder()
                .id(submission.getId())
                .assignmentId(submission.getAssignmentId())
                .assignmentTitle(assignment != null ? assignment.getTitle() : null)
                .studentId(submission.getStudentId())
                .studentName(studentUser != null ? studentUser.getFirstName() + " " + studentUser.getLastName() : null)
                .submissionText(submission.getSubmissionText())
                .submissionFileUrl(submission.getSubmissionFileUrl())
                .submittedAt(submission.getSubmittedAt())
                .grade(submission.getGrade())
                .feedback(submission.getFeedback())
                .gradedBy(submission.getGradedBy())
                .graderName(graderUser != null ? graderUser.getFirstName() + " " + graderUser.getLastName() : null)
                .gradedAt(submission.getGradedAt())
                .createdAt(submission.getCreatedAt())
                .build();
    }
}
