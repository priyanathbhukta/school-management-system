package com.schoolms.repository;

import com.schoolms.entity.AssignmentSubmission;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface AssignmentSubmissionRepository extends JpaRepository<AssignmentSubmission, Long> {
    Optional<AssignmentSubmission> findByAssignmentIdAndStudentId(Long assignmentId, Long studentId);
    Page<AssignmentSubmission> findByStudentId(Long studentId, Pageable pageable);
    Page<AssignmentSubmission> findByAssignmentId(Long assignmentId, Pageable pageable);
}
