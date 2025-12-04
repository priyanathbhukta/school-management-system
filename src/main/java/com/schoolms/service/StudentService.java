package com.schoolms.service;

import com.schoolms.dto.request.StudentRequest;
import com.schoolms.dto.request.SubmissionRequest;
import com.schoolms.dto.response.AssignmentResponse;
import com.schoolms.dto.response.NoticeResponse;
import com.schoolms.dto.response.StudentResponse;
import com.schoolms.dto.response.SubmissionResponse;
import com.schoolms.entity.*;
import com.schoolms.exception.BadRequestException;
import com.schoolms.exception.ResourceNotFoundException;
import com.schoolms.repository.*;
import com.schoolms.security.CustomUserDetailsService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;

/**
 * Service for student-specific operations.
 */
@Service
@RequiredArgsConstructor
@Slf4j
public class StudentService {

    private final StudentRepository studentRepository;
    private final UserRepository userRepository;
    private final AssignmentRepository assignmentRepository;
    private final AssignmentSubmissionRepository submissionRepository;
    private final NoticeRepository noticeRepository;
    private final TeacherRepository teacherRepository;
    private final CustomUserDetailsService userDetailsService;

    /**
     * Get student profile by user ID
     */
    @Transactional(readOnly = true)
    public StudentResponse getProfile(Long userId) {
        Student student = studentRepository.findByUserId(userId)
                .orElseThrow(() -> new ResourceNotFoundException("Student not found"));

        return mapToResponse(student);
    }

    /**
     * Update student profile
     */
    @Transactional
    public StudentResponse updateProfile(Long userId, StudentRequest request) {
        Student student = studentRepository.findByUserId(userId)
                .orElseThrow(() -> new ResourceNotFoundException("Student not found"));

        if (request.getClassId() != null) {
            student.setClassId(request.getClassId());
        }
        if (request.getSection() != null) {
            student.setSection(request.getSection());
        }
        if (request.getDob() != null) {
            student.setDob(request.getDob());
        }
        if (request.getParentContact() != null) {
            student.setParentContact(request.getParentContact());
        }

        student = studentRepository.save(student);
        log.info("Student profile updated: {}", student.getId());

        return mapToResponse(student);
    }

    /**
     * Get assignments for student's class
     */
    @Transactional(readOnly = true)
    public Page<AssignmentResponse> getAssignments(Long userId, Pageable pageable) {
        Student student = studentRepository.findByUserId(userId)
                .orElseThrow(() -> new ResourceNotFoundException("Student not found"));

        if (student.getClassId() == null) {
            throw new BadRequestException("Student is not assigned to any class");
        }

        return assignmentRepository.findByClassId(student.getClassId(), pageable)
                .map(this::mapToAssignmentResponse);
    }

    /**
     * Submit assignment
     */
    @Transactional
    public SubmissionResponse submitAssignment(Long userId, Long assignmentId, SubmissionRequest request) {
        Student student = studentRepository.findByUserId(userId)
                .orElseThrow(() -> new ResourceNotFoundException("Student not found"));

        Assignment assignment = assignmentRepository.findById(assignmentId)
                .orElseThrow(() -> new ResourceNotFoundException("Assignment not found"));

        // Check if already submitted
        submissionRepository.findByAssignmentIdAndStudentId(assignmentId, student.getId())
                .ifPresent(s -> {
                    throw new BadRequestException("Assignment already submitted");
                });

        AssignmentSubmission submission = AssignmentSubmission.builder()
                .assignmentId(assignmentId)
                .studentId(student.getId())
                .submissionText(request.getSubmissionText())
                .submissionFileUrl(request.getSubmissionFileUrl())
                .submittedAt(LocalDateTime.now())
                .build();

        submission = submissionRepository.save(submission);
        log.info("Assignment submitted: assignmentId={}, studentId={}", assignmentId, student.getId());

        return mapToSubmissionResponse(submission);
    }

    /**
     * Get student's submissions
     */
    @Transactional(readOnly = true)
    public Page<SubmissionResponse> getMySubmissions(Long userId, Pageable pageable) {
        Student student = studentRepository.findByUserId(userId)
                .orElseThrow(() -> new ResourceNotFoundException("Student not found"));

        return submissionRepository.findByStudentId(student.getId(), pageable)
                .map(this::mapToSubmissionResponse);
    }

    /**
     * Get notices for students
     */
    @Transactional(readOnly = true)
    public Page<NoticeResponse> getNotices(Pageable pageable) {
        return noticeRepository.findAllByOrderByPublishDateDesc(pageable)
                .map(this::mapToNoticeResponse);
    }

    // Mapping methods
    private StudentResponse mapToResponse(Student student) {
        User user = userRepository.findById(student.getUserId()).orElse(null);

        return StudentResponse.builder()
                .id(student.getId())
                .userId(student.getUserId())
                .email(user != null ? user.getEmail() : null)
                .firstName(user != null ? user.getFirstName() : null)
                .lastName(user != null ? user.getLastName() : null)
                .admissionNo(student.getAdmissionNo())
                .classId(student.getClassId())
                .section(student.getSection())
                .dob(student.getDob())
                .parentContact(student.getParentContact())
                .createdAt(student.getCreatedAt())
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
                .gradedAt(submission.getGradedAt())
                .createdAt(submission.getCreatedAt())
                .build();
    }

    private NoticeResponse mapToNoticeResponse(Notice notice) {
        User creator = notice.getCreatedBy() != null ? userRepository.findById(notice.getCreatedBy()).orElse(null)
                : null;

        return NoticeResponse.builder()
                .id(notice.getId())
                .title(notice.getTitle())
                .body(notice.getBody())
                .targetRole(notice.getTargetRole())
                .publishDate(notice.getPublishDate())
                .createdBy(notice.getCreatedBy())
                .creatorName(creator != null ? creator.getFirstName() + " " + creator.getLastName() : null)
                .createdAt(notice.getCreatedAt())
                .build();
    }
}
