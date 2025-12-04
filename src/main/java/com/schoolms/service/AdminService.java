package com.schoolms.service;

import com.schoolms.dto.request.NoticeRequest;
import com.schoolms.dto.request.StudentRequest;
import com.schoolms.dto.request.TeacherRequest;
import com.schoolms.dto.response.NoticeResponse;
import com.schoolms.dto.response.StudentResponse;
import com.schoolms.dto.response.TeacherResponse;
import com.schoolms.dto.response.UserResponse;
import com.schoolms.entity.Notice;
import com.schoolms.entity.Student;
import com.schoolms.entity.Teacher;
import com.schoolms.entity.User;
import com.schoolms.exception.BadRequestException;
import com.schoolms.exception.ResourceNotFoundException;
import com.schoolms.repository.NoticeRepository;
import com.schoolms.repository.StudentRepository;
import com.schoolms.repository.TeacherRepository;
import com.schoolms.repository.UserRepository;
import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

/**
 * Service for admin-specific operations.
 */
@Service
@RequiredArgsConstructor
@Slf4j
public class AdminService {

    private final UserRepository userRepository;
    private final StudentRepository studentRepository;
    private final TeacherRepository teacherRepository;
    private final NoticeRepository noticeRepository;
    private final PasswordEncoder passwordEncoder;
    private final ObjectMapper objectMapper;

    // =================== User Management ===================

    /**
     * Get all users
     */
    @Transactional(readOnly = true)
    public Page<UserResponse> getAllUsers(Pageable pageable) {
        return userRepository.findAll(pageable)
                .map(this::mapToUserResponse);
    }

    /**
     * Get user by ID
     */
    @Transactional(readOnly = true)
    public UserResponse getUser(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        return mapToUserResponse(user);
    }

    /**
     * Delete user (soft delete)
     */
    @Transactional
    public void deleteUser(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        userRepository.delete(user); // Soft delete via @SQLDelete
        log.info("User deleted: {}", userId);
    }

    /**
     * Enable/disable user
     */
    @Transactional
    public UserResponse toggleUserStatus(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        user.setEnabled(!user.getEnabled());
        user = userRepository.save(user);
        log.info("User status toggled: userId={}, enabled={}", userId, user.getEnabled());

        return mapToUserResponse(user);
    }

    // =================== Student Management ===================

    /**
     * Get all students
     */
    @Transactional(readOnly = true)
    public Page<StudentResponse> getAllStudents(Pageable pageable) {
        return studentRepository.findAll(pageable)
                .map(this::mapToStudentResponse);
    }

    /**
     * Get student by ID
     */
    @Transactional(readOnly = true)
    public StudentResponse getStudent(Long studentId) {
        Student student = studentRepository.findById(studentId)
                .orElseThrow(() -> new ResourceNotFoundException("Student not found"));

        return mapToStudentResponse(student);
    }

    /**
     * Create student
     */
    @Transactional
    public StudentResponse createStudent(String email, String password, String firstName,
            String lastName, StudentRequest studentRequest) {
        // Check if email already exists
        if (userRepository.existsByEmail(email)) {
            throw new BadRequestException("Email already exists");
        }

        // Create user
        User user = User.builder()
                .email(email)
                .passwordHash(passwordEncoder.encode(password))
                .firstName(firstName)
                .lastName(lastName)
                .role(User.Role.STUDENT)
                .enabled(true)
                .build();

        user = userRepository.save(user);

        // Create student profile
        Student student = Student.builder()
                .userId(user.getId())
                .admissionNo(studentRequest.getAdmissionNo())
                .classId(studentRequest.getClassId())
                .section(studentRequest.getSection())
                .dob(studentRequest.getDob())
                .parentContact(studentRequest.getParentContact())
                .build();

        student = studentRepository.save(student);
        log.info("Student created: {}", student.getId());

        return mapToStudentResponse(student);
    }

    /**
     * Update student
     */
    @Transactional
    public StudentResponse updateStudent(Long studentId, StudentRequest request) {
        Student student = studentRepository.findById(studentId)
                .orElseThrow(() -> new ResourceNotFoundException("Student not found"));

        if (request.getAdmissionNo() != null) {
            student.setAdmissionNo(request.getAdmissionNo());
        }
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
        log.info("Student updated: {}", studentId);

        return mapToStudentResponse(student);
    }

    /**
     * Delete student
     */
    @Transactional
    public void deleteStudent(Long studentId) {
        Student student = studentRepository.findById(studentId)
                .orElseThrow(() -> new ResourceNotFoundException("Student not found"));

        studentRepository.delete(student); // Soft delete
        log.info("Student deleted: {}", studentId);
    }

    // =================== Teacher Management ===================

    /**
     * Get all teachers
     */
    @Transactional(readOnly = true)
    public Page<TeacherResponse> getAllTeachers(Pageable pageable) {
        return teacherRepository.findAll(pageable)
                .map(this::mapToTeacherResponse);
    }

    /**
     * Get teacher by ID
     */
    @Transactional(readOnly = true)
    public TeacherResponse getTeacher(Long teacherId) {
        Teacher teacher = teacherRepository.findById(teacherId)
                .orElseThrow(() -> new ResourceNotFoundException("Teacher not found"));

        return mapToTeacherResponse(teacher);
    }

    /**
     * Create teacher
     */
    @Transactional
    public TeacherResponse createTeacher(String email, String password, String firstName,
            String lastName, TeacherRequest teacherRequest) {
        // Check if email already exists
        if (userRepository.existsByEmail(email)) {
            throw new BadRequestException("Email already exists");
        }

        // Create user
        User user = User.builder()
                .email(email)
                .passwordHash(passwordEncoder.encode(password))
                .firstName(firstName)
                .lastName(lastName)
                .role(User.Role.TEACHER)
                .enabled(true)
                .build();

        user = userRepository.save(user);

        // Create teacher profile
        String subjectsJson = null;
        if (teacherRequest.getSubjects() != null) {
            try {
                subjectsJson = objectMapper.writeValueAsString(teacherRequest.getSubjects());
            } catch (JsonProcessingException e) {
                throw new BadRequestException("Invalid subjects format");
            }
        }

        Teacher teacher = Teacher.builder()
                .userId(user.getId())
                .employeeNo(teacherRequest.getEmployeeNo())
                .subjects(subjectsJson)
                .bio(teacherRequest.getBio())
                .contact(teacherRequest.getContact())
                .build();

        teacher = teacherRepository.save(teacher);
        log.info("Teacher created: {}", teacher.getId());

        return mapToTeacherResponse(teacher);
    }

    /**
     * Update teacher
     */
    @Transactional
    public TeacherResponse updateTeacher(Long teacherId, TeacherRequest request) {
        Teacher teacher = teacherRepository.findById(teacherId)
                .orElseThrow(() -> new ResourceNotFoundException("Teacher not found"));

        if (request.getEmployeeNo() != null) {
            teacher.setEmployeeNo(request.getEmployeeNo());
        }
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
        log.info("Teacher updated: {}", teacherId);

        return mapToTeacherResponse(teacher);
    }

    /**
     * Delete teacher
     */
    @Transactional
    public void deleteTeacher(Long teacherId) {
        Teacher teacher = teacherRepository.findById(teacherId)
                .orElseThrow(() -> new ResourceNotFoundException("Teacher not found"));

        teacherRepository.delete(teacher); // Soft delete
        log.info("Teacher deleted: {}", teacherId);
    }

    // =================== Notice Management ===================

    /**
     * Create notice
     */
    @Transactional
    public NoticeResponse createNotice(Long adminUserId, NoticeRequest request) {
        Notice notice = Notice.builder()
                .title(request.getTitle())
                .body(request.getBody())
                .targetRole(request.getTargetRole())
                .publishDate(LocalDateTime.now())
                .createdBy(adminUserId)
                .build();

        notice = noticeRepository.save(notice);
        log.info("Notice created: {} by admin {}", notice.getId(), adminUserId);

        return mapToNoticeResponse(notice);
    }

    /**
     * Get all notices
     */
    @Transactional(readOnly = true)
    public Page<NoticeResponse> getAllNotices(Pageable pageable) {
        return noticeRepository.findAllByOrderByPublishDateDesc(pageable)
                .map(this::mapToNoticeResponse);
    }

    /**
     * Delete notice
     */
    @Transactional
    public void deleteNotice(Long noticeId) {
        Notice notice = noticeRepository.findById(noticeId)
                .orElseThrow(() -> new ResourceNotFoundException("Notice not found"));

        noticeRepository.delete(notice); // Soft delete
        log.info("Notice deleted: {}", noticeId);
    }

    // =================== Mapping Methods ===================

    private UserResponse mapToUserResponse(User user) {
        return UserResponse.builder()
                .id(user.getId())
                .email(user.getEmail())
                .firstName(user.getFirstName())
                .lastName(user.getLastName())
                .role(user.getRole().name())
                .enabled(user.getEnabled())
                .build();
    }

    private StudentResponse mapToStudentResponse(Student student) {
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

    private TeacherResponse mapToTeacherResponse(Teacher teacher) {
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
